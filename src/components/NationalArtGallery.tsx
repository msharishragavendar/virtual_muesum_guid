import { useEffect, useMemo, useRef, useState } from 'react';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  NATIONAL_ART_EXHIBITS,
  NationalArtExhibit,
} from '../data/nationalArtExhibits';

interface NationalArtGalleryProps {
  museumScene: THREE.Object3D;
  onSelectExhibit: (exhibitId: string) => void;
}

interface TitlePlaqueMountProps {
  exhibit: NationalArtExhibit;
  anisotropy: number;
  isHovered: boolean;
  onHoverChange: (id: string | null) => void;
  onSelect: (id: string) => void;
}

function TitlePlaqueOverlay({
  exhibit,
  anisotropy,
  isHovered,
  onHoverChange,
  onSelect,
}: TitlePlaqueMountProps) {
  const { position, rotationY } = exhibit.plaquePlacement;

  // Step 0.004 m outward along plaque normal so it sits cleanly over `InfoPanels` without z-fighting
  const worldPos = useMemo<[number, number, number]>(() => {
    const offset = 0.005;
    return [
      position[0] + Math.sin(rotationY) * offset,
      position[1],
      position[2] + Math.cos(rotationY) * offset,
    ];
  }, [position, rotationY]);

  const plaqueTex = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(exhibit.plaqueImagePath);
    // PlaneGeometry uses standard Three.js v=1 top edge orientation
    tex.flipY = true;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = anisotropy;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }, [exhibit.plaqueImagePath, anisotropy]);

  useEffect(() => {
    return () => {
      plaqueTex.dispose();
    };
  }, [plaqueTex]);

  return (
    <mesh
      name={`nag_plaque_${exhibit.exhibitId}`}
      position={worldPos}
      rotation={[0, rotationY, 0]}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        if (e.delta > 6) return;
        e.stopPropagation();
        onSelect(exhibit.exhibitId);
      }}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        onHoverChange(exhibit.exhibitId);
      }}
      onPointerOut={(e: ThreeEvent<PointerEvent>) => {
        e.stopPropagation();
        onHoverChange(null);
      }}
      userData={{
        galleryId: 'national-art-gallery',
        museumArtifactId: `${exhibit.exhibitId}_plaque`,
        nagExhibitId: exhibit.exhibitId,
        zoneId: exhibit.zoneId,
      }}
    >
      <planeGeometry args={[0.3, 0.22]} />
      <meshStandardMaterial
        map={plaqueTex}
        emissive="#ffffff"
        emissiveMap={plaqueTex}
        emissiveIntensity={isHovered ? 0.42 : 0.2}
        roughness={0.72}
        metalness={0.0}
      />
    </mesh>
  );
}

/**
 * Lightweight 2D National Art Gallery controller (`mod_national_art_gallery`).
 * Lazy-loads aspect-matched <=512px WebP canvas thumbnails into the 24 existing
 * GLB frames only when the visitor approaches Building 2 (`x < -30`), adds
 * crisp clickable title plaques atop `InfoPanels`, and restores cleanly on unmount.
 */
export function NationalArtGallery({
  museumScene,
  onSelectExhibit,
}: NationalArtGalleryProps) {
  const { gl, camera } = useThree();
  const maxAnisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy() || 4);

  const [nagActivated, setNagActivated] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  // Lazy trigger once visitor enters or walks toward Building 2 West
  useFrame(() => {
    if (nagActivated) return;
    if (camera.position.x < -30.0) {
      setNagActivated(true);
    }
  });

  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hoveredId]);

  useEffect(() => {
    if (!nagActivated) return;

    const nagRoot = museumScene.getObjectByName('mod_national_art_gallery');
    if (!nagRoot) return;

    const loader = new THREE.TextureLoader();
    const createdTextures: THREE.Texture[] = [];
    const clonedMaterials: THREE.Material[] = [];
    const originalMaterials: Array<{
      mesh: THREE.Mesh;
      material: THREE.Material | THREE.Material[];
    }> = [];
    let disposed = false;

    for (const ex of NATIONAL_ART_EXHIBITS) {
      const meshObj = nagRoot.getObjectByName(ex.meshName);
      if (!(meshObj instanceof THREE.Mesh)) continue;

      meshObj.userData.galleryId = 'national-art-gallery';
      meshObj.userData.museumArtifactId = ex.exhibitId;
      meshObj.userData.nagExhibitId = ex.exhibitId;
      meshObj.userData.zoneId = ex.zoneId;

      const origRef = meshObj.material;
      const baseMat = Array.isArray(origRef) ? origRef[0] : origRef;
      if (!baseMat) continue;

      const cloned = baseMat.clone();
      clonedMaterials.push(cloned);
      originalMaterials.push({ mesh: meshObj, material: origRef });

      loader.load(ex.thumbnailPath, (tex) => {
        if (disposed) {
          tex.dispose();
          return;
        }
        // Complete_museum.glb planar artwork canvases map v=0 at top edge
        tex.flipY = false;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAnisotropy;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        createdTextures.push(tex);

        if (cloned instanceof THREE.MeshStandardMaterial) {
          cloned.normalMap = null;
          cloned.roughnessMap = null;
          cloned.metalnessMap = null;
          cloned.aoMap = null;
          cloned.map = tex;
          cloned.roughness = 0.68;
          cloned.metalness = 0.0;
          cloned.envMapIntensity = 0.52;
          cloned.color.set('#ffffff');
          cloned.needsUpdate = true;
        }
        meshObj.material = cloned;
      });
    }

    const cleanup = () => {
      disposed = true;
      for (const item of originalMaterials) {
        item.mesh.material = item.material;
        delete item.mesh.userData.nagExhibitId;
      }
      for (const m of clonedMaterials) m.dispose();
      for (const t of createdTextures) t.dispose();
    };
    cleanupRef.current = cleanup;
    return cleanup;
  }, [nagActivated, museumScene, maxAnisotropy]);

  if (!nagActivated) return null;

  return (
    <group name="phase4_national_art_plaques">
      {NATIONAL_ART_EXHIBITS.map((exhibit) => (
        <TitlePlaqueOverlay
          key={exhibit.exhibitId}
          exhibit={exhibit}
          anisotropy={maxAnisotropy}
          isHovered={hoveredId === exhibit.exhibitId}
          onHoverChange={setHoveredId}
          onSelect={onSelectExhibit}
        />
      ))}
    </group>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  NATURAL_HISTORY_EXHIBITS,
  NaturalHistoryExhibit,
} from '../data/naturalHistoryExhibits';

interface NaturalHistoryGalleryProps {
  museumScene: THREE.Object3D;
  onSelectExhibit: (exhibitId: string) => void;
}

interface WallFrameExhibitProps {
  exhibit: NaturalHistoryExhibit;
  anisotropy: number;
  isHovered: boolean;
  onHoverChange: (id: string | null) => void;
  onSelect: (id: string) => void;
}

function WallFrameExhibit({
  exhibit,
  anisotropy,
  isHovered,
  onHoverChange,
  onSelect,
}: WallFrameExhibitProps) {
  if (exhibit.mount.type !== 'wall-frame') return null;

  const { position, rotationY, width, height } = exhibit.mount;

  const thumbTexture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(exhibit.thumbnailPath);
    // PlaneGeometry UVs use standard Three.js v=1 top orientation
    tex.flipY = true;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = anisotropy;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }, [exhibit.thumbnailPath, anisotropy]);

  useEffect(() => {
    return () => {
      thumbTexture.dispose();
    };
  }, [thumbTexture]);

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 6) return;
    e.stopPropagation();
    onSelect(exhibit.exhibitId);
  };

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHoverChange(exhibit.exhibitId);
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHoverChange(null);
  };

  return (
    <group
      name={`nh_frame_${exhibit.exhibitId}`}
      position={position}
      rotation={[0, rotationY, 0]}
    >
      {/* Subtle antique gold outer bezel */}
      <mesh position={[0, 0, 0.008]} castShadow receiveShadow>
        <boxGeometry args={[width + 0.09, height + 0.09, 0.016]} />
        <meshStandardMaterial
          color={isHovered ? '#e5c172' : '#9c7c3e'}
          metalness={0.55}
          roughness={0.42}
        />
      </mesh>
      {/* Dark forest-green archival mat board */}
      <mesh position={[0, 0, 0.015]} receiveShadow>
        <boxGeometry args={[width + 0.045, height + 0.045, 0.012]} />
        <meshStandardMaterial color="#14281d" roughness={0.85} metalness={0.0} />
      </mesh>
      {/* Specimen / scientific diagram face using 512px lazy WebP thumbnail */}
      <mesh
        position={[0, 0, 0.023]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        userData={{
          galleryId: 'natural-history',
          museumArtifactId: exhibit.exhibitId,
          nhExhibitId: exhibit.exhibitId,
          zoneId: exhibit.zoneId,
        }}
      >
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={thumbTexture}
          emissive="#ffffff"
          emissiveMap={thumbTexture}
          emissiveIntensity={isHovered ? 0.34 : 0.16}
          roughness={0.62}
          metalness={0.0}
          envMapIntensity={0.45}
        />
      </mesh>
    </group>
  );
}

/**
 * Lightweight 2D Natural History Gallery controller (`mod_natural_history`).
 * Lazy-loads <=512px WebP specimen thumbnails only when the visitor approaches
 * Building 3 East, enhances existing GLB `wq_panel_*` boards non-destructively,
 * links `info_board_*` plaques, and disposes/restores cleanly on unmount.
 */
export function NaturalHistoryGallery({
  museumScene,
  onSelectExhibit,
}: NaturalHistoryGalleryProps) {
  const { gl, camera } = useThree();
  const maxAnisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy() || 4);

  const [nhActivated, setNhActivated] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const cleanupRef = useRef<(() => void) | null>(null);

  // Lazy trigger once visitor walks or jumps toward Building 3 East
  useFrame(() => {
    if (nhActivated) return;
    const { x, z } = camera.position;
    if (x > 30.0 && z > -24.0 && z < 16.0) {
      setNhActivated(true);
    }
  });

  // Reset pointer cursor when hovered exhibit clears
  useEffect(() => {
    document.body.style.cursor = hoveredId ? 'pointer' : '';
    return () => {
      document.body.style.cursor = '';
    };
  }, [hoveredId]);

  // Upgrade existing `wq_panel_*` wall boards & tag `info_board_*` plaques in mod_natural_history
  useEffect(() => {
    if (!nhActivated) return;

    const nhRoot = museumScene.getObjectByName('mod_natural_history');
    if (!nhRoot) return;

    const panelExhibits = NATURAL_HISTORY_EXHIBITS.filter(
      (e) => e.mount.type === 'existing-panel'
    );
    const boardLookup = new Map<string, string>();
    for (const ex of NATURAL_HISTORY_EXHIBITS) {
      for (const boardMeshName of ex.linkedInfoBoards) {
        boardLookup.set(boardMeshName, ex.exhibitId);
      }
    }

    const loader = new THREE.TextureLoader();
    const createdTextures: THREE.Texture[] = [];
    const clonedMaterials: THREE.Material[] = [];
    const originalMaterials: Array<{
      mesh: THREE.Mesh;
      material: THREE.Material | THREE.Material[];
    }> = [];
    let disposed = false;

    for (const ex of panelExhibits) {
      if (ex.mount.type !== 'existing-panel') continue;
      const meshObj = nhRoot.getObjectByName(ex.mount.existingMeshName);
      if (!(meshObj instanceof THREE.Mesh)) continue;

      meshObj.userData.galleryId = 'natural-history';
      meshObj.userData.museumArtifactId = ex.exhibitId;
      meshObj.userData.nhExhibitId = ex.exhibitId;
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
        // Complete_museum.glb planar panels map v=0 at top edge
        tex.flipY = false;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAnisotropy;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        createdTextures.push(tex);

        if (cloned instanceof THREE.MeshStandardMaterial) {
          cloned.map = tex;
          cloned.emissive.set('#ffffff');
          cloned.emissiveMap = tex;
          cloned.emissiveIntensity = 0.2;
          cloned.roughness = 0.68;
          cloned.metalness = 0.0;
          cloned.color.set('#ffffff');
          cloned.needsUpdate = true;
        }
        meshObj.material = cloned;
      });
    }

    nhRoot.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const linkedExhibitId = boardLookup.get(obj.name);
      if (linkedExhibitId) {
        obj.userData.galleryId = 'natural-history';
        obj.userData.museumArtifactId = linkedExhibitId;
        obj.userData.nhExhibitId = linkedExhibitId;
      }
    });

    const cleanup = () => {
      disposed = true;
      for (const item of originalMaterials) {
        item.mesh.material = item.material;
        delete item.mesh.userData.nhExhibitId;
      }
      for (const m of clonedMaterials) m.dispose();
      for (const t of createdTextures) t.dispose();
    };
    cleanupRef.current = cleanup;
    return cleanup;
  }, [nhActivated, museumScene, maxAnisotropy]);

  const wallFrameExhibits = useMemo(
    () => NATURAL_HISTORY_EXHIBITS.filter((e) => e.mount.type === 'wall-frame'),
    []
  );

  if (!nhActivated) return null;

  return (
    <group name="phase3_natural_history_exhibits">
      {wallFrameExhibits.map((exhibit) => (
        <WallFrameExhibit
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

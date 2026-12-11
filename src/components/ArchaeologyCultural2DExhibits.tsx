import { useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  ARCH_CULT_2D_EXHIBITS,
  ArchCult2DExhibit,
  ArchCult2DGalleryId,
} from '../data/archaeologyCultural2DExhibits';

interface ArchaeologyCultural2DExhibitsProps {
  onSelectExhibit: (exhibitId: string) => void;
}

function ExhibitWallDisplay({
  exhibit,
  onSelectExhibit,
}: {
  exhibit: ArchCult2DExhibit;
  onSelectExhibit: (id: string) => void;
}) {
  const { gl } = useThree();
  const maxAnisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy() || 4);
  const [thumbTex, setThumbTex] = useState<THREE.Texture | null>(null);
  const [plaqueTex, setPlaqueTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let disposed = false;

    const art = loader.load(exhibit.thumbnailPath, () => {
      if (disposed) art.dispose();
    });
    art.colorSpace = THREE.SRGBColorSpace;
    art.anisotropy = maxAnisotropy;
    art.minFilter = THREE.LinearMipmapLinearFilter;
    art.magFilter = THREE.LinearFilter;
    art.needsUpdate = true;

    const plaquePath = `/assets/museum/${exhibit.galleryId}/exhibits/${exhibit.artifactId}_label.webp`;
    const lbl = loader.load(plaquePath, () => {
      if (disposed) lbl.dispose();
    });
    lbl.colorSpace = THREE.SRGBColorSpace;
    lbl.anisotropy = maxAnisotropy;
    lbl.needsUpdate = true;

    setThumbTex(art);
    setPlaqueTex(lbl);

    return () => {
      disposed = true;
      art.dispose();
      lbl.dispose();
    };
  }, [exhibit.artifactId, exhibit.galleryId, exhibit.thumbnailPath, maxAnisotropy]);

  const [w, h] = exhibit.placement.panelSize;
  const matW = w + 0.08;
  const matH = h + 0.08;
  const frameW = matW + 0.07;
  const frameH = matH + 0.07;
  const plaqueY = -(frameH / 2 + 0.14);

  return (
    <group
      position={exhibit.placement.position}
      rotation={[0, exhibit.placement.rotationY, 0]}
      name={`p7_exhibit_${exhibit.artifactId}`}
    >
      {/* Outer bronze-trimmed dark museum shadowbox frame */}
      <mesh position={[0, 0, -0.015]} castShadow={false} receiveShadow={false}>
        <boxGeometry args={[frameW, frameH, 0.03]} />
        <meshStandardMaterial color="#272017" roughness={0.55} metalness={0.35} />
      </mesh>

      {/* Archival cream museum mat board */}
      <mesh position={[0, 0, 0.002]}>
        <planeGeometry args={[matW, matH]} />
        <meshStandardMaterial color="#e8e0cf" roughness={0.92} metalness={0.0} />
      </mesh>

      {/* High-resolution lazy-loaded thumbnail print (interactive clickable target) */}
      <mesh
        position={[0, 0, 0.008]}
        userData={{
          galleryId: exhibit.galleryId,
          archCult2DExhibitId: exhibit.artifactId,
          museumArtifactId: exhibit.artifactId,
        }}
        onClick={(e) => {
          if (e.delta > 6) return;
          e.stopPropagation();
          onSelectExhibit(exhibit.artifactId);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = '';
        }}
      >
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial
          map={thumbTex}
          color="#ffffff"
          emissive="#ffffff"
          emissiveMap={thumbTex}
          emissiveIntensity={0.22}
          roughness={0.62}
          metalness={0.02}
        />
      </mesh>

      {/* Subtle bilingual brass-bordered title plaque directly beneath frame */}
      <mesh
        position={[0, plaqueY, 0.004]}
        userData={{
          galleryId: exhibit.galleryId,
          archCult2DExhibitId: exhibit.artifactId,
          museumArtifactId: exhibit.artifactId,
        }}
        onClick={(e) => {
          if (e.delta > 6) return;
          e.stopPropagation();
          onSelectExhibit(exhibit.artifactId);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = '';
        }}
      >
        <planeGeometry args={[Math.min(1.25, Math.max(0.95, w * 0.86)), 0.19]} />
        <meshStandardMaterial
          map={plaqueTex}
          color="#ffffff"
          emissive="#ffffff"
          emissiveMap={plaqueTex}
          emissiveIntensity={0.28}
          roughness={0.5}
          metalness={0.12}
        />
      </mesh>
    </group>
  );
}

/**
 * Lazily renders the 4 curated 2D exhibits (2 in Archaeology & Bronze, 2 in Cultural Heritage)
 * only when the visitor enters or approaches each wing, loading <=512px thumbnails on wall panels
 * while reserving full-resolution 1400px WebPs for the detail modal.
 */
export function ArchaeologyCultural2DExhibits({
  onSelectExhibit,
}: ArchaeologyCultural2DExhibitsProps) {
  const { camera } = useThree();
  const [loadedGalleries, setLoadedGalleries] = useState<
    Record<ArchCult2DGalleryId, boolean>
  >({
    'archaeology-bronze': false,
    'cultural-heritage': false,
  });

  useFrame(() => {
    const x = camera.position.x;
    const z = camera.position.z;

    if (!loadedGalleries['archaeology-bronze'] && x > 6.5 && z < -42.0) {
      setLoadedGalleries((prev) => ({ ...prev, 'archaeology-bronze': true }));
    }
    if (!loadedGalleries['cultural-heritage'] && x > 58.0 && z > -30.0) {
      setLoadedGalleries((prev) => ({ ...prev, 'cultural-heritage': true }));
    }
  });

  const activeExhibits = ARCH_CULT_2D_EXHIBITS.filter(
    (ex) => loadedGalleries[ex.galleryId]
  );

  return (
    <group name="phase7_2d_exhibits">
      {activeExhibits.map((exhibit) => (
        <ExhibitWallDisplay
          key={exhibit.artifactId}
          exhibit={exhibit}
          onSelectExhibit={onSelectExhibit}
        />
      ))}
    </group>
  );
}

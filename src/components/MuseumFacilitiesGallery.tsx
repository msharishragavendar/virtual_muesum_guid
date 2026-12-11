import { useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

type BoardMeshName = 'mapboard' | 'dirboard' | 'rates' | 'menuboard';

interface MuseumFacilitiesGalleryProps {
  museumScene: THREE.Object3D;
}

const BOARD_TEXTURE_PATHS: Record<BoardMeshName, string> = {
  mapboard: '/assets/museum/museum-facilities/boards/mapboard.webp',
  dirboard: '/assets/museum/museum-facilities/boards/dirboard.webp',
  rates: '/assets/museum/museum-facilities/boards/rates.webp',
  menuboard: '/assets/museum/museum-facilities/boards/menuboard.webp',
};

const MESH_TO_FACILITY_ID: Record<string, string> = {
  mapboard: 'fac_reception_hub',
  screen: 'fac_reception_hub',
  dirboard: 'fac_gallery_directory',
  rates: 'fac_rates_advisory',
  menuboard: 'fac_cafe_refreshments',
  tactile: 'fac_tactile_route',
  signs: 'fac_pavilion_exits',
  leather: 'fac_lounge_seating',
  fabric: 'fac_lounge_seating',
  fabric2: 'fac_lounge_seating',
  bk0: 'fac_bookshop_wing',
  bk1: 'fac_bookshop_wing',
  bk2: 'fac_bookshop_wing',
  bk3: 'fac_bookshop_wing',
  bk4: 'fac_bookshop_wing',
};

/**
 * Lazily upgrades existing boards and tags clickable facility surfaces inside
 * `mod_museum_facilities` (`[-51.4, -0.1, 32.25] .. [-4.6, 6.5, 63.75]`) without
 * altering complete_museum.glb geometry or introducing new 3D models.
 */
export function MuseumFacilitiesGallery({
  museumScene,
}: MuseumFacilitiesGalleryProps) {
  const { gl, camera } = useThree();
  const maxAnisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy() || 4);
  const [activated, setActivated] = useState(false);

  useFrame(() => {
    if (activated) return;
    if (
      camera.position.x < -2.0 &&
      camera.position.z > 20.0 &&
      camera.position.z < 70.0
    ) {
      setActivated(true);
    }
  });

  useEffect(() => {
    if (!activated) return;

    const facRoot = museumScene.getObjectByName('mod_museum_facilities');
    if (!facRoot) return;

    const loader = new THREE.TextureLoader();
    const textures = new Map<BoardMeshName, THREE.Texture>();
    const clonedMaterials: THREE.Material[] = [];
    const originalMaterials: Array<{
      mesh: THREE.Mesh;
      material: THREE.Material | THREE.Material[];
    }> = [];
    const taggedMeshes: THREE.Mesh[] = [];
    let disposed = false;

    for (const [boardName, path] of Object.entries(BOARD_TEXTURE_PATHS) as [
      BoardMeshName,
      string,
    ][]) {
      const tex = loader.load(path, () => {
        if (disposed) tex.dispose();
      });
      // UV v=0 aligns at top edge on GLB planar boards inside mod_museum_facilities
      tex.flipY = false;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
      textures.set(boardName, tex);
    }

    facRoot.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const facilityId = MESH_TO_FACILITY_ID[obj.name];
      if (!facilityId) return;

      obj.userData.galleryId = 'museum-facilities';
      obj.userData.facilityId = facilityId;
      obj.userData.museumArtifactId = facilityId;
      taggedMeshes.push(obj);

      if (obj.name in BOARD_TEXTURE_PATHS) {
        const boardKey = obj.name as BoardMeshName;
        const origRef = obj.material;
        const baseMat = Array.isArray(origRef) ? origRef[0] : origRef;
        const tex = textures.get(boardKey);
        if (!baseMat || !tex) return;

        const cloned = baseMat.clone();
        clonedMaterials.push(cloned);
        originalMaterials.push({ mesh: obj, material: origRef });

        if (cloned instanceof THREE.MeshStandardMaterial) {
          cloned.map = tex;
          cloned.color.set('#ffffff');
          cloned.emissive.set('#ffffff');
          cloned.emissiveMap = tex;
          cloned.emissiveIntensity = 0.5;
          cloned.roughness = 0.42;
          cloned.metalness = 0.06;
          cloned.needsUpdate = true;
        }
        obj.material = cloned;
      }
    });

    return () => {
      disposed = true;
      for (const mesh of taggedMeshes) {
        delete mesh.userData.facilityId;
      }
      for (const item of originalMaterials) {
        item.mesh.material = item.material;
      }
      for (const m of clonedMaterials) m.dispose();
      for (const t of textures.values()) t.dispose();
    };
  }, [activated, museumScene, maxAnisotropy]);

  return null;
}

import { useEffect, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export type DigitalZoneId =
  | 'timeline'
  | 'heritage-map'
  | 'quiz'
  | 'explorer'
  | 'ai-assistant';

interface DigitalExperienceGalleryProps {
  museumScene: THREE.Object3D;
}

const ZONE_TEXTURE_PATHS: Record<DigitalZoneId, string> = {
  timeline: '/assets/museum/digital-experience/screens/scr_timeline.webp',
  'heritage-map': '/assets/museum/digital-experience/screens/scr_map.webp',
  quiz: '/assets/museum/digital-experience/screens/scr_quiz.webp',
  explorer: '/assets/museum/digital-experience/screens/scr_explorer.webp',
  'ai-assistant': '/assets/museum/digital-experience/screens/scr_ai.webp',
};

function resolveScreenZone(meshName: string): DigitalZoneId | null {
  switch (meshName) {
    case 'scr_timeline':
      return 'timeline';
    case 'scr_map':
      return 'heritage-map';
    case 'scr_learning':
    case 'scr_tablet':
      return 'quiz';
    case 'scr_kiosk':
    case 'scr_bronze':
    case 'scr_pottery':
    case 'scr_coin':
    case 'scr_3dview':
    case 'scr_3dview2':
    case 'scr_3dview3':
      return 'explorer';
    case 'scr_ai':
    case 'scr_welcome':
      return 'ai-assistant';
    default:
      return null;
  }
}

/**
 * Enhances all existing kiosk screens inside `mod_digital_experience` non-destructively
 * with crisp <=512px WebP dark-navy UI previews and raycast interaction tags when
 * the visitor enters or approaches Building 1 West Wing (`x < -5.5`).
 */
export function DigitalExperienceGallery({
  museumScene,
}: DigitalExperienceGalleryProps) {
  const { gl, camera } = useThree();
  const maxAnisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy() || 4);
  const [digActivated, setDigActivated] = useState(false);

  useFrame(() => {
    if (digActivated) return;
    if (camera.position.x < -5.5 && camera.position.z < -42.0) {
      setDigActivated(true);
    }
  });

  useEffect(() => {
    if (!digActivated) return;

    const digRoot = museumScene.getObjectByName('mod_digital_experience');
    if (!digRoot) return;

    const loader = new THREE.TextureLoader();
    const texturesByZone = new Map<DigitalZoneId, THREE.Texture>();
    const clonedMaterials: THREE.Material[] = [];
    const originalMaterials: Array<{
      mesh: THREE.Mesh;
      material: THREE.Material | THREE.Material[];
    }> = [];
    let disposed = false;

    for (const [zone, path] of Object.entries(ZONE_TEXTURE_PATHS) as [
      DigitalZoneId,
      string,
    ][]) {
      const tex = loader.load(path, () => {
        if (disposed) tex.dispose();
      });
      // Complete_museum.glb planar kiosk quads map v=0 at top edge
      tex.flipY = false;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.needsUpdate = true;
      texturesByZone.set(zone, tex);
    }

    digRoot.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const zoneId = resolveScreenZone(obj.name);
      if (!zoneId) return;

      obj.userData.galleryId = 'digital-experience';
      obj.userData.digZoneId = zoneId;
      obj.userData.museumArtifactId = `dig_zone_${zoneId}`;

      const origRef = obj.material;
      const baseMat = Array.isArray(origRef) ? origRef[0] : origRef;
      const tex = texturesByZone.get(zoneId);
      if (!baseMat || !tex) return;

      const cloned = baseMat.clone();
      clonedMaterials.push(cloned);
      originalMaterials.push({ mesh: obj, material: origRef });

      if (cloned instanceof THREE.MeshStandardMaterial) {
        cloned.map = tex;
        cloned.color.set('#ffffff');
        cloned.emissive.set('#ffffff');
        cloned.emissiveMap = tex;
        cloned.emissiveIntensity = 0.58;
        cloned.roughness = 0.35;
        cloned.metalness = 0.08;
        cloned.needsUpdate = true;
      }
      obj.material = cloned;
    });

    return () => {
      disposed = true;
      for (const item of originalMaterials) {
        item.mesh.material = item.material;
        delete item.mesh.userData.digZoneId;
      }
      for (const m of clonedMaterials) m.dispose();
      for (const t of texturesByZone.values()) t.dispose();
    };
  }, [digActivated, museumScene, maxAnisotropy]);

  return null;
}

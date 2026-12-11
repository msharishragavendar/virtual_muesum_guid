import { useEffect, useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const NATARAJA_MODEL_PATH =
  '/assets/museum/main-gallery/models/nataraja_cleveland_1930_331.glb';
const LOCAL_DRACO_PATH = '/draco/gltf/';

/** Top flat surface of `plinth_center` at (0, 1.070, -62.20) in complete_museum.glb */
const PLINTH_CENTER_X = 0.0;
const PLINTH_TOP_Y = 1.072;
const PLINTH_CENTER_Z = -62.2;
const TARGET_SCULPTURE_HEIGHT = 0.98;

/**
 * Runtime high-detail Chola bronze Shiva Nataraja replacement mounted flush on
 * `plinth_center` (`exhibit_E01`) inside the Main Gallery. Preserves the
 * original `complete_museum.glb` unchanged (`exhibit_E01_obj0` hidden at runtime).
 *
 * Asset: The Cleveland Museum of Art, 1930.331 (CC0 Open Access).
 */
export function MainGalleryNataraja() {
  const gltf = useGLTF(NATARAJA_MODEL_PATH, LOCAL_DRACO_PATH);
  const keySpotRef = useRef<THREE.SpotLight | null>(null);
  const rimSpotRef = useRef<THREE.SpotLight | null>(null);
  const spotTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(PLINTH_CENTER_X, PLINTH_TOP_Y + TARGET_SCULPTURE_HEIGHT * 0.52, PLINTH_CENTER_Z);
    return obj;
  }, []);

  const { modelRoot, placement, uniformScale, clonedMaterials, createdTextures } =
    useMemo(() => {
      const cloned = gltf.scene.clone(true);
      cloned.updateMatrixWorld(true);

      const mats: THREE.Material[] = [];
      const extraTex: THREE.Texture[] = [];

      cloned.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        obj.castShadow = true;
        obj.receiveShadow = true;
        obj.frustumCulled = true;
        obj.userData.galleryId = 'main-gallery';
        obj.userData.museumArtifactId = 'exhibit_E01_obj0';
        obj.userData.sourceAccession = 'Cleveland Museum of Art 1930.331 (CC0)';

        const srcMat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
        if (srcMat instanceof THREE.MeshStandardMaterial) {
          const bronzeMat = srcMat.clone();
          // Calibrate ORM + PBR channels for rich warm Chola bronze + patina response
          bronzeMat.metalness = 0.78;
          bronzeMat.roughness = 0.54;
          bronzeMat.envMapIntensity = 1.2;
          bronzeMat.aoMapIntensity = 0.75;
          bronzeMat.normalScale.set(1.25, 1.25);
          if (bronzeMat.map) {
            bronzeMat.map.anisotropy = 8;
          }
          bronzeMat.needsUpdate = true;
          obj.material = bronzeMat;
          mats.push(bronzeMat);
        }
      });

      const rawBox = new THREE.Box3().setFromObject(cloned);
      const rawSize = new THREE.Vector3();
      const rawCenter = new THREE.Vector3();
      rawBox.getSize(rawSize);
      rawBox.getCenter(rawCenter);

      const s = rawSize.y > 0.001 ? TARGET_SCULPTURE_HEIGHT / rawSize.y : 0.88;
      // Front face of CMA 1930.331 naturally faces +Z (South toward main entrance)
      const posX = PLINTH_CENTER_X - rawCenter.x * s;
      const posY = PLINTH_TOP_Y - rawBox.min.y * s;
      const posZ = PLINTH_CENTER_Z - rawCenter.z * s;

      return {
        modelRoot: cloned,
        placement: [posX, posY, posZ] as [number, number, number],
        uniformScale: s,
        clonedMaterials: mats,
        createdTextures: extraTex,
      };
    }, [gltf]);

  useEffect(() => {
    if (keySpotRef.current) keySpotRef.current.target = spotTarget;
    if (rimSpotRef.current) rimSpotRef.current.target = spotTarget;
  }, [spotTarget]);

  useEffect(() => {
    return () => {
      for (const m of clonedMaterials) m.dispose();
      for (const t of createdTextures) t.dispose();
    };
  }, [clonedMaterials, createdTextures]);

  return (
    <group name="main_gallery_nataraja_replacement">
      <primitive object={spotTarget} />
      {/* Warm museum key light from upper front-right (+Z, +X) sculpting the bronze */}
      <spotLight
        ref={keySpotRef}
        position={[1.55, 4.45, -59.4]}
        color="#ffecd2"
        intensity={18}
        distance={14}
        decay={2}
        angle={0.42}
        penumbra={0.72}
      />
      {/* Balanced gallery rim/fill light from upper rear-left (-Z, -X) for side & Prabhavali depth */}
      <spotLight
        ref={rimSpotRef}
        position={[-1.45, 4.15, -64.7]}
        color="#fff3e0"
        intensity={10}
        distance={14}
        decay={2}
        angle={0.48}
        penumbra={0.82}
      />
      <primitive
        object={modelRoot}
        position={placement}
        scale={[uniformScale, uniformScale, uniformScale]}
      />
    </group>
  );
}

useGLTF.preload(NATARAJA_MODEL_PATH, LOCAL_DRACO_PATH);

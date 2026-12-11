import { Component, ReactNode, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import {
  ClusterRegion,
  GalleryClusterController,
} from '../utils/archaeologyCulturalEnhancer';

const LOCAL_DRACO_PATH = '/draco/gltf/';

type GalleryKey = 'archaeology-bronze' | 'cultural-heritage';

type PbrProfile =
  | 'chola-bronze'
  | 'traditional-bronze'
  | 'aged-thai-bronze'
  | 'terracotta-pottery'
  | 'carved-granite';

interface ApprovedArtifactConfig {
  artifactId: string;
  displayName: string;
  galleryId: GalleryKey;
  modelPath: string;
  position: [number, number, number];
  rotationY: number;
  scale: number;
  pbrProfile: PbrProfile;
  sourceAttribution: string;
  filterCluster?: ClusterRegion;
  pedestal?: {
    center: [number, number, number];
    size: [number, number, number];
  };
  plaque: {
    position: [number, number, number];
    rotationY: number;
    texturePath: string;
  };
  spotlight: {
    position: [number, number, number];
    target: [number, number, number];
    color: string;
    intensity: number;
    distance: number;
    angle: number;
    penumbra: number;
  };
}

export const APPROVED_GALLERY_ARTIFACTS: ApprovedArtifactConfig[] = [
  // Archaeology & Bronze Gallery (4 approved exhibits)
  {
    artifactId: 'arch_nataraja_001',
    displayName: 'Shiva Nataraja (Lord of the Dance)',
    galleryId: 'archaeology-bronze',
    modelPath: '/assets/museum/imported-optimized/vm_god_shiva__nataraja_final.glb',
    position: [21.0, 1.002, -62.2],
    rotationY: -Math.PI / 2,
    scale: 0.82,
    pbrProfile: 'chola-bronze',
    sourceAttribution: 'Vijay Saini (Sketchfab) — CC BY 4.0',
    filterCluster: {
      meshNames: ['bronze'],
      min: [20.1, 0.8, -63.8],
      max: [21.9, 3.6, -60.6],
    },
    plaque: {
      position: [18.32, 0.0, -62.2],
      rotationY: -Math.PI / 2,
      texturePath: '/assets/museum/archaeology-bronze/labels/arch_nataraja_001.jpg',
    },
    spotlight: {
      position: [19.4, 3.85, -61.3],
      target: [21.0, 1.45, -62.2],
      color: '#ffecd2',
      intensity: 14,
      distance: 9,
      angle: 0.44,
      penumbra: 0.75,
    },
  },
  {
    artifactId: 'arch_somaskanda_001',
    displayName: 'Somaskanda (Shiva, Uma and Skanda)',
    galleryId: 'archaeology-bronze',
    modelPath: '/assets/museum/imported-optimized/somaskanda_14th_or_15th_c_ce.glb',
    position: [16.6, 1.012, -66.8],
    rotationY: 0,
    scale: 1.0,
    pbrProfile: 'traditional-bronze',
    sourceAttribution: 'Minneapolis Institute of Art (Sketchfab) — CC0 1.0',
    filterCluster: {
      meshNames: ['bronze'],
      min: [15.9, 1.0, -67.5],
      max: [17.3, 2.7, -66.1],
    },
    plaque: {
      position: [16.6, 0.0, -65.95],
      rotationY: 0,
      texturePath: '/assets/museum/archaeology-bronze/labels/arch_somaskanda_001.jpg',
    },
    spotlight: {
      position: [16.6, 3.6, -65.1],
      target: [16.6, 1.35, -66.8],
      color: '#fff1dc',
      intensity: 10,
      distance: 8,
      angle: 0.46,
      penumbra: 0.78,
    },
  },
  {
    artifactId: 'arch_buddha_001',
    displayName: 'Buddha in Bhumisparsha Mudra (15th-Century Thailand)',
    galleryId: 'archaeology-bronze',
    modelPath: '/assets/museum/imported-optimized/buddha_earth-touching_gesture.glb',
    position: [17.7, 0.78, -72.48],
    rotationY: 0,
    scale: 1.0,
    pbrProfile: 'aged-thai-bronze',
    sourceAttribution: 'Geoffrey Marchal (Sketchfab) — CC BY-NC-SA 4.0 (Adapted)',
    pedestal: {
      center: [17.7, 0.57, -72.48],
      size: [0.78, 0.42, 0.56],
    },
    filterCluster: {
      meshNames: ['stone'],
      min: [16.75, 0.35, -73.0],
      max: [18.65, 2.7, -71.9],
    },
    plaque: {
      position: [17.7, 0.0, -71.15],
      rotationY: 0,
      texturePath: '/assets/museum/archaeology-bronze/labels/arch_buddha_001.jpg',
    },
    spotlight: {
      position: [17.7, 3.6, -70.6],
      target: [17.7, 1.35, -72.48],
      color: '#fff2df',
      intensity: 11,
      distance: 8,
      angle: 0.48,
      penumbra: 0.78,
    },
  },
  {
    artifactId: 'arch_pottery_001',
    displayName: 'Traditional Indian Earthenware Pottery Ensemble',
    galleryId: 'archaeology-bronze',
    modelPath: '/assets/museum/imported-optimized/indian_pottery.glb',
    position: [27.55, 0.865, -51.88],
    rotationY: Math.PI,
    scale: 1.0,
    pbrProfile: 'terracotta-pottery',
    sourceAttribution: 'Adarsh Sahu (Sketchfab) — CC BY 4.0',
    filterCluster: {
      meshNames: ['terracotta', 'blackware', 'stone'],
      min: [26.5, 0.85, -52.35],
      max: [28.7, 1.45, -51.35],
    },
    plaque: {
      position: [27.55, 0.0, -52.95],
      rotationY: Math.PI,
      texturePath: '/assets/museum/archaeology-bronze/labels/arch_pottery_001.jpg',
    },
    spotlight: {
      position: [27.55, 3.4, -53.2],
      target: [27.55, 1.1, -51.88],
      color: '#fff4e6',
      intensity: 10,
      distance: 7,
      angle: 0.5,
      penumbra: 0.8,
    },
  },

  // Cultural Heritage Gallery (2 approved exhibits)
  {
    artifactId: 'cult_mahabalipuram_wall_001',
    displayName: 'Mahabalipuram Carved Stone Temple Wall Relief',
    galleryId: 'cultural-heritage',
    modelPath: '/assets/museum/imported-optimized/photogrammetry_of_mahabalipuram_temple_wall.glb',
    position: [83.22, 1.15, -8.2],
    rotationY: -Math.PI / 2,
    scale: 1.0,
    pbrProfile: 'carved-granite',
    sourceAttribution: 'Harex-Studio (Sketchfab) — CC BY-NC 4.0',
    pedestal: {
      center: [83.2, 0.575, -8.2],
      size: [0.36, 1.15, 3.3],
    },
    plaque: {
      position: [82.35, 0.0, -8.2],
      rotationY: -Math.PI / 2,
      texturePath: '/assets/museum/cultural-heritage/labels/cult_mahabalipuram_wall_001.jpg',
    },
    spotlight: {
      position: [80.8, 4.1, -8.2],
      target: [83.2, 1.75, -8.2],
      color: '#fff4e2',
      intensity: 15,
      distance: 9,
      angle: 0.55,
      penumbra: 0.8,
    },
  },
  {
    artifactId: 'cult_simma_yazhi_001',
    displayName: 'Tamil Simha Yazhi Stone Sculpture (Mahabalipuram)',
    galleryId: 'cultural-heritage',
    modelPath: '/assets/museum/imported-optimized/photogrammetry_of_tamil_-simma_yazhi.glb',
    position: [80.6, 0.28, 14.3],
    rotationY: Math.PI,
    scale: 1.0,
    pbrProfile: 'carved-granite',
    sourceAttribution: 'Harex-Studio (Sketchfab) — CC BY-NC 4.0',
    pedestal: {
      center: [80.6, 0.14, 14.3],
      size: [1.16, 0.28, 0.88],
    },
    plaque: {
      position: [80.6, 0.0, 13.2],
      rotationY: Math.PI,
      texturePath: '/assets/museum/cultural-heritage/labels/cult_simma_yazhi_001.jpg',
    },
    spotlight: {
      position: [80.6, 4.1, 12.2],
      target: [80.6, 1.0, 14.3],
      color: '#fff4e2',
      intensity: 14,
      distance: 9,
      angle: 0.48,
      penumbra: 0.78,
    },
  },
];

function applyPbrProfile(mat: THREE.MeshStandardMaterial, profile: PbrProfile, anisotropy: number): void {
  if (mat.map) {
    mat.map.anisotropy = anisotropy;
  }
  switch (profile) {
    case 'chola-bronze':
      mat.metalness = 0.78;
      mat.roughness = 0.46;
      mat.envMapIntensity = 1.15;
      mat.aoMapIntensity = 0.75;
      break;
    case 'traditional-bronze':
      mat.metalness = 0.76;
      mat.roughness = 0.5;
      mat.envMapIntensity = 1.1;
      break;
    case 'aged-thai-bronze':
      mat.envMapIntensity = 1.05;
      break;
    case 'terracotta-pottery':
      mat.metalness = 0.0;
      mat.roughness = Math.max(mat.roughness, 0.84);
      mat.envMapIntensity = 0.4;
      break;
    case 'carved-granite':
      mat.metalness = 0.0;
      mat.roughness = Math.max(mat.roughness, 0.86);
      mat.envMapIntensity = 0.35;
      break;
  }
  mat.needsUpdate = true;
}

class ArtifactLoadErrorBoundary extends Component<
  { artifactId: string; onFailed: (artifactId: string) => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(err: unknown) {
    console.error(`[GalleryApprovedArtifacts] Failed to load ${this.props.artifactId}:`, err);
    this.props.onFailed(this.props.artifactId);
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

interface ArtifactPlaqueStandProps {
  artifactId: string;
  galleryId: GalleryKey;
  position: [number, number, number];
  rotationY: number;
  texturePath: string;
  anisotropy: number;
}

function ArtifactPlaqueStand({
  artifactId,
  galleryId,
  position,
  rotationY,
  texturePath,
  anisotropy,
}: ArtifactPlaqueStandProps) {
  const { camera } = useThree();
  const faceMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const standWorldPos = useMemo(
    () => new THREE.Vector3(position[0], 1.0, position[2]),
    [position]
  );

  const plaqueTex = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load(texturePath);
    // PlaneGeometry UVs use standard Three.js v=1 top orientation
    tex.flipY = true;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = anisotropy;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }, [texturePath, anisotropy]);

  useEffect(() => {
    return () => {
      plaqueTex.dispose();
    };
  }, [plaqueTex]);

  useFrame(() => {
    const mat = faceMatRef.current;
    if (!mat) return;
    const distSq = camera.position.distanceToSquared(standWorldPos);
    const targetEmissive = distSq <= 9.0 ? 0.42 : distSq <= 25.0 ? 0.28 : 0.16;
    if (Math.abs(mat.emissiveIntensity - targetEmissive) > 0.01) {
      mat.emissiveIntensity = targetEmissive;
    }
  });

  return (
    <group
      name={`plaque_stand_${artifactId}`}
      position={position}
      rotation={[0, rotationY, 0]}
    >
      {/* Heavy dark bronze base plate */}
      <mesh position={[0, 0.015, 0]} receiveShadow>
        <boxGeometry args={[0.24, 0.03, 0.2]} />
        <meshStandardMaterial color="#1f1a14" metalness={0.55} roughness={0.52} />
      </mesh>
      {/* Vertical bronze pedestal post */}
      <mesh position={[0, 0.49, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.042, 0.94, 0.042]} />
        <meshStandardMaterial color="#2a2219" metalness={0.65} roughness={0.44} />
      </mesh>
      {/* Tilted lectern plaque head */}
      <group position={[0, 0.98, 0.02]} rotation={[-Math.PI / 5, 0, 0]}>
        <mesh position={[0, 0, -0.008]} castShadow receiveShadow>
          <boxGeometry args={[0.66, 0.48, 0.018]} />
          <meshStandardMaterial color="#2a2219" metalness={0.62} roughness={0.45} />
        </mesh>
        <mesh
          position={[0, 0, 0.003]}
          name={`plaque_${artifactId}`}
          userData={{ galleryId, museumArtifactId: `${artifactId}_plaque` }}
        >
          <planeGeometry args={[0.62, 0.444]} />
          <meshStandardMaterial
            ref={faceMatRef}
            map={plaqueTex}
            emissive="#ffffff"
            emissiveMap={plaqueTex}
            emissiveIntensity={0.22}
            roughness={0.76}
            metalness={0.0}
          />
        </mesh>
      </group>
    </group>
  );
}

interface ApprovedArtifactInstanceProps {
  config: ApprovedArtifactConfig;
  clusterController: GalleryClusterController;
  anisotropy: number;
}

function ApprovedArtifactInstance({
  config,
  clusterController,
  anisotropy,
}: ApprovedArtifactInstanceProps) {
  const gltf = useGLTF(config.modelPath, LOCAL_DRACO_PATH);
  const spotRef = useRef<THREE.SpotLight | null>(null);
  const spotTarget = useMemo(() => {
    const obj = new THREE.Object3D();
    obj.position.set(...config.spotlight.target);
    return obj;
  }, [config.spotlight.target]);

  const { clonedRoot, clonedMaterials } = useMemo(() => {
    const cloned = gltf.scene.clone(true);
    const mats: THREE.Material[] = [];

    cloned.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      obj.frustumCulled = true;
      obj.userData.galleryId = config.galleryId;
      obj.userData.museumArtifactId = config.artifactId;
      obj.userData.sourceAttribution = config.sourceAttribution;

      const srcMat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
      if (srcMat instanceof THREE.MeshStandardMaterial) {
        const mat = srcMat.clone();
        applyPbrProfile(mat, config.pbrProfile, anisotropy);
        obj.material = mat;
        mats.push(mat);
      }
    });

    return { clonedRoot: cloned, clonedMaterials: mats };
  }, [gltf, config, anisotropy]);

  useEffect(() => {
    if (spotRef.current) {
      spotRef.current.target = spotTarget;
    }
  }, [spotTarget]);

  // Hide old placeholder cluster ONLY after replacement GLB resolves; restore on unmount
  useEffect(() => {
    if (config.filterCluster) {
      clusterController.hideCluster(config.artifactId, config.filterCluster);
    }
    return () => {
      if (config.filterCluster) {
        clusterController.restoreArtifact(config.artifactId);
      }
      for (const mat of clonedMaterials) {
        mat.dispose();
      }
    };
  }, [clusterController, config, clonedMaterials]);

  return (
    <group name={`approved_artifact_${config.artifactId}`}>
      <primitive object={spotTarget} />
      <spotLight
        ref={spotRef}
        position={config.spotlight.position}
        color={config.spotlight.color}
        intensity={config.spotlight.intensity}
        distance={config.spotlight.distance}
        decay={2}
        angle={config.spotlight.angle}
        penumbra={config.spotlight.penumbra}
      />

      {config.pedestal && (
        <mesh
          name={`pedestal_${config.artifactId}`}
          position={config.pedestal.center}
          castShadow
          receiveShadow
          userData={{ galleryId: config.galleryId, museumArtifactId: config.artifactId }}
        >
          <boxGeometry args={config.pedestal.size} />
          <meshStandardMaterial
            color={config.galleryId === 'archaeology-bronze' ? '#5e584f' : '#6c655c'}
            roughness={0.82}
            metalness={0.05}
            envMapIntensity={0.35}
          />
        </mesh>
      )}

      <primitive
        object={clonedRoot}
        position={config.position}
        rotation={[0, config.rotationY, 0]}
        scale={[config.scale, config.scale, config.scale]}
      />

      <ArtifactPlaqueStand
        artifactId={config.artifactId}
        galleryId={config.galleryId}
        position={config.plaque.position}
        rotationY={config.plaque.rotationY}
        texturePath={config.plaque.texturePath}
        anisotropy={anisotropy}
      />
    </group>
  );
}

interface GalleryApprovedArtifactsProps {
  museumScene: THREE.Object3D;
}

/**
 * Lazy-loads the 6 user-approved optimized Sketchfab/institution 3D exhibits into the
 * Archaeology & Bronze Gallery (4 assets) and Cultural Heritage Gallery (2 assets)
 * without modifying `complete_museum.glb` or `MainGalleryNataraja`.
 */
export function GalleryApprovedArtifacts({ museumScene }: GalleryApprovedArtifactsProps) {
  const { gl, camera } = useThree();
  const maxAnisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy() || 4);

  const [archActivated, setArchActivated] = useState(false);
  const [cultActivated, setCultActivated] = useState(false);

  const clusterController = useMemo(
    () => new GalleryClusterController(museumScene),
    [museumScene]
  );

  useEffect(() => {
    return () => {
      clusterController.disposeAll();
    };
  }, [clusterController]);

  // Lazy-trigger gallery GLB downloads only when visitor enters/approaches that wing
  useFrame(() => {
    const { x, z } = camera.position;
    if (!archActivated && x > 5.0 && z < -42.0 && z > -82.0) {
      setArchActivated(true);
    }
    if (!cultActivated && x > 48.0) {
      setCultActivated(true);
    }
  });

  const handleLoadFailed = (artifactId: string) => {
    clusterController.restoreArtifact(artifactId);
  };

  const activeArtifacts = useMemo(() => {
    return APPROVED_GALLERY_ARTIFACTS.filter((item) => {
      if (item.galleryId === 'archaeology-bronze') return archActivated;
      if (item.galleryId === 'cultural-heritage') return cultActivated;
      return false;
    });
  }, [archActivated, cultActivated]);

  return (
    <group name="phase2b_approved_gallery_artifacts">
      {activeArtifacts.map((config) => (
        <ArtifactLoadErrorBoundary
          key={config.artifactId}
          artifactId={config.artifactId}
          onFailed={handleLoadFailed}
        >
          <Suspense fallback={null}>
            <ApprovedArtifactInstance
              config={config}
              clusterController={clusterController}
              anisotropy={maxAnisotropy}
            />
          </Suspense>
        </ArtifactLoadErrorBoundary>
      ))}
    </group>
  );
}

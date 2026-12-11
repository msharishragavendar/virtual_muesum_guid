import { Suspense, useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { MUSEUM_CONFIG } from '../utils/museumConfig';
import {
  getActiveInteriorBuilding,
  MuseumCollisionSystem,
} from '../utils/collisionSystem';
import {
  enhanceMainGallery,
  InfoBoardMaterialHandle,
} from '../utils/mainGalleryEnhancer';
import { MainGalleryNataraja } from './MainGalleryNataraja';
import { GalleryApprovedArtifacts } from './GalleryApprovedArtifacts';
import { NaturalHistoryGallery } from './NaturalHistoryGallery';
import { NationalArtGallery } from './NationalArtGallery';
import {
  DigitalExperienceGallery,
  DigitalZoneId,
} from './DigitalExperienceGallery';
import { MuseumFacilitiesGallery } from './MuseumFacilitiesGallery';
import { ArchaeologyCultural2DExhibits } from './ArchaeologyCultural2DExhibits';

interface ExtractedLight {
  kind: 'point' | 'spot';
  position: THREE.Vector3;
  targetPosition: THREE.Vector3;
  color: THREE.Color;
  intensity: number;
  distance: number;
  decay: number;
  angle: number;
  penumbra: number;
}

interface ShellGroupRefs {
  b1: THREE.Object3D[];
  b2: THREE.Object3D[];
  b3: THREE.Object3D[];
}

interface MuseumProps {
  onCollisionReady: (system: MuseumCollisionSystem) => void;
  onModelLoaded: (stats: {
    meshesProcessed: number;
    floorTriangles: number;
    wallTriangles: number;
    lightsPooled: number;
  }) => void;
  onSelectNhExhibit?: (exhibitId: string) => void;
  onSelectNagExhibit?: (exhibitId: string) => void;
  onSelectDigZone?: (zoneId: DigitalZoneId) => void;
  onSelectFacility?: (facilityId: string) => void;
  onSelectArchCult2DExhibit?: (exhibitId: string) => void;
}

const SPOT_POOL_SIZE = 8;
const POINT_POOL_SIZE = 4;

export function Museum({
  onCollisionReady,
  onModelLoaded,
  onSelectNhExhibit,
  onSelectNagExhibit,
  onSelectDigZone,
  onSelectFacility,
  onSelectArchCult2DExhibit,
}: MuseumProps) {
  const gltf = useGLTF(MUSEUM_CONFIG.modelPath);
  const { camera, gl, scene: threeScene } = useThree();

  const spotRefs = useRef<(THREE.SpotLight | null)[]>([]);
  const pointRefs = useRef<(THREE.PointLight | null)[]>([]);
  const infoBoardsRef = useRef<InfoBoardMaterialHandle[]>([]);
  const lastShellRef = useRef<'none' | 'b1' | 'b2' | 'b3'>('none');
  const lightUpdateAccRef = useRef(0);

  // Pre-allocated scratch arrays for zero per-frame allocations
  const nearestSpotsRef = useRef<{ idx: number; distSq: number }[]>(
    Array.from({ length: SPOT_POOL_SIZE }, () => ({ idx: -1, distSq: Infinity }))
  );
  const nearestPointsRef = useRef<{ idx: number; distSq: number }[]>(
    Array.from({ length: POINT_POOL_SIZE }, () => ({ idx: -1, distSq: Infinity }))
  );

  const { scene, spotLights, pointLights, shellRefs } = useMemo(() => {
    const root = gltf.scene;
    root.updateMatrixWorld(true);

    const extractedSpots: ExtractedLight[] = [];
    const extractedPoints: ExtractedLight[] = [];
    const lightsToDetach: THREE.Light[] = [];
    const shells: ShellGroupRefs = { b1: [], b2: [], b3: [] };

    const worldPos = new THREE.Vector3();
    const targetWorldPos = new THREE.Vector3();

    root.traverse((obj) => {
      // Collect exterior building shell meshes so we can toggle them cleanly when inside
      if (obj.name.startsWith('Building1_Main_Museum__')) {
        shells.b1.push(obj);
      } else if (obj.name.startsWith('Building2_Art_Sculpture_Gallery__')) {
        shells.b2.push(obj);
      } else if (obj.name.startsWith('Building3_Heritage_NaturalHistory__')) {
        shells.b3.push(obj);
      }

      if (obj instanceof THREE.Mesh) {
        obj.frustumCulled = true;

        // Eliminate coplanar Z-fighting between Ground__grass (y=0) and interior floors (y=0)
        // as well as between interior base floors and floor inlays/medallions.
        const name = obj.name;
        let polyFactor = 0;
        let polyUnits = 0;

        if (name === 'Ground__grass') {
          obj.position.y -= 0.035;
          polyFactor = 4;
          polyUnits = 4;
        } else if (name === 'Ground__earth') {
          obj.position.y -= 0.02;
          polyFactor = 6;
          polyUnits = 6;
        } else if (
          name === 'arch_floor_marble_polished' ||
          name === 'floorA' ||
          name === 'floor' ||
          name === 'floor#1' ||
          name.endsWith('/floor')
        ) {
          obj.position.y += 0.006;
          polyFactor = -1;
          polyUnits = -1;
        } else if (
          name === 'arch_floor_inlay_stone' ||
          name === 'floor_medallion' ||
          name === 'floorB' ||
          name === 'floor_paths#1' ||
          name.includes('Floor_Wayfinding') ||
          name.includes('VR_Floor_Mat') ||
          name === 'stripO' ||
          name === 'stripB'
        ) {
          obj.position.y += 0.012;
          polyFactor = -2;
          polyUnits = -2;
        }

        // Selective shadow configuration for balanced visual quality & GPU performance
        const isLargeArch =
          name.includes('Ground__') ||
          name.includes('Pathways__') ||
          name.includes('Building') ||
          name.includes('Main_Visitor_Gate') ||
          name.includes('Perimeter_Wall') ||
          name.includes('Ticket_Offices') ||
          name.includes('arch_') ||
          name.includes('wall_') ||
          name.includes('floor') ||
          name.includes('pilaster');

        obj.receiveShadow = true;
        obj.castShadow = isLargeArch;

        // Preserve original material settings while applying depth bias where needed
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const mat of mats) {
          if (!mat) continue;
          if (mat instanceof THREE.MeshStandardMaterial) {
            mat.envMapIntensity = 0.85;
          }
          if (polyFactor !== 0) {
            mat.polygonOffset = true;
            mat.polygonOffsetFactor = polyFactor;
            mat.polygonOffsetUnits = polyUnits;
            mat.needsUpdate = true;
          }
        }
      }

      if (obj instanceof THREE.SpotLight) {
        obj.getWorldPosition(worldPos);
        obj.target.updateMatrixWorld(true);
        obj.target.getWorldPosition(targetWorldPos);

        const inMainGallery =
          Math.abs(worldPos.x) < 8.5 && worldPos.z > -76 && worldPos.z < -49;
        const isCentralDoubleSpot =
          obj.name === 'light_spot_01_E01b' || obj.name === 'light_spot_02_E01';
        const spotScale = inMainGallery
          ? isCentralDoubleSpot
            ? 0.2
            : 0.44
          : 1.0;

        extractedSpots.push({
          kind: 'spot',
          position: worldPos.clone(),
          targetPosition: targetWorldPos.clone(),
          color: obj.color.clone(),
          intensity: obj.intensity * spotScale,
          distance: obj.distance > 0 ? obj.distance : 22,
          decay: obj.decay || 2,
          angle: inMainGallery ? Math.max(obj.angle || 0.45, 0.44) : obj.angle || 0.45,
          penumbra: inMainGallery ? 0.75 : obj.penumbra || 0.35,
        });
        lightsToDetach.push(obj);
      } else if (obj instanceof THREE.PointLight) {
        obj.getWorldPosition(worldPos);

        const inMainGallery =
          Math.abs(worldPos.x) < 8.5 && worldPos.z > -76 && worldPos.z < -49;
        const ptScale = inMainGallery ? 0.56 : 1.0;

        extractedPoints.push({
          kind: 'point',
          position: worldPos.clone(),
          targetPosition: worldPos.clone(),
          color: obj.color.clone(),
          intensity: obj.intensity * ptScale,
          distance: obj.distance > 0 ? obj.distance : 18,
          decay: obj.decay || 2,
          angle: 0,
          penumbra: 0,
        });
        lightsToDetach.push(obj);
      }
    });

    // Remove the 147 embedded GLTF lights from the live scene graph so Three.js compiles
    // shaders with a small fixed light pool rather than 147 dynamic uniform lights.
    for (const light of lightsToDetach) {
      light.parent?.remove(light);
      if (light instanceof THREE.SpotLight && light.target.parent) {
        light.target.parent.remove(light.target);
      }
    }

    return {
      scene: root,
      spotLights: extractedSpots,
      pointLights: extractedPoints,
      shellRefs: shells,
    };
  }, [gltf]);

  // Build spatial collision & ground-height acceleration structure once on load
  useEffect(() => {
    const collision = new MuseumCollisionSystem(scene);
    onCollisionReady(collision);
    onModelLoaded({
      meshesProcessed: collision.stats.meshesProcessed,
      floorTriangles: collision.stats.floorTriangles,
      wallTriangles: collision.stats.wallTriangles,
      lightsPooled: spotLights.length + pointLights.length,
    });
  }, [scene, spotLights.length, pointLights.length, onCollisionReady, onModelLoaded]);

  // Apply Main Gallery texture authenticity, Nataraja replacement, & RAG metadata
  useEffect(() => {
    const maxAnisotropy = gl.capabilities.getMaxAnisotropy();
    const enhancement = enhanceMainGallery(scene, maxAnisotropy);
    infoBoardsRef.current = enhancement.infoBoards;
    return () => {
      infoBoardsRef.current = [];
      enhancement.cleanup();
    };
  }, [scene, gl]);

  // Ensure pooled spotlight targets are attached to the Three.js scene
  useEffect(() => {
    const spots = spotRefs.current;
    for (let i = 0; i < spots.length; i++) {
      const spot = spots[i];
      if (spot && !spot.target.parent) {
        threeScene.add(spot.target);
      }
    }
    return () => {
      for (let i = 0; i < spots.length; i++) {
        const spot = spots[i];
        if (spot && spot.target.parent === threeScene) {
          threeScene.remove(spot.target);
        }
      }
    };
  }, [threeScene]);

  // Update active pooled accent lights and exterior/interior shell visibility in frame loop
  useFrame((_, delta) => {
    const camX = camera.position.x;
    const camY = camera.position.y;
    const camZ = camera.position.z;

    // 1. Toggle overlapping exterior building shells when visitor enters a building interior
    const activeShell = getActiveInteriorBuilding(camX, camZ);
    if (activeShell !== lastShellRef.current) {
      lastShellRef.current = activeShell;
      const showB1 = activeShell !== 'b1';
      const showB2 = activeShell !== 'b2';
      const showB3 = activeShell !== 'b3';
      for (let i = 0; i < shellRefs.b1.length; i++) shellRefs.b1[i].visible = showB1;
      for (let i = 0; i < shellRefs.b2.length; i++) shellRefs.b2[i].visible = showB2;
      for (let i = 0; i < shellRefs.b3.length; i++) shellRefs.b3[i].visible = showB3;
    }

    // 1b. Balance indoor/outdoor exposure specifically around Main Gallery & entrance arch
    const inMainZoneX = Math.abs(camX) <= 8.5;
    let targetExposure: number = MUSEUM_CONFIG.rendering.toneMappingExposure;
    if (inMainZoneX && camZ >= -56.0 && camZ <= -47.2) {
      targetExposure = 0.84;
    } else if (inMainZoneX && camZ >= -75.5 && camZ < -56.0) {
      targetExposure = 0.91;
    }
    gl.toneMappingExposure = THREE.MathUtils.lerp(
      gl.toneMappingExposure,
      targetExposure,
      Math.min(1, delta * 4.5)
    );

    // 2. Refresh nearest pooled museum lights & board proximity readability every ~0.12s (zero allocations)
    lightUpdateAccRef.current += delta;
    if (lightUpdateAccRef.current < 0.12) return;
    lightUpdateAccRef.current = 0;

    // Proximity legibility boost for Main Gallery information boards
    const boards = infoBoardsRef.current;
    for (let i = 0; i < boards.length; i++) {
      const b = boards[i];
      const dx = b.worldPos.x - camX;
      const dy = b.worldPos.y - camY;
      const dz = b.worldPos.z - camZ;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      const t = THREE.MathUtils.clamp((3.0 - dist) / 1.8, 0, 1);
      b.material.emissiveIntensity = 0.2 + t * 0.26;
    }

    const maxDistSq =
      MUSEUM_CONFIG.lighting.accentLightMaxDistance *
      MUSEUM_CONFIG.lighting.accentLightMaxDistance;

    // Select nearest SpotLights
    const topSpots = nearestSpotsRef.current;
    for (let k = 0; k < SPOT_POOL_SIZE; k++) {
      topSpots[k].idx = -1;
      topSpots[k].distSq = maxDistSq;
    }
    for (let i = 0; i < spotLights.length; i++) {
      const l = spotLights[i];
      const dx = l.position.x - camX;
      const dy = l.position.y - camY;
      const dz = l.position.z - camZ;
      const dSq = dx * dx + dy * dy + dz * dz;
      if (dSq >= topSpots[SPOT_POOL_SIZE - 1].distSq) continue;

      let insertAt = SPOT_POOL_SIZE - 1;
      while (insertAt > 0 && dSq < topSpots[insertAt - 1].distSq) {
        topSpots[insertAt].idx = topSpots[insertAt - 1].idx;
        topSpots[insertAt].distSq = topSpots[insertAt - 1].distSq;
        insertAt--;
      }
      topSpots[insertAt].idx = i;
      topSpots[insertAt].distSq = dSq;
    }
    for (let k = 0; k < SPOT_POOL_SIZE; k++) {
      const poolSpot = spotRefs.current[k];
      if (!poolSpot) continue;
      const srcIdx = topSpots[k].idx;
      if (srcIdx === -1) {
        poolSpot.intensity = 0;
      } else {
        const src = spotLights[srcIdx];
        poolSpot.position.copy(src.position);
        poolSpot.target.position.copy(src.targetPosition);
        poolSpot.target.updateMatrixWorld();
        poolSpot.color.copy(src.color);
        poolSpot.intensity = src.intensity;
        poolSpot.distance = src.distance;
        poolSpot.decay = src.decay;
        poolSpot.angle = src.angle;
        poolSpot.penumbra = src.penumbra;
      }
    }

    // Select nearest PointLights
    const topPoints = nearestPointsRef.current;
    for (let k = 0; k < POINT_POOL_SIZE; k++) {
      topPoints[k].idx = -1;
      topPoints[k].distSq = maxDistSq;
    }
    for (let i = 0; i < pointLights.length; i++) {
      const l = pointLights[i];
      const dx = l.position.x - camX;
      const dy = l.position.y - camY;
      const dz = l.position.z - camZ;
      const dSq = dx * dx + dy * dy + dz * dz;
      if (dSq >= topPoints[POINT_POOL_SIZE - 1].distSq) continue;

      let insertAt = POINT_POOL_SIZE - 1;
      while (insertAt > 0 && dSq < topPoints[insertAt - 1].distSq) {
        topPoints[insertAt].idx = topPoints[insertAt - 1].idx;
        topPoints[insertAt].distSq = topPoints[insertAt - 1].distSq;
        insertAt--;
      }
      topPoints[insertAt].idx = i;
      topPoints[insertAt].distSq = dSq;
    }
    for (let k = 0; k < POINT_POOL_SIZE; k++) {
      const poolPt = pointRefs.current[k];
      if (!poolPt) continue;
      const srcIdx = topPoints[k].idx;
      if (srcIdx === -1) {
        poolPt.intensity = 0;
      } else {
        const src = pointLights[srcIdx];
        poolPt.position.copy(src.position);
        poolPt.color.copy(src.color);
        poolPt.intensity = src.intensity;
        poolPt.distance = src.distance;
        poolPt.decay = src.decay;
      }
    }
  });

  return (
    <>
      {/* Procedural museum interior/exterior IBL reflections for realistic bronze & gilt metals */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#fff4e0"
          scale={[18, 18, 1]}
          position={[0, 10, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#f7e6ce"
          scale={[16, 6, 1]}
          position={[8, 4, 0]}
          rotation={[0, -Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#e8eff8"
          scale={[16, 6, 1]}
          position={[-8, 4, 0]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.75}
          color="#fff2dc"
          scale={[16, 6, 1]}
          position={[0, 3, 10]}
          rotation={[0, Math.PI, 0]}
        />
      </Environment>

      {/* Global Museum Illumination */}
      <ambientLight
        color="#fffaf0"
        intensity={MUSEUM_CONFIG.lighting.ambientIntensity}
      />
      <hemisphereLight
        args={['#fff8ee', '#4b453d', MUSEUM_CONFIG.lighting.hemisphereIntensity]}
      />
      <directionalLight
        color="#fff5e4"
        intensity={MUSEUM_CONFIG.lighting.sunIntensity}
        position={MUSEUM_CONFIG.lighting.sunPosition}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-near={10}
        shadow-camera-far={280}
        shadow-camera-left={-95}
        shadow-camera-right={95}
        shadow-camera-top={95}
        shadow-camera-bottom={-95}
      />

      {/* Fixed-size pooled museum accent lights from GLB KHR_lights_punctual */}
      {Array.from({ length: SPOT_POOL_SIZE }).map((_, i) => (
        <spotLight
          key={`pool-spot-${i}`}
          ref={(el) => {
            spotRefs.current[i] = el;
          }}
          intensity={0}
          distance={22}
          decay={2}
          angle={0.45}
          penumbra={0.35}
        />
      ))}
      {Array.from({ length: POINT_POOL_SIZE }).map((_, i) => (
        <pointLight
          key={`pool-point-${i}`}
          ref={(el) => {
            pointRefs.current[i] = el;
          }}
          intensity={0}
          distance={18}
          decay={2}
        />
      ))}

      {/* Original museum GLB rendered at exact 1:1 scale, rotation, and origin */}
      <primitive
        object={scene}
        onClick={(e: { delta: number; stopPropagation: () => void; object: THREE.Object3D }) => {
          if (e.delta > 6) return;
          const nhId = e.object?.userData?.nhExhibitId as string | undefined;
          if (nhId && onSelectNhExhibit) {
            e.stopPropagation();
            onSelectNhExhibit(nhId);
            return;
          }
          const nagId = e.object?.userData?.nagExhibitId as string | undefined;
          if (nagId && onSelectNagExhibit) {
            e.stopPropagation();
            onSelectNagExhibit(nagId);
            return;
          }
          const digZone = e.object?.userData?.digZoneId as DigitalZoneId | undefined;
          if (digZone && onSelectDigZone) {
            e.stopPropagation();
            onSelectDigZone(digZone);
            return;
          }
          const facilityId = e.object?.userData?.facilityId as string | undefined;
          if (facilityId && onSelectFacility) {
            e.stopPropagation();
            onSelectFacility(facilityId);
          }
        }}
        onPointerOver={(e: { object: THREE.Object3D }) => {
          if (
            e.object?.userData?.nhExhibitId ||
            e.object?.userData?.nagExhibitId ||
            e.object?.userData?.digZoneId ||
            e.object?.userData?.facilityId
          ) {
            document.body.style.cursor = 'pointer';
          }
        }}
        onPointerOut={() => {
          document.body.style.cursor = '';
        }}
      />

      {/* Runtime Chola-period Bronze Shiva Nataraja centerpiece on plinth_center */}
      <Suspense fallback={null}>
        <MainGalleryNataraja />
      </Suspense>

      {/* Lazy-loaded approved 3D exhibits for Archaeology & Bronze and Cultural Heritage galleries */}
      <GalleryApprovedArtifacts museumScene={scene} />

      {/* Lazy-loaded lightweight 2D specimen & educational exhibits inside Natural History */}
      <NaturalHistoryGallery
        museumScene={scene}
        onSelectExhibit={(id) => onSelectNhExhibit?.(id)}
      />

      {/* Lazy-loaded 2D Indian art exhibition inside National Art Gallery */}
      <NationalArtGallery
        museumScene={scene}
        onSelectExhibit={(id) => onSelectNagExhibit?.(id)}
      />

      {/* Lazy-loaded interactive Digital Experience kiosk screens & triggers */}
      <DigitalExperienceGallery museumScene={scene} />

      {/* Lazy-loaded visitor service boards & clickable facility areas */}
      <MuseumFacilitiesGallery museumScene={scene} />

      {/* Lazy-loaded 2D museum exhibits for Archaeology & Bronze and Cultural Heritage */}
      <ArchaeologyCultural2DExhibits
        onSelectExhibit={(id) => onSelectArchCult2DExhibit?.(id)}
      />
    </>
  );
}

useGLTF.preload(MUSEUM_CONFIG.modelPath);

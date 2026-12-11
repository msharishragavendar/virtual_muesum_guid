import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MuseumCollisionSystem } from '../utils/collisionSystem';
import { NavDestination } from '../navigation/navigationGraph';
import { RouteWaypoint } from '../navigation/pathfinding';

interface RouteVisualizer3DProps {
  waypoints: RouteWaypoint[];
  destination: NavDestination | null;
  collisionSystem: MuseumCollisionSystem | null;
  arrived: boolean;
}

interface SampledPoint {
  x: number;
  y: number;
  z: number;
  tx: number;
  tz: number;
}

const MAX_ARROWS = 160;

function sampleRoutePoints(
  waypoints: RouteWaypoint[],
  collisionSystem: MuseumCollisionSystem | null
): SampledPoint[] {
  if (waypoints.length < 2) return [];

  const rawPts: { x: number; y: number; z: number }[] = [];
  let runningY = waypoints[0].y;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const segLen = Math.hypot(dx, dz);
    if (segLen < 0.05) continue;

    const steps = Math.max(1, Math.ceil(segLen / 0.85));
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      const x = a.x + dx * t;
      const z = a.z + dz * t;
      let y = a.y + (b.y - a.y) * t;
      if (collisionSystem) {
        y = collisionSystem.getGroundHeight(x, z, runningY, 1.2);
      }
      runningY = y;
      rawPts.push({ x, y, z });
    }
  }

  const last = waypoints[waypoints.length - 1];
  let lastY = last.y;
  if (collisionSystem) {
    lastY = collisionSystem.getGroundHeight(last.x, last.z, runningY, 1.2);
  }
  rawPts.push({ x: last.x, y: lastY, z: last.z });

  // Lightly smooth Y across doorway threshold drops so the floor ribbon doesn't spike
  const smoothedY = rawPts.map((p) => p.y);
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 1; i < rawPts.length - 1; i++) {
      smoothedY[i] = (smoothedY[i - 1] + smoothedY[i] * 2 + smoothedY[i + 1]) * 0.25;
    }
  }

  const out: SampledPoint[] = [];
  for (let i = 0; i < rawPts.length; i++) {
    const prev = rawPts[Math.max(0, i - 1)];
    const next = rawPts[Math.min(rawPts.length - 1, i + 1)];
    let tx = next.x - prev.x;
    let tz = next.z - prev.z;
    const tLen = Math.hypot(tx, tz) || 1;
    tx /= tLen;
    tz /= tLen;
    out.push({
      x: rawPts[i].x,
      y: smoothedY[i],
      z: rawPts[i].z,
      tx,
      tz,
    });
  }
  return out;
}

function buildRibbonGeometry(
  points: SampledPoint[],
  halfWidth: number,
  yOffset: number
): THREE.BufferGeometry {
  const geom = new THREE.BufferGeometry();
  if (points.length < 2) return geom;

  const vertCount = points.length * 2;
  const positions = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices: number[] = [];

  let accumDist = 0;
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (i > 0) {
      accumDist += Math.hypot(p.x - points[i - 1].x, p.z - points[i - 1].z);
    }
    // Right perpendicular in XZ: (-tz, tx)
    const rx = -p.tz * halfWidth;
    const rz = p.tx * halfWidth;

    const base = i * 6;
    positions[base] = p.x - rx;
    positions[base + 1] = p.y + yOffset;
    positions[base + 2] = p.z - rz;

    positions[base + 3] = p.x + rx;
    positions[base + 4] = p.y + yOffset;
    positions[base + 5] = p.z + rz;

    const uvBase = i * 4;
    uvs[uvBase] = 0;
    uvs[uvBase + 1] = accumDist;
    uvs[uvBase + 2] = 1;
    uvs[uvBase + 3] = accumDist;

    if (i < points.length - 1) {
      const a = i * 2;
      const b = i * 2 + 1;
      const c = (i + 1) * 2;
      const d = (i + 1) * 2 + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

function createArrowGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.34);
  shape.lineTo(0.24, -0.14);
  shape.lineTo(0.08, -0.14);
  shape.lineTo(0, 0.04);
  shape.lineTo(-0.08, -0.14);
  shape.lineTo(-0.24, -0.14);
  shape.closePath();

  const geom = new THREE.ShapeGeometry(shape);
  geom.rotateX(-Math.PI / 2);
  return geom;
}

export function RouteVisualizer3D({
  waypoints,
  destination,
  collisionSystem,
  arrived,
}: RouteVisualizer3DProps) {
  const arrowMeshRef = useRef<THREE.InstancedMesh | null>(null);
  const beaconRingRef = useRef<THREE.Mesh | null>(null);
  const beaconDiamondRef = useRef<THREE.Mesh | null>(null);
  const coreMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const glowMatRef = useRef<THREE.MeshBasicMaterial | null>(null);

  const sampled = useMemo(
    () => sampleRoutePoints(waypoints, collisionSystem),
    [waypoints, collisionSystem]
  );

  const { coreGeo, glowGeo, arrowGeo, arrowTransforms, destPos, destRadius } =
    useMemo(() => {
      const cGeo = buildRibbonGeometry(sampled, 0.14, 0.065);
      const gGeo = buildRibbonGeometry(sampled, 0.42, 0.045);
      const aGeo = createArrowGeometry();

      const transforms: { x: number; y: number; z: number; yaw: number }[] = [];
      let distSinceArrow = 1.4;
      for (let i = 1; i < sampled.length - 1 && transforms.length < MAX_ARROWS; i++) {
        const prev = sampled[i - 1];
        const cur = sampled[i];
        distSinceArrow += Math.hypot(cur.x - prev.x, cur.z - prev.z);
        if (distSinceArrow >= 2.5) {
          distSinceArrow = 0;
          // Three.js arrow shape points toward -Z when yaw=0 -> atan2(-tx, -tz)
          const yaw = Math.atan2(-cur.tx, -cur.tz);
          transforms.push({
            x: cur.x,
            y: cur.y + 0.085,
            z: cur.z,
            yaw,
          });
        }
      }

      let dPos: [number, number, number] | null = null;
      if (destination) {
        const raw = destination.highlightPos ?? [
          waypoints[waypoints.length - 1]?.x ?? 0,
          waypoints[waypoints.length - 1]?.y ?? 0,
          waypoints[waypoints.length - 1]?.z ?? 0,
        ];
        const floorY = collisionSystem
          ? collisionSystem.getGroundHeight(raw[0], raw[2], raw[1], 1.2)
          : raw[1];
        dPos = [raw[0], floorY, raw[2]];
      }

      return {
        coreGeo: cGeo,
        glowGeo: gGeo,
        arrowGeo: aGeo,
        arrowTransforms: transforms,
        destPos: dPos,
        destRadius: destination ? Math.max(1.1, destination.arrivalRadius * 0.55) : 1.4,
      };
    }, [sampled, destination, waypoints, collisionSystem]);

  // Dispose dynamically generated BufferGeometries on route updates / unmount
  useEffect(() => {
    return () => {
      coreGeo.dispose();
      glowGeo.dispose();
      arrowGeo.dispose();
    };
  }, [coreGeo, glowGeo, arrowGeo]);

  // Pre-allocated matrix/color scratch objects for zero-GC animation
  const dummyObjRef = useRef(new THREE.Object3D());
  const colorScratchRef = useRef(new THREE.Color());

  useEffect(() => {
    const inst = arrowMeshRef.current;
    if (!inst) return;
    const dummy = dummyObjRef.current;
    inst.count = arrowTransforms.length;
    for (let i = 0; i < arrowTransforms.length; i++) {
      const t = arrowTransforms[i];
      dummy.position.set(t.x, t.y, t.z);
      dummy.rotation.set(0, t.yaw, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      inst.setColorAt(i, colorScratchRef.current.setHex(0xffdf8e));
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }, [arrowTransforms]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (coreMatRef.current) {
      coreMatRef.current.opacity = 0.82 + Math.sin(t * 3.0) * 0.14;
    }
    if (glowMatRef.current) {
      glowMatRef.current.opacity = 0.28 + Math.sin(t * 3.0) * 0.08;
    }

    // Animate traveling pulse down the directional arrows
    const inst = arrowMeshRef.current;
    if (inst && arrowTransforms.length > 0) {
      const dummy = dummyObjRef.current;
      const col = colorScratchRef.current;
      for (let i = 0; i < arrowTransforms.length; i++) {
        const tr = arrowTransforms[i];
        const wave = 0.5 + 0.5 * Math.sin(t * 4.5 - i * 0.75);
        const s = 0.9 + wave * 0.28;
        dummy.position.set(tr.x, tr.y, tr.z);
        dummy.rotation.set(0, tr.yaw, 0);
        dummy.scale.set(s, 1, s);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
        col.setRGB(
          0.92 + wave * 0.08,
          0.72 + wave * 0.22,
          0.32 + wave * 0.35
        );
        inst.setColorAt(i, col);
      }
      inst.instanceMatrix.needsUpdate = true;
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    }

    if (beaconRingRef.current) {
      const pulse = 1 + Math.sin(t * 3.2) * 0.08;
      beaconRingRef.current.scale.set(pulse, pulse, 1);
    }
    if (beaconDiamondRef.current) {
      beaconDiamondRef.current.rotation.y = t * 1.4;
      beaconDiamondRef.current.position.y =
        (destPos?.[1] ?? 0) + 2.45 + Math.sin(t * 2.4) * 0.14;
    }
  });

  if (!destination) return null;

  return (
    <group name="indoor-navigation-route-3d">
      {sampled.length >= 2 && (
        <>
          <mesh geometry={glowGeo} renderOrder={4}>
            <meshBasicMaterial
              ref={glowMatRef}
              color="#d4af64"
              transparent
              opacity={0.3}
              depthWrite={false}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              polygonOffset
              polygonOffsetFactor={-2}
            />
          </mesh>

          <mesh geometry={coreGeo} renderOrder={5}>
            <meshBasicMaterial
              ref={coreMatRef}
              color="#ffe599"
              transparent
              opacity={0.9}
              depthWrite={false}
              side={THREE.DoubleSide}
              polygonOffset
              polygonOffsetFactor={-3}
            />
          </mesh>

          {arrowTransforms.length > 0 && (
            <instancedMesh
              ref={arrowMeshRef}
              args={[arrowGeo, undefined, MAX_ARROWS]}
              renderOrder={6}
              frustumCulled={false}
            >
              <meshBasicMaterial
                color="#ffffff"
                transparent
                opacity={0.95}
                depthWrite={false}
                side={THREE.DoubleSide}
              />
            </instancedMesh>
          )}
        </>
      )}

      {/* Destination highlight ring & beacon */}
      {destPos && (
        <group>
          <mesh
            ref={beaconRingRef}
            position={[destPos[0], destPos[1] + 0.055, destPos[2]]}
            rotation={[-Math.PI / 2, 0, 0]}
            renderOrder={6}
          >
            <ringGeometry args={[destRadius * 0.72, destRadius, 48]} />
            <meshBasicMaterial
              color={arrived ? '#6ee7b7' : '#f5cb6e'}
              transparent
              opacity={0.82}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>

          <mesh
            position={[destPos[0], destPos[1] + 1.45, destPos[2]]}
            renderOrder={5}
          >
            <cylinderGeometry
              args={[destRadius * 0.35, destRadius * 0.65, 2.8, 32, 1, true]}
            />
            <meshBasicMaterial
              color={arrived ? '#6ee7b7' : '#d4af64'}
              transparent
              opacity={0.14}
              depthWrite={false}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          <mesh
            ref={beaconDiamondRef}
            position={[destPos[0], destPos[1] + 2.45, destPos[2]]}
            renderOrder={7}
          >
            <octahedronGeometry args={[0.24, 0]} />
            <meshBasicMaterial
              color={arrived ? '#6ee7b7' : '#ffe599'}
              transparent
              opacity={0.92}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

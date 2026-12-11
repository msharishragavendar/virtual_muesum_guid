import * as THREE from 'three';
import {
  COLLISION_CLASSIFICATION,
  MANUAL_COLLISION_BOXES,
  MUSEUM_CONFIG,
} from './museumConfig';

type ShellZone = 'none' | 'b1' | 'b2' | 'b3';

interface FloorTri {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  cx: number;
  cy: number;
  cz: number;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  shell: ShellZone;
}

interface WallTri {
  ax: number;
  ay: number;
  az: number;
  bx: number;
  by: number;
  bz: number;
  cx: number;
  cy: number;
  cz: number;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  shell: ShellZone;
  isDoorPortalMask: boolean;
}

const CELL_SIZE = 4.0;

function cellKey(cx: number, cz: number): number {
  // Pack signed cell indices (-512..511) into a single integer key
  return ((cx + 512) << 12) | (cz + 512);
}

function matchesAny(text: string, patterns: readonly string[]): boolean {
  for (let i = 0; i < patterns.length; i++) {
    if (text.includes(patterns[i])) return true;
  }
  return false;
}

function getObjectFullPath(obj: THREE.Object3D): string {
  const parts: string[] = [];
  let cur: THREE.Object3D | null = obj;
  while (cur) {
    if (cur.name) parts.push(cur.name);
    cur = cur.parent;
  }
  return parts.reverse().join('/');
}

function detectShellZone(path: string): ShellZone {
  if (path.includes('Building1_Main_Museum__')) return 'b1';
  if (path.includes('Building2_Art_Sculpture_Gallery__')) return 'b2';
  if (path.includes('Building3_Heritage_NaturalHistory__')) return 'b3';
  return 'none';
}

/**
 * Determines which building interior footprint (if any) the visitor is currently inside.
 * Used both to avoid getting blocked by solid exterior shell slabs and to hide
 * overlapping exterior shell geometry while indoors.
 */
export function getActiveInteriorBuilding(x: number, z: number): ShellZone {
  // Building 1 interior modules: mod_digital_experience + mod_main_gallery + mod_archaeology_bronze_gallery
  if (x >= -25.0 && x <= 34.5 && z >= -75.0 && z <= -50.25) {
    return 'b1';
  }
  // Building 2 interior module: mod_national_art_gallery
  if (x >= -58.0 && x <= -45.2 && z >= -27.0 && z <= 17.0) {
    return 'b2';
  }
  // Building 3 interior modules: mod_natural_history + mod_cultural_heritage
  if (x >= 45.7 && x <= 84.0 && z >= -27.0 && z <= 17.0) {
    return 'b3';
  }
  return 'none';
}

/**
 * Exterior entrance portal corridors where building shell door panels exist in the GLB
 * so visitors can step seamlessly from the exterior stairs into the interior gallery.
 */
function isNearBuildingEntrancePortal(x: number, z: number): boolean {
  // Building 1 south main entrance
  if (Math.abs(x) <= 2.1 && z >= -54.0 && z <= -49.5) return true;
  // Building 2 east entrance (facing central plaza)
  if (x >= -49.0 && x <= -45.0 && z >= -6.8 && z <= -3.2) return true;
  // Building 3 west entrance (facing central plaza)
  if (x >= 45.0 && x <= 49.0 && z >= -6.8 && z <= -3.2) return true;
  // Building 3 -> Cultural Heritage connector at z = -5, x = 60..72
  if (x >= 59.5 && x <= 72.0 && z >= -7.0 && z <= -3.0) return true;
  return false;
}

export class MuseumCollisionSystem {
  private floorGrid = new Map<number, FloorTri[]>();
  private wallGrid = new Map<number, WallTri[]>();
  private candidateWallSet = new Set<WallTri>();
  private candidateFloorSet = new Set<FloorTri>();

  public readonly stats = {
    floorTriangles: 0,
    wallTriangles: 0,
    meshesProcessed: 0,
  };

  constructor(root: THREE.Object3D) {
    this.buildFromScene(root);
  }

  private buildFromScene(root: THREE.Object3D): void {
    root.updateMatrixWorld(true);

    const vA = new THREE.Vector3();
    const vB = new THREE.Vector3();
    const vC = new THREE.Vector3();
    const e1 = new THREE.Vector3();
    const e2 = new THREE.Vector3();
    const normal = new THREE.Vector3();

    root.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const geometry = obj.geometry;
      if (!geometry || !geometry.attributes?.position) return;

      const fullPath = getObjectFullPath(obj);
      if (matchesAny(fullPath, COLLISION_CLASSIFICATION.ignorePatterns)) {
        return;
      }

      const shell = detectShellZone(fullPath);
      const isExplicitFloor = matchesAny(
        fullPath,
        COLLISION_CLASSIFICATION.floorPatterns
      );

      this.stats.meshesProcessed++;

      const posAttr = geometry.attributes.position;
      const indexAttr = geometry.index;
      const matrixWorld = obj.matrixWorld;
      const triCount = indexAttr ? indexAttr.count / 3 : posAttr.count / 3;

      for (let i = 0; i < triCount; i++) {
        const i0 = indexAttr ? indexAttr.getX(i * 3) : i * 3;
        const i1 = indexAttr ? indexAttr.getX(i * 3 + 1) : i * 3 + 1;
        const i2 = indexAttr ? indexAttr.getX(i * 3 + 2) : i * 3 + 2;

        vA.fromBufferAttribute(posAttr, i0).applyMatrix4(matrixWorld);
        vB.fromBufferAttribute(posAttr, i1).applyMatrix4(matrixWorld);
        vC.fromBufferAttribute(posAttr, i2).applyMatrix4(matrixWorld);

        e1.subVectors(vB, vA);
        e2.subVectors(vC, vA);
        normal.crossVectors(e1, e2);
        const area2 = normal.length();
        if (area2 < 1e-6) continue;
        normal.divideScalar(area2);

        const minX = Math.min(vA.x, vB.x, vC.x);
        const maxX = Math.max(vA.x, vB.x, vC.x);
        const minY = Math.min(vA.y, vB.y, vC.y);
        const maxY = Math.max(vA.y, vB.y, vC.y);
        const minZ = Math.min(vA.z, vB.z, vC.z);
        const maxZ = Math.max(vA.z, vB.z, vC.z);

        const absNy = Math.abs(normal.y);

        // Classify walkable horizontal surfaces (floors, paths, steps up to y = 2.0)
        if ((isExplicitFloor || absNy > 0.72) && maxY <= 2.2 && minY >= -0.6) {
          if (absNy > 0.65) {
            const tri: FloorTri = {
              ax: vA.x,
              ay: vA.y,
              az: vA.z,
              bx: vB.x,
              by: vB.y,
              bz: vB.z,
              cx: vC.x,
              cy: vC.y,
              cz: vC.z,
              minX,
              maxX,
              minZ,
              maxZ,
              shell,
            };
            this.insertFloorTri(tri);
            this.stats.floorTriangles++;
          }
          // Skip adding large flat floors as walls
          if (absNy > 0.72) continue;
        }

        // Skip floor-only named meshes or triangles entirely above head height or below ground
        if (isExplicitFloor && absNy > 0.5) continue;
        if (maxY < 0.25 || minY > 2.35) continue;

        const tri: WallTri = {
          ax: vA.x,
          ay: vA.y,
          az: vA.z,
          bx: vB.x,
          by: vB.y,
          bz: vB.z,
          cx: vC.x,
          cy: vC.y,
          cz: vC.z,
          minX,
          maxX,
          minY,
          maxY,
          minZ,
          maxZ,
          shell,
          isDoorPortalMask:
            shell !== 'none' &&
            isNearBuildingEntrancePortal(
              (minX + maxX) * 0.5,
              (minZ + maxZ) * 0.5
            ),
        };
        this.insertWallTri(tri);
        this.stats.wallTriangles++;
      }
    });
  }

  private insertFloorTri(tri: FloorTri): void {
    const cx0 = Math.floor(tri.minX / CELL_SIZE);
    const cx1 = Math.floor(tri.maxX / CELL_SIZE);
    const cz0 = Math.floor(tri.minZ / CELL_SIZE);
    const cz1 = Math.floor(tri.maxZ / CELL_SIZE);

    // Guard against huge ground planes spanning 100x100 cells: cap span check still fast,
    // inserting references into the grid takes ~10k pushes max for 420m plane (105x105 = 11k).
    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        const key = cellKey(cx, cz);
        let list = this.floorGrid.get(key);
        if (!list) {
          list = [];
          this.floorGrid.set(key, list);
        }
        list.push(tri);
      }
    }
  }

  private insertWallTri(tri: WallTri): void {
    const cx0 = Math.floor(tri.minX / CELL_SIZE);
    const cx1 = Math.floor(tri.maxX / CELL_SIZE);
    const cz0 = Math.floor(tri.minZ / CELL_SIZE);
    const cz1 = Math.floor(tri.maxZ / CELL_SIZE);

    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        const key = cellKey(cx, cz);
        let list = this.wallGrid.get(key);
        if (!list) {
          list = [];
          this.wallGrid.set(key, list);
        }
        list.push(tri);
      }
    }
  }

  /**
   * Computes the highest walkable floor Y at (x, z) below (currentFloorY + maxStepHeight).
   */
  public getGroundHeight(
    x: number,
    z: number,
    currentFloorY: number,
    maxStepHeight: number
  ): number {
    const activeShell = getActiveInteriorBuilding(x, z);
    const key = cellKey(Math.floor(x / CELL_SIZE), Math.floor(z / CELL_SIZE));
    const list = this.floorGrid.get(key);
    if (!list) return MUSEUM_CONFIG.worldBounds.fallbackFloorY;

    // Allow smooth transition back up onto the 1.0m exterior porch when exiting a building portal
    const effectiveMaxStep = isNearBuildingEntrancePortal(x, z)
      ? Math.max(maxStepHeight, 1.2)
      : maxStepHeight;
    const maxAllowedY = currentFloorY + effectiveMaxStep;
    let bestY = -Infinity;

    for (let i = 0; i < list.length; i++) {
      const tri = list[i];
      if (activeShell !== 'none' && tri.shell === activeShell) continue;
      if (x < tri.minX || x > tri.maxX || z < tri.minZ || z > tri.maxZ) continue;

      const hitY = sampleTriangleYAtXZ(tri, x, z);
      if (hitY === null) continue;
      if (hitY <= maxAllowedY && hitY > bestY) {
        bestY = hitY;
      }
    }

    if (bestY === -Infinity) {
      return MUSEUM_CONFIG.worldBounds.fallbackFloorY;
    }
    return bestY;
  }

  /**
   * Resolves horizontal player circle collision against walls, pillars, pedestals,
   * and display cases in XZ, returning the collision-free (x, z) position.
   * Uses pre-allocated scratch collections for zero per-frame GC pressure.
   */
  public resolveHorizontalMovement(
    targetX: number,
    targetZ: number,
    feetY: number,
    radius: number,
    outPos: { x: number; z: number }
  ): void {
    const bounds = MUSEUM_CONFIG.worldBounds;
    let px = Math.max(bounds.minX + radius, Math.min(bounds.maxX - radius, targetX));
    let pz = Math.max(bounds.minZ + radius, Math.min(bounds.maxZ - radius, targetZ));

    const activeShell = getActiveInteriorBuilding(px, pz);
    const nearPortal = isNearBuildingEntrancePortal(px, pz);

    this.candidateWallSet.clear();
    const cx0 = Math.floor((px - radius - 0.1) / CELL_SIZE);
    const cx1 = Math.floor((px + radius + 0.1) / CELL_SIZE);
    const cz0 = Math.floor((pz - radius - 0.1) / CELL_SIZE);
    const cz1 = Math.floor((pz + radius + 0.1) / CELL_SIZE);

    for (let cx = cx0; cx <= cx1; cx++) {
      for (let cz = cz0; cz <= cz1; cz++) {
        const list = this.wallGrid.get(cellKey(cx, cz));
        if (!list) continue;
        for (let i = 0; i < list.length; i++) {
          this.candidateWallSet.add(list[i]);
        }
      }
    }

    const bodyMinY = feetY + 0.36;
    const bodyMaxY = feetY + MUSEUM_CONFIG.visitor.bodyHeight;
    const sliceHeights = [
      feetY + 0.42,
      feetY + 0.85,
      feetY + 1.25,
      feetY + 1.62,
    ];

    // 3 iterative push-out passes for clean sliding along walls and corners
    for (let iter = 0; iter < 3; iter++) {
      // 1. Triangle mesh collisions
      for (const tri of this.candidateWallSet) {
        if (activeShell !== 'none' && tri.shell === activeShell) continue;
        if (nearPortal && tri.isDoorPortalMask) continue;
        if (tri.maxY < bodyMinY || tri.minY > bodyMaxY) continue;
        if (
          px + radius < tri.minX ||
          px - radius > tri.maxX ||
          pz + radius < tri.minZ ||
          pz - radius > tri.maxZ
        ) {
          continue;
        }

        // Test horizontal slices of the triangle against the player circle
        for (let s = 0; s < sliceHeights.length; s++) {
          const h = sliceHeights[s];
          if (h < tri.minY || h > tri.maxY) continue;

          const seg = sliceTriangleAtY(tri, h);
          if (!seg) continue;

          const push = pushCircleOutOfSegment(
            px,
            pz,
            radius,
            seg.x0,
            seg.z0,
            seg.x1,
            seg.z1
          );
          if (push) {
            px = push.x;
            pz = push.z;
          }
        }
      }

      // 2. Manual AABB overrides (e.g., courtyard fountain)
      for (let i = 0; i < MANUAL_COLLISION_BOXES.length; i++) {
        const box = MANUAL_COLLISION_BOXES[i];
        if (box.max[1] < bodyMinY || box.min[1] > bodyMaxY) continue;
        const closestX = Math.max(box.min[0], Math.min(px, box.max[0]));
        const closestZ = Math.max(box.min[2], Math.min(pz, box.max[2]));
        const dx = px - closestX;
        const dz = pz - closestZ;
        const distSq = dx * dx + dz * dz;
        if (distSq < radius * radius) {
          if (distSq > 1e-8) {
            const dist = Math.sqrt(distSq);
            const overlap = radius - dist;
            px += (dx / dist) * overlap;
            pz += (dz / dist) * overlap;
          } else {
            // Inside box center fallback: push toward nearest edge
            const dLeft = Math.abs(px - box.min[0]);
            const dRight = Math.abs(box.max[0] - px);
            const dTop = Math.abs(pz - box.min[2]);
            const dBot = Math.abs(box.max[2] - pz);
            const m = Math.min(dLeft, dRight, dTop, dBot);
            if (m === dLeft) px = box.min[0] - radius;
            else if (m === dRight) px = box.max[0] + radius;
            else if (m === dTop) pz = box.min[2] - radius;
            else pz = box.max[2] + radius;
          }
        }
      }
    }

    this.candidateFloorSet.clear();
    outPos.x = Math.max(bounds.minX + radius, Math.min(bounds.maxX - radius, px));
    outPos.z = Math.max(bounds.minZ + radius, Math.min(bounds.maxZ - radius, pz));
  }
}

function sampleTriangleYAtXZ(tri: FloorTri, x: number, z: number): number | null {
  const v0x = tri.cx - tri.ax;
  const v0z = tri.cz - tri.az;
  const v1x = tri.bx - tri.ax;
  const v1z = tri.bz - tri.az;
  const v2x = x - tri.ax;
  const v2z = z - tri.az;

  const dot00 = v0x * v0x + v0z * v0z;
  const dot01 = v0x * v1x + v0z * v1z;
  const dot02 = v0x * v2x + v0z * v2z;
  const dot11 = v1x * v1x + v1z * v1z;
  const dot12 = v1x * v2x + v1z * v2z;

  const denom = dot00 * dot11 - dot01 * dot01;
  if (Math.abs(denom) < 1e-8) return null;

  const invDenom = 1 / denom;
  const u = (dot11 * dot02 - dot01 * dot12) * invDenom;
  const v = (dot00 * dot12 - dot01 * dot02) * invDenom;

  if (u >= -0.001 && v >= -0.001 && u + v <= 1.002) {
    return tri.ay + u * (tri.cy - tri.ay) + v * (tri.by - tri.ay);
  }
  return null;
}

const sliceResult = { x0: 0, z0: 0, x1: 0, z1: 0 };

function sliceTriangleAtY(
  tri: WallTri,
  y: number
): { x0: number; z0: number; x1: number; z1: number } | null {
  let count = 0;
  let p0x = 0;
  let p0z = 0;
  let p1x = 0;
  let p1z = 0;
  let bestDistSq = -1;

  const pushPt = (x: number, z: number) => {
    if (count === 0) {
      p0x = x;
      p0z = z;
      count = 1;
    } else {
      const dx = x - p0x;
      const dz = z - p0z;
      const d = dx * dx + dz * dz;
      if (d > bestDistSq) {
        bestDistSq = d;
        p1x = x;
        p1z = z;
      }
      count++;
    }
  };

  const checkEdge = (
    x1: number,
    y1: number,
    z1: number,
    x2: number,
    y2: number,
    z2: number
  ) => {
    const dy1 = y1 - y;
    const dy2 = y2 - y;
    if ((dy1 <= 0 && dy2 >= 0) || (dy1 >= 0 && dy2 <= 0)) {
      const denom = y2 - y1;
      if (Math.abs(denom) < 1e-6) {
        if (Math.abs(dy1) < 1e-6) {
          pushPt(x1, z1);
        }
      } else {
        const t = (y - y1) / denom;
        pushPt(x1 + t * (x2 - x1), z1 + t * (z2 - z1));
      }
    }
  };

  checkEdge(tri.ax, tri.ay, tri.az, tri.bx, tri.by, tri.bz);
  checkEdge(tri.bx, tri.by, tri.bz, tri.cx, tri.cy, tri.cz);
  checkEdge(tri.cx, tri.cy, tri.cz, tri.ax, tri.ay, tri.az);

  if (count < 2) return null;
  sliceResult.x0 = p0x;
  sliceResult.z0 = p0z;
  sliceResult.x1 = p1x;
  sliceResult.z1 = p1z;
  return sliceResult;
}

const pushResult = { x: 0, z: 0 };

function pushCircleOutOfSegment(
  px: number,
  pz: number,
  radius: number,
  x0: number,
  z0: number,
  x1: number,
  z1: number
): { x: number; z: number } | null {
  const sx = x1 - x0;
  const sz = z1 - z0;
  const lenSq = sx * sx + sz * sz;

  let closestX = x0;
  let closestZ = z0;
  if (lenSq > 1e-8) {
    const t = Math.max(0, Math.min(1, ((px - x0) * sx + (pz - z0) * sz) / lenSq));
    closestX = x0 + t * sx;
    closestZ = z0 + t * sz;
  }

  const dx = px - closestX;
  const dz = pz - closestZ;
  const distSq = dx * dx + dz * dz;

  if (distSq >= radius * radius) return null;

  if (distSq > 1e-10) {
    const dist = Math.sqrt(distSq);
    const overlap = radius - dist;
    pushResult.x = px + (dx / dist) * overlap;
    pushResult.z = pz + (dz / dist) * overlap;
    return pushResult;
  }

  return null;
}

import * as THREE from 'three';

export interface ClusterRegion {
  meshNames: string[];
  min: [number, number, number];
  max: [number, number, number];
}

interface RegisteredRegion {
  artifactId: string;
  min: [number, number, number];
  max: [number, number, number];
}

function isPointInsideRegion(
  x: number,
  y: number,
  z: number,
  region: RegisteredRegion
): boolean {
  return (
    x >= region.min[0] &&
    x <= region.max[0] &&
    y >= region.min[1] &&
    y <= region.max[1] &&
    z >= region.min[2] &&
    z <= region.max[2]
  );
}

function buildFilteredGeometry(
  originalGeom: THREE.BufferGeometry,
  mesh: THREE.Mesh,
  regions: RegisteredRegion[]
): THREE.BufferGeometry {
  mesh.updateWorldMatrix(true, false);
  const worldMatrix = mesh.matrixWorld;

  const posAttr = originalGeom.getAttribute('position');
  if (!posAttr || regions.length === 0) {
    return originalGeom;
  }

  const vA = new THREE.Vector3();
  const vB = new THREE.Vector3();
  const vC = new THREE.Vector3();

  const indexAttr = originalGeom.getIndex();

  if (indexAttr) {
    const triCount = Math.floor(indexAttr.count / 3);
    const keptIndices: number[] = [];
    keptIndices.length = 0;

    // Preserve multi-material group offsets if present
    const origGroups = originalGeom.groups;
    const nextGroups: Array<{ start: number; count: number; materialIndex?: number }> = [];

    if (origGroups.length > 0) {
      for (const grp of origGroups) {
        const groupStart = keptIndices.length;
        const triStart = Math.floor(grp.start / 3);
        const triEnd = Math.floor((grp.start + grp.count) / 3);
        for (let t = triStart; t < triEnd; t++) {
          const i0 = indexAttr.getX(t * 3);
          const i1 = indexAttr.getX(t * 3 + 1);
          const i2 = indexAttr.getX(t * 3 + 2);
          vA.fromBufferAttribute(posAttr, i0).applyMatrix4(worldMatrix);
          vB.fromBufferAttribute(posAttr, i1).applyMatrix4(worldMatrix);
          vC.fromBufferAttribute(posAttr, i2).applyMatrix4(worldMatrix);
          const cx = (vA.x + vB.x + vC.x) / 3;
          const cy = (vA.y + vB.y + vC.y) / 3;
          const cz = (vA.z + vB.z + vC.z) / 3;
          if (!regions.some((r) => isPointInsideRegion(cx, cy, cz, r))) {
            keptIndices.push(i0, i1, i2);
          }
        }
        const groupCount = keptIndices.length - groupStart;
        if (groupCount > 0) {
          nextGroups.push({
            start: groupStart,
            count: groupCount,
            materialIndex: grp.materialIndex,
          });
        }
      }
    } else {
      for (let t = 0; t < triCount; t++) {
        const i0 = indexAttr.getX(t * 3);
        const i1 = indexAttr.getX(t * 3 + 1);
        const i2 = indexAttr.getX(t * 3 + 2);
        vA.fromBufferAttribute(posAttr, i0).applyMatrix4(worldMatrix);
        vB.fromBufferAttribute(posAttr, i1).applyMatrix4(worldMatrix);
        vC.fromBufferAttribute(posAttr, i2).applyMatrix4(worldMatrix);
        const cx = (vA.x + vB.x + vC.x) / 3;
        const cy = (vA.y + vB.y + vC.y) / 3;
        const cz = (vA.z + vB.z + vC.z) / 3;
        if (!regions.some((r) => isPointInsideRegion(cx, cy, cz, r))) {
          keptIndices.push(i0, i1, i2);
        }
      }
    }

    const filtered = new THREE.BufferGeometry();
    for (const [name, attr] of Object.entries(originalGeom.attributes)) {
      filtered.setAttribute(name, attr);
    }
    filtered.morphAttributes = originalGeom.morphAttributes;
    filtered.morphTargetsRelative = originalGeom.morphTargetsRelative;

    const indexArray =
      posAttr.count > 65535
        ? new Uint32Array(keptIndices)
        : new Uint16Array(keptIndices);
    filtered.setIndex(new THREE.BufferAttribute(indexArray, 1));
    for (const grp of nextGroups) {
      filtered.addGroup(grp.start, grp.count, grp.materialIndex);
    }
    filtered.computeBoundingBox();
    filtered.computeBoundingSphere();
    return filtered;
  }

  // Non-indexed fallback
  const triCount = Math.floor(posAttr.count / 3);
  const keepTriIndices: number[] = [];
  for (let t = 0; t < triCount; t++) {
    const i0 = t * 3;
    const i1 = t * 3 + 1;
    const i2 = t * 3 + 2;
    vA.fromBufferAttribute(posAttr, i0).applyMatrix4(worldMatrix);
    vB.fromBufferAttribute(posAttr, i1).applyMatrix4(worldMatrix);
    vC.fromBufferAttribute(posAttr, i2).applyMatrix4(worldMatrix);
    const cx = (vA.x + vB.x + vC.x) / 3;
    const cy = (vA.y + vB.y + vC.y) / 3;
    const cz = (vA.z + vB.z + vC.z) / 3;
    if (!regions.some((r) => isPointInsideRegion(cx, cy, cz, r))) {
      keepTriIndices.push(t);
    }
  }

  const filtered = new THREE.BufferGeometry();
  const keptVertCount = keepTriIndices.length * 3;
  for (const [name, attr] of Object.entries(originalGeom.attributes)) {
    const itemSize = attr.itemSize;
    const Ctor = attr.array.constructor as new (len: number) => THREE.TypedArray;
    const nextArr = new Ctor(keptVertCount * itemSize);
    const srcArr = attr.array;
    for (let k = 0; k < keepTriIndices.length; k++) {
      const srcBase = keepTriIndices[k] * 3 * itemSize;
      const dstBase = k * 3 * itemSize;
      for (let j = 0; j < 3 * itemSize; j++) {
        nextArr[dstBase + j] = srcArr[srcBase + j];
      }
    }
    filtered.setAttribute(name, new THREE.BufferAttribute(nextArr, itemSize, attr.normalized));
  }
  filtered.computeBoundingBox();
  filtered.computeBoundingSphere();
  return filtered;
}

/**
 * Coordinates safe, non-destructive replacement of placeholder exhibit clusters
 * inside merged museum meshes (`bronze`, `stone`, `terracotta`, `blackware`)
 * only AFTER the replacement runtime GLB resolves, and restores the exact
 * original geometry on failure or component unmount.
 */
export class GalleryClusterController {
  private originalGeometries = new Map<THREE.Mesh, THREE.BufferGeometry>();
  private clonedGeometries = new Map<THREE.Mesh, THREE.BufferGeometry>();
  private activeRegions = new Map<THREE.Mesh, Map<string, RegisteredRegion>>();
  private galleryRoot: THREE.Object3D | null;

  constructor(rootScene: THREE.Object3D) {
    this.galleryRoot = rootScene.getObjectByName('mod_archaeology_bronze_gallery') ?? null;
  }

  private findTargetMeshes(meshNames: string[]): THREE.Mesh[] {
    if (!this.galleryRoot) return [];
    const wanted = new Set(meshNames);
    const matches: THREE.Mesh[] = [];
    this.galleryRoot.traverse((obj) => {
      if (obj instanceof THREE.Mesh && wanted.has(obj.name)) {
        matches.push(obj);
      }
    });
    return matches;
  }

  private syncMeshGeometry(mesh: THREE.Mesh): void {
    const origGeom = this.originalGeometries.get(mesh);
    if (!origGeom) return;

    const prevCloned = this.clonedGeometries.get(mesh);
    if (prevCloned && prevCloned !== origGeom) {
      prevCloned.dispose();
      this.clonedGeometries.delete(mesh);
    }

    const regionMap = this.activeRegions.get(mesh);
    if (!regionMap || regionMap.size === 0) {
      mesh.geometry = origGeom;
      return;
    }

    const filtered = buildFilteredGeometry(origGeom, mesh, Array.from(regionMap.values()));
    mesh.geometry = filtered;
    if (filtered !== origGeom) {
      this.clonedGeometries.set(mesh, filtered);
    }
  }

  hideCluster(artifactId: string, region: ClusterRegion): void {
    const meshes = this.findTargetMeshes(region.meshNames);
    for (const mesh of meshes) {
      if (!this.originalGeometries.has(mesh)) {
        this.originalGeometries.set(mesh, mesh.geometry);
      }
      let map = this.activeRegions.get(mesh);
      if (!map) {
        map = new Map();
        this.activeRegions.set(mesh, map);
      }
      map.set(artifactId, {
        artifactId,
        min: region.min,
        max: region.max,
      });
      this.syncMeshGeometry(mesh);
    }
  }

  restoreArtifact(artifactId: string): void {
    for (const [mesh, regionMap] of this.activeRegions.entries()) {
      if (regionMap.delete(artifactId)) {
        this.syncMeshGeometry(mesh);
      }
    }
  }

  disposeAll(): void {
    for (const [mesh, origGeom] of this.originalGeometries.entries()) {
      mesh.geometry = origGeom;
    }
    for (const cloned of this.clonedGeometries.values()) {
      cloned.dispose();
    }
    this.clonedGeometries.clear();
    this.activeRegions.clear();
  }
}

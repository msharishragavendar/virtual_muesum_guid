import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { PointerLockControls } from '@react-three/drei';
import type { PointerLockControls as PointerLockControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { usePlayerMovement } from '../hooks/usePlayerMovement';
import { MuseumCollisionSystem } from '../utils/collisionSystem';
import { MUSEUM_CONFIG, SpawnPoint } from '../utils/museumConfig';
import type { VisitorPose } from './MuseumMap2D';

export type LookMode = 'pointer-lock' | 'free-cursor';

interface PlayerControlsProps {
  active: boolean;
  movementPaused?: boolean;
  lookMode: LookMode;
  isLocked: boolean;
  collisionSystem: MuseumCollisionSystem | null;
  spawnRequest: { point: SpawnPoint; nonce: number } | null;
  lockRequestNonce: number;
  onLockChange: (locked: boolean) => void;
  onPointerLockError: (message: string) => void;
  onZoneChange?: (zoneLabel: string) => void;
  onPoseUpdate?: (pose: VisitorPose) => void;
}

export function PlayerControls({
  active,
  movementPaused = false,
  lookMode,
  isLocked,
  collisionSystem,
  spawnRequest,
  lockRequestNonce,
  onLockChange,
  onPointerLockError,
  onZoneChange,
  onPoseUpdate,
}: PlayerControlsProps) {
  const controlsRef = useRef<PointerLockControlsImpl | null>(null);
  const { camera, gl } = useThree();
  const { keysRef, config } = usePlayerMovement(active && !movementPaused);

  // Persistent mutable state for zero per-frame allocations
  const feetYRef = useRef<number>(MUSEUM_CONFIG.initialSpawn.position[1]);
  const velocityRef = useRef(new THREE.Vector2(0, 0));
  const forwardRef = useRef(new THREE.Vector3());
  const rightRef = useRef(new THREE.Vector3());
  const moveDirRef = useRef(new THREE.Vector3());
  const upAxisRef = useRef(new THREE.Vector3(0, 1, 0));
  const resolvedPosRef = useRef({ x: 0, z: 0 });
  const initializedRef = useRef(false);
  const zoneCheckAccRef = useRef(0);
  const poseUpdateAccRef = useRef(0);
  const lastPoseRef = useRef({ x: 0, z: 0, hx: 0, hz: -1 });
  const lastZoneRef = useRef('');

  // Initialize camera at the actual Main Visitor Gate entrance facing into the museum
  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    const spawn = MUSEUM_CONFIG.initialSpawn;
    camera.rotation.order = 'YXZ';
    feetYRef.current = spawn.position[1];
    camera.position.set(
      spawn.position[0],
      spawn.position[1] + config.eyeHeight,
      spawn.position[2]
    );
    camera.lookAt(spawn.lookAt[0], spawn.lookAt[1], spawn.lookAt[2]);
    camera.rotation.z = 0;
  }, [camera, config.eyeHeight]);

  // Handle explicit waypoint / spawn repositioning
  useEffect(() => {
    if (!spawnRequest) return;
    const { point } = spawnRequest;
    feetYRef.current = point.position[1];
    if (collisionSystem) {
      feetYRef.current = collisionSystem.getGroundHeight(
        point.position[0],
        point.position[2],
        point.position[1],
        config.maxStepHeight
      );
    }
    velocityRef.current.set(0, 0);
    camera.rotation.order = 'YXZ';
    camera.position.set(
      point.position[0],
      feetYRef.current + config.eyeHeight,
      point.position[2]
    );
    camera.lookAt(point.lookAt[0], point.lookAt[1], point.lookAt[2]);
    camera.rotation.z = 0;

    if (onPoseUpdate) {
      const hx = point.lookAt[0] - point.position[0];
      const hz = point.lookAt[2] - point.position[2];
      const len = Math.hypot(hx, hz) || 1;
      onPoseUpdate({
        x: point.position[0],
        y: feetYRef.current,
        z: point.position[2],
        headingX: hx / len,
        headingZ: hz / len,
      });
    }
  }, [spawnRequest, collisionSystem, camera, config.eyeHeight, config.maxStepHeight, onPoseUpdate]);

  // Request or release pointer lock based on lookMode / user interaction
  useEffect(() => {
    if (!active || movementPaused || lookMode !== 'pointer-lock') {
      if (document.pointerLockElement === gl.domElement) {
        document.exitPointerLock();
      }
      return;
    }
    if (lockRequestNonce === 0) return;
    const ctrl = controlsRef.current;
    if (!ctrl) return;

    try {
      const result = ctrl.lock() as unknown;
      if (result && typeof (result as Promise<void>).catch === 'function') {
        (result as Promise<void>).catch(() => {
          onPointerLockError(
            'Pointer lock was blocked by the browser. Switched to Free Cursor mode — drag the mouse to look around.'
          );
        });
      }
    } catch {
      onPointerLockError(
        'Pointer lock is unavailable in this context. Switched to Free Cursor mode — drag the mouse to look around.'
      );
    }
  }, [active, movementPaused, lookMode, lockRequestNonce, gl.domElement, onPointerLockError]);

  // Listen to native pointerlockerror & support smooth drag-look in free-cursor mode
  useEffect(() => {
    const dom = gl.domElement;

    const handlePointerLockError = () => {
      onLockChange(false);
      onPointerLockError(
        'Mouse pointer lock could not be acquired. Using Free Cursor mode — hold mouse button & drag to look.'
      );
    };

    let isDragging = false;
    let pointerMoved = false;
    let lastX = 0;
    let lastY = 0;
    const euler = new THREE.Euler(0, 0, 0, 'YXZ');

    const onPointerDown = (e: PointerEvent) => {
      if (!active || movementPaused || document.pointerLockElement === dom) return;
      if (e.button === 0 || e.button === 2) {
        isDragging = true;
        pointerMoved = false;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging || movementPaused || document.pointerLockElement === dom) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
        pointerMoved = true;
      }
      lastX = e.clientX;
      lastY = e.clientY;

      euler.setFromQuaternion(camera.quaternion, 'YXZ');
      euler.y -= dx * 0.0028;
      euler.x = Math.max(
        -Math.PI * 0.46,
        Math.min(Math.PI * 0.46, euler.x - dy * 0.0028)
      );
      euler.z = 0;
      camera.quaternion.setFromEuler(euler);
    };

    const onPointerUp = () => {
      // Only lock pointer on simple click when user explicitly chose pointer-lock mode
      if (
        lookMode === 'pointer-lock' &&
        isDragging &&
        !pointerMoved &&
        active &&
        !movementPaused &&
        document.pointerLockElement !== dom
      ) {
        try {
          const res = controlsRef.current?.lock() as unknown;
          if (res && typeof (res as Promise<void>).catch === 'function') {
            (res as Promise<void>).catch(() => {
              onPointerLockError(
                'Pointer lock was blocked by the browser. Hold & drag mouse to look around.'
              );
            });
          }
        } catch {
          onPointerLockError(
            'Pointer lock is unavailable. Hold & drag mouse to look around.'
          );
        }
      }
      isDragging = false;
    };

    const onContextMenu = (e: MouseEvent) => {
      if (active && lookMode === 'free-cursor') {
        e.preventDefault();
      }
    };

    document.addEventListener('pointerlockerror', handlePointerLockError);
    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      document.removeEventListener('pointerlockerror', handlePointerLockError);
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [active, movementPaused, lookMode, camera, gl.domElement, onLockChange, onPointerLockError]);

  useFrame((_, rawDelta) => {
    if (!active || movementPaused) return;

    // Clamp delta to prevent large jumps on tab switch or frame hiccups
    const dt = Math.min(rawDelta, 0.05);

    // Ensure zero unwanted camera roll/tilt
    if (camera.rotation.z !== 0) {
      camera.rotation.z = 0;
    }

    const keys = keysRef.current;

    // Optional keyboard Q/E yaw rotation (especially handy in Free Cursor mode)
    const turnInput = (keys.turnLeft ? 1 : 0) - (keys.turnRight ? 1 : 0);
    if (turnInput !== 0) {
      camera.rotation.order = 'YXZ';
      camera.rotation.y += turnInput * 1.85 * dt;
      camera.rotation.z = 0;
    }

    const inputForward = (keys.forward ? 1 : 0) - (keys.backward ? 1 : 0);
    const inputStrafe = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);

    // Compute horizontal basis vectors from current camera heading
    camera.getWorldDirection(forwardRef.current);
    forwardRef.current.y = 0;
    if (forwardRef.current.lengthSq() > 1e-6) {
      forwardRef.current.normalize();
    } else {
      forwardRef.current.set(0, 0, -1);
    }
    rightRef.current
      .crossVectors(forwardRef.current, upAxisRef.current)
      .normalize();

    moveDirRef.current.set(0, 0, 0);
    if (inputForward !== 0) {
      moveDirRef.current.addScaledVector(forwardRef.current, inputForward);
    }
    if (inputStrafe !== 0) {
      moveDirRef.current.addScaledVector(rightRef.current, inputStrafe);
    }

    // Normalize diagonal movement so W+D has exact same speed as W
    if (moveDirRef.current.lengthSq() > 1e-6) {
      moveDirRef.current.normalize();
    }

    const targetSpeed = keys.sprint ? config.sprintSpeed : config.walkSpeed;
    const targetVx = moveDirRef.current.x * targetSpeed;
    const targetVz = moveDirRef.current.z * targetSpeed;

    const alpha = 1 - Math.exp(-config.movementSmoothing * dt);
    velocityRef.current.x += (targetVx - velocityRef.current.x) * alpha;
    velocityRef.current.y += (targetVz - velocityRef.current.y) * alpha;

    if (Math.abs(velocityRef.current.x) < 0.002) velocityRef.current.x = 0;
    if (Math.abs(velocityRef.current.y) < 0.002) velocityRef.current.y = 0;

    const stepDx = velocityRef.current.x * dt;
    const stepDz = velocityRef.current.y * dt;

    if (stepDx !== 0 || stepDz !== 0) {
      if (collisionSystem) {
        // Sub-step horizontal movement to prevent tunneling through thin walls
        const dist = Math.hypot(stepDx, stepDz);
        const subSteps = Math.max(
          1,
          Math.ceil(dist / (config.collisionRadius * 0.45))
        );
        const subDx = stepDx / subSteps;
        const subDz = stepDz / subSteps;

        let curX = camera.position.x;
        let curZ = camera.position.z;

        for (let s = 0; s < subSteps; s++) {
          collisionSystem.resolveHorizontalMovement(
            curX + subDx,
            curZ + subDz,
            feetYRef.current,
            config.collisionRadius,
            resolvedPosRef.current
          );
          curX = resolvedPosRef.current.x;
          curZ = resolvedPosRef.current.z;
        }

        camera.position.x = curX;
        camera.position.z = curZ;
      } else {
        camera.position.x += stepDx;
        camera.position.z += stepDz;
      }
    }

    // Update walkable floor elevation & keep visitor at realistic eye height
    if (collisionSystem) {
      const groundY = collisionSystem.getGroundHeight(
        camera.position.x,
        camera.position.z,
        feetYRef.current,
        config.maxStepHeight
      );
      const floorAlpha = 1 - Math.exp(-config.floorSmoothing * dt);
      feetYRef.current += (groundY - feetYRef.current) * floorAlpha;
      if (Math.abs(groundY - feetYRef.current) < 0.001) {
        feetYRef.current = groundY;
      }
    }

    const targetCamY = feetYRef.current + config.eyeHeight;
    if (camera.position.y !== targetCamY) {
      camera.position.y = targetCamY;
    }

    // Throttled current-zone indicator update for HUD (only triggers callback on change)
    if (onZoneChange) {
      zoneCheckAccRef.current += dt;
      if (zoneCheckAccRef.current >= 0.25) {
        zoneCheckAccRef.current = 0;
        const label = detectMuseumZoneLabel(
          camera.position.x,
          camera.position.z
        );
        if (label !== lastZoneRef.current) {
          lastZoneRef.current = label;
          onZoneChange(label);
        }
      }
    }

    // Throttled live visitor pose update (~12 Hz) for 2D map & turn-by-turn guidance
    if (onPoseUpdate) {
      poseUpdateAccRef.current += dt;
      if (poseUpdateAccRef.current >= 0.08) {
        poseUpdateAccRef.current = 0;
        const lp = lastPoseRef.current;
        const dx = camera.position.x - lp.x;
        const dz = camera.position.z - lp.z;
        const dhx = forwardRef.current.x - lp.hx;
        const dhz = forwardRef.current.z - lp.hz;
        if (
          dx * dx + dz * dz > 0.0025 ||
          dhx * dhx + dhz * dhz > 0.001
        ) {
          lp.x = camera.position.x;
          lp.z = camera.position.z;
          lp.hx = forwardRef.current.x;
          lp.hz = forwardRef.current.z;
          onPoseUpdate({
            x: camera.position.x,
            y: feetYRef.current,
            z: camera.position.z,
            headingX: forwardRef.current.x,
            headingZ: forwardRef.current.z,
          });
        }
      }
    }
  });

  // Expose lock state check in case UI wants it
  void isLocked;

  return (
    <PointerLockControls
      ref={controlsRef}
      makeDefault={false}
      selector="#museum-canvas-lock-disabled"
      onLock={() => onLockChange(true)}
      onUnlock={() => onLockChange(false)}
    />
  );
}

function detectMuseumZoneLabel(x: number, z: number): string {
  if (x >= -24.6 && x <= -7.6 && z >= -74.7 && z <= -49.7) {
    return 'Digital Experience Wing';
  }
  if (x >= -7.6 && x <= 7.6 && z >= -74.8 && z <= -49.6) {
    return 'Main Gallery Hall';
  }
  if (x >= 7.6 && x <= 34.4 && z >= -74.6 && z <= -49.8) {
    return 'Archaeology & Bronze Gallery';
  }
  if (x >= -57.8 && x <= -45.0 && z >= -26.8 && z <= 16.8) {
    return 'National Art Gallery';
  }
  if (x >= 45.2 && x <= 60.8 && z >= -17.8 && z <= 7.8) {
    return 'Natural History Gallery';
  }
  if (x >= 71.0 && x <= 83.8 && z >= -26.8 && z <= 16.8) {
    return 'Cultural Heritage Gallery';
  }
  if (x >= -51.4 && x <= -4.6 && z >= 32.2 && z <= 63.8) {
    return 'Visitor Facilities';
  }
  if (z >= 78.0) {
    return 'Main Visitor Gate';
  }
  if (z >= 66.0 && z < 78.0) {
    return 'Ticket Plaza';
  }
  return 'Museum Grounds & Gardens';
}

/**
 * Frame-by-frame animation blending system for all 8 CompanionAnimationStates.
 * Uses THREE.MathUtils.damp for smooth state transitions with zero per-frame allocations.
 */
import * as THREE from 'three';
import type { CompanionAnimationState } from './companionState';

export interface CompanionRigRefs {
  root: THREE.Group | null;
  torso: THREE.Group | null;
  head: THREE.Group | null;
  jaw: THREE.Group | null;
  eyelidLeft: THREE.Mesh | null;
  eyelidRight: THREE.Mesh | null;
  browLeft: THREE.Mesh | null;
  browRight: THREE.Mesh | null;
  armLeft: THREE.Group | null;
  forearmLeft: THREE.Group | null;
  armRight: THREE.Group | null;
  forearmRight: THREE.Group | null;
  legLeft: THREE.Group | null;
  legRight: THREE.Group | null;
}

export interface CompanionTargetPose {
  rootY: number;
  rootRotY: number;
  torsoPitch: number;
  torsoScaleY: number;
  headPitch: number;
  headYaw: number;
  headRoll: number;
  armLX: number;
  armLZ: number;
  forearmLX: number;
  armRX: number;
  armRZ: number;
  forearmRX: number;
  legLX: number;
  legRX: number;
  browOffsetY: number;
  browTilt: number;
  mouthScaleY: number;
}

const TARGET_POSE: CompanionTargetPose = {
  rootY: 0,
  rootRotY: 0,
  torsoPitch: 0,
  torsoScaleY: 1,
  headPitch: 0,
  headYaw: 0,
  headRoll: 0,
  armLX: 0.08,
  armLZ: 0.14,
  forearmLX: -0.25,
  armRX: 0.08,
  armRZ: -0.14,
  forearmRX: -0.25,
  legLX: 0,
  legRX: 0,
  browOffsetY: 0,
  browTilt: 0,
  mouthScaleY: 0.25,
};

/**
 * Updates target joint angles in place (no object allocation inside R3F useFrame)
 * and damps rig transforms smoothly between states.
 */
export function stepCompanionAnimations(
  rig: CompanionRigRefs,
  state: CompanionAnimationState,
  elapsed: number,
  delta: number,
  mouthLevel: number,
  routeBearingRad: number,
): void {
  const dt = Math.min(delta, 0.05);
  const p = TARGET_POSE;

  // Shared organic breathing & blinking rhythm
  const breath = Math.sin(elapsed * 2.1);
  p.rootY = 0;
  p.rootRotY = 0;
  p.torsoPitch = 0;
  p.torsoScaleY = 1 + breath * 0.012;
  p.headPitch = breath * 0.025;
  p.headYaw = Math.sin(elapsed * 0.7) * 0.06;
  p.headRoll = 0;
  p.armLX = 0.06 + breath * 0.03;
  p.armLZ = 0.14;
  p.forearmLX = -0.24;
  p.armRX = 0.06 - breath * 0.03;
  p.armRZ = -0.14;
  p.forearmRX = -0.24;
  p.legLX = 0;
  p.legRX = 0;
  p.browOffsetY = 0;
  p.browTilt = 0;
  p.mouthScaleY = 0.22;

  switch (state) {
    case 'welcome': {
      p.rootY = Math.abs(Math.sin(elapsed * 5.2)) * 0.03;
      p.headPitch = -0.06 + Math.sin(elapsed * 4.5) * 0.04;
      p.headRoll = 0.08;
      p.armRX = -0.35;
      p.armRZ = -1.25 - Math.sin(elapsed * 8.0) * 0.35;
      p.forearmRX = -0.55 - Math.cos(elapsed * 8.0) * 0.25;
      p.armLX = 0.12;
      p.armLZ = 0.2;
      p.browOffsetY = 0.015;
      p.mouthScaleY = Math.max(0.42, mouthLevel);
      break;
    }
    case 'farewell': {
      p.headPitch = -0.04;
      p.headRoll = -0.08;
      p.armRX = -0.28;
      p.armRZ = -1.18 - Math.sin(elapsed * 7.2) * 0.32;
      p.forearmRX = -0.45 - Math.cos(elapsed * 7.2) * 0.22;
      p.browOffsetY = 0.01;
      p.mouthScaleY = 0.4;
      break;
    }
    case 'listening': {
      p.torsoPitch = 0.07;
      p.headPitch = 0.06;
      p.headYaw = 0.05;
      p.headRoll = 0.14;
      p.armLX = -0.18;
      p.armLZ = 0.22;
      p.forearmLX = -0.7;
      p.armRX = -0.14;
      p.armRZ = -0.2;
      p.forearmRX = -0.65;
      p.browOffsetY = 0.018;
      p.mouthScaleY = 0.2;
      break;
    }
    case 'thinking': {
      p.headPitch = -0.12;
      p.headYaw = 0.22;
      p.headRoll = -0.1;
      p.browTilt = 0.16;
      p.armRX = -0.95;
      p.armRZ = -0.32;
      p.forearmRX = -1.35;
      p.armLX = 0.1;
      p.armLZ = 0.18;
      p.forearmLX = -0.5;
      p.mouthScaleY = 0.18;
      break;
    }
    case 'speaking': {
      const cadence = Math.sin(elapsed * 4.4);
      p.headPitch = Math.sin(elapsed * 5.6) * 0.06;
      p.headYaw = Math.sin(elapsed * 2.8) * 0.12;
      p.armLX = -0.35 + cadence * 0.18;
      p.armLZ = 0.28 + Math.abs(cadence) * 0.12;
      p.forearmLX = -0.78 - cadence * 0.14;
      p.armRX = -0.32 - cadence * 0.16;
      p.armRZ = -0.26;
      p.forearmRX = -0.72 + cadence * 0.12;
      p.browOffsetY = 0.012;
      p.mouthScaleY = 0.22 + mouthLevel * 0.95;
      break;
    }
    case 'explaining': {
      const gestureA = Math.sin(elapsed * 3.6);
      const gestureB = Math.cos(elapsed * 2.9);
      p.torsoPitch = 0.04;
      p.headPitch = Math.sin(elapsed * 4.8) * 0.05;
      p.headYaw = gestureB * 0.16;
      p.armLX = -0.58 + gestureA * 0.26;
      p.armLZ = 0.42 + gestureB * 0.15;
      p.forearmLX = -0.85 - gestureA * 0.2;
      p.armRX = -0.54 - gestureA * 0.24;
      p.armRZ = -0.44 - gestureB * 0.15;
      p.forearmRX = -0.82 + gestureA * 0.2;
      p.browOffsetY = 0.016;
      p.mouthScaleY = 0.24 + mouthLevel * 1.0;
      break;
    }
    case 'navigation': {
      const stride = Math.sin(elapsed * 5.2);
      p.rootRotY = -routeBearingRad * 0.45;
      p.torsoPitch = 0.08;
      p.headYaw = -routeBearingRad * 0.35;
      p.armRX = -1.05;
      p.armRZ = -0.48 - routeBearingRad * 0.35;
      p.forearmRX = -0.22;
      p.armLX = 0.2 + stride * 0.22;
      p.forearmLX = -0.38;
      p.legLX = stride * 0.28;
      p.legRX = -stride * 0.28;
      p.browOffsetY = 0.012;
      p.mouthScaleY = mouthLevel > 0.05 ? 0.24 + mouthLevel * 0.9 : 0.3;
      break;
    }
    case 'idle':
    default:
      break;
  }

  // Natural blinking pulse every ~3.4s
  const blinkCycle = elapsed % 3.4;
  const isBlinking = blinkCycle > 3.24 && blinkCycle < 3.38;
  const eyelidScaleY = isBlinking ? 1.0 : 0.08;

  const damp = THREE.MathUtils.damp;
  const k = 9.0;

  if (rig.root) {
    rig.root.position.y = damp(rig.root.position.y, p.rootY, k, dt);
    rig.root.rotation.y = damp(rig.root.rotation.y, p.rootRotY, 7.5, dt);
  }
  if (rig.torso) {
    rig.torso.rotation.x = damp(rig.torso.rotation.x, p.torsoPitch, k, dt);
    rig.torso.scale.y = damp(rig.torso.scale.y, p.torsoScaleY, k, dt);
  }
  if (rig.head) {
    rig.head.rotation.x = damp(rig.head.rotation.x, p.headPitch, k, dt);
    rig.head.rotation.y = damp(rig.head.rotation.y, p.headYaw, k, dt);
    rig.head.rotation.z = damp(rig.head.rotation.z, p.headRoll, k, dt);
  }
  if (rig.jaw) {
    rig.jaw.scale.y = damp(rig.jaw.scale.y, Math.max(0.18, p.mouthScaleY), 18.0, dt);
  }
  if (rig.eyelidLeft && rig.eyelidRight) {
    const sy = damp(rig.eyelidLeft.scale.y, eyelidScaleY, 26.0, dt);
    rig.eyelidLeft.scale.y = sy;
    rig.eyelidRight.scale.y = sy;
  }
  if (rig.browLeft && rig.browRight) {
    rig.browLeft.position.y = damp(rig.browLeft.position.y, 0.145 + p.browOffsetY, k, dt);
    rig.browRight.position.y = damp(rig.browRight.position.y, 0.145 + p.browOffsetY, k, dt);
    rig.browLeft.rotation.z = damp(rig.browLeft.rotation.z, p.browTilt, k, dt);
    rig.browRight.rotation.z = damp(rig.browRight.rotation.z, -p.browTilt * 0.5, k, dt);
  }
  if (rig.armLeft && rig.forearmLeft) {
    rig.armLeft.rotation.x = damp(rig.armLeft.rotation.x, p.armLX, k, dt);
    rig.armLeft.rotation.z = damp(rig.armLeft.rotation.z, p.armLZ, k, dt);
    rig.forearmLeft.rotation.x = damp(rig.forearmLeft.rotation.x, p.forearmLX, k, dt);
  }
  if (rig.armRight && rig.forearmRight) {
    rig.armRight.rotation.x = damp(rig.armRight.rotation.x, p.armRX, k, dt);
    rig.armRight.rotation.z = damp(rig.armRight.rotation.z, p.armRZ, k, dt);
    rig.forearmRight.rotation.x = damp(rig.forearmRight.rotation.x, p.forearmRX, k, dt);
  }
  if (rig.legLeft && rig.legRight) {
    rig.legLeft.rotation.x = damp(rig.legLeft.rotation.x, p.legLX, k, dt);
    rig.legRight.rotation.x = damp(rig.legRight.rotation.x, p.legRX, k, dt);
  }
}

import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { CompanionAnimationState } from './companionState';
import { CompanionRigRefs, stepCompanionAnimations } from './CompanionAnimations';

interface CompanionCharacterProps {
  animationState: CompanionAnimationState;
  mouthLevelRef: React.MutableRefObject<number>;
  routeBearingRad: number;
  paused?: boolean;
}

/**
 * Original stylized 3D Virtual Museum Guide Mascot ("Veda — Heritage Companion").
 * Placed inside a fixed centering outer group (y = -0.75) so animation rig root.position.y
 * bounces cleanly without shifting the whole character out of camera view.
 */
export function CompanionCharacter({
  animationState,
  mouthLevelRef,
  routeBearingRad,
  paused = false,
}: CompanionCharacterProps) {
  const rootRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const jawRef = useRef<THREE.Group>(null);
  const eyelidLRef = useRef<THREE.Mesh>(null);
  const eyelidRRef = useRef<THREE.Mesh>(null);
  const browLRef = useRef<THREE.Mesh>(null);
  const browRRef = useRef<THREE.Mesh>(null);
  const armLRef = useRef<THREE.Group>(null);
  const forearmLRef = useRef<THREE.Group>(null);
  const armRRef = useRef<THREE.Group>(null);
  const forearmRRef = useRef<THREE.Group>(null);
  const legLRef = useRef<THREE.Group>(null);
  const legRRef = useRef<THREE.Group>(null);

  const rig = useRef<CompanionRigRefs>({
    root: null,
    torso: null,
    head: null,
    jaw: null,
    eyelidLeft: null,
    eyelidRight: null,
    browLeft: null,
    browRight: null,
    armLeft: null,
    forearmLeft: null,
    armRight: null,
    forearmRight: null,
    legLeft: null,
    legRight: null,
  });

  useEffect(() => {
    rig.current = {
      root: rootRef.current,
      torso: torsoRef.current,
      head: headRef.current,
      jaw: jawRef.current,
      eyelidLeft: eyelidLRef.current,
      eyelidRight: eyelidRRef.current,
      browLeft: browLRef.current,
      browRight: browRRef.current,
      armLeft: armLRef.current,
      forearmLeft: forearmLRef.current,
      armRight: armRRef.current,
      forearmRight: forearmRRef.current,
      legLeft: legLRef.current,
      legRight: legRRef.current,
    };
  }, []);

  // Bright, warm, high-contrast studio-tuned museum guide palette
  const mats = useMemo(
    () => ({
      skin: new THREE.MeshStandardMaterial({ color: '#edc29f', roughness: 0.45, metalness: 0.03 }),
      tealUniform: new THREE.MeshStandardMaterial({ color: '#249c93', roughness: 0.42, metalness: 0.08 }),
      tealDark: new THREE.MeshStandardMaterial({ color: '#145a5d', roughness: 0.48, metalness: 0.1 }),
      goldTrim: new THREE.MeshStandardMaterial({ color: '#ecc56f', roughness: 0.25, metalness: 0.65 }),
      pantsDark: new THREE.MeshStandardMaterial({ color: '#1b2e3f', roughness: 0.58, metalness: 0.06 }),
      hairDark: new THREE.MeshStandardMaterial({ color: '#241f2a', roughness: 0.65, metalness: 0.05 }),
      sclera: new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.15 }),
      pupil: new THREE.MeshStandardMaterial({ color: '#102d38', roughness: 0.15 }),
      eyeGleam: new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 0.4 }),
      mouthInner: new THREE.MeshStandardMaterial({ color: '#8f2936', roughness: 0.42 }),
      shoes: new THREE.MeshStandardMaterial({ color: '#2d211b', roughness: 0.5 }),
      stageRing: new THREE.MeshStandardMaterial({ color: '#2b8a84', roughness: 0.35, metalness: 0.2, transparent: true, opacity: 0.45 }),
    }),
    [],
  );

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats]);

  useFrame((state, delta) => {
    if (paused) return;
    stepCompanionAnimations(
      rig.current,
      animationState,
      state.clock.elapsedTime,
      delta,
      mouthLevelRef.current,
      routeBearingRad,
    );
  });

  return (
    /* Outer fixed centering wrapper preserves full vertical span [-0.75 .. +0.77] in camera view */
    <group position={[0, -0.75, 0]}>
      <group ref={rootRef}>
        {/* Ground Stage Pad & Gold Rim */}
        <mesh position={[0, 0.015, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.stageRing}>
          <circleGeometry args={[0.42, 28]} />
        </mesh>
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.goldTrim}>
          <ringGeometry args={[0.4, 0.43, 28]} />
        </mesh>

        {/* Left & Right Articulated Legs & Shoes */}
        <group ref={legLRef} position={[-0.115, 0.46, 0]}>
          <mesh position={[0, -0.2, 0]} material={mats.pantsDark}>
            <capsuleGeometry args={[0.074, 0.24, 6, 12]} />
          </mesh>
          <mesh position={[0, -0.4, 0.04]} material={mats.shoes}>
            <boxGeometry args={[0.13, 0.088, 0.21]} />
          </mesh>
        </group>

        <group ref={legRRef} position={[0.115, 0.46, 0]}>
          <mesh position={[0, -0.2, 0]} material={mats.pantsDark}>
            <capsuleGeometry args={[0.074, 0.24, 6, 12]} />
          </mesh>
          <mesh position={[0, -0.4, 0.04]} material={mats.shoes}>
            <boxGeometry args={[0.13, 0.088, 0.21]} />
          </mesh>
        </group>

        {/* Articulated Torso + Museum Uniform */}
        <group ref={torsoRef} position={[0, 0.48, 0]}>
          <mesh position={[0, 0.04, 0]} material={mats.tealDark}>
            <cylinderGeometry args={[0.19, 0.18, 0.1, 18]} />
          </mesh>
          <mesh position={[0, 0.04, 0.175]} material={mats.goldTrim}>
            <boxGeometry args={[0.08, 0.06, 0.03]} />
          </mesh>

          <mesh position={[0, 0.29, 0]} material={mats.tealUniform}>
            <capsuleGeometry args={[0.2, 0.26, 8, 16]} />
          </mesh>

          {/* Gold Museum Emblem Badge & Collar */}
          <mesh position={[0.11, 0.37, 0.192]} material={mats.goldTrim}>
            <cylinderGeometry args={[0.044, 0.044, 0.022, 16]} />
          </mesh>
          <mesh position={[0, 0.5, 0.05]} rotation={[0.2, 0, 0]} material={mats.goldTrim}>
            <torusGeometry args={[0.12, 0.022, 8, 20]} />
          </mesh>

          {/* Left Arm */}
          <group ref={armLRef} position={[-0.255, 0.44, 0]}>
            <mesh material={mats.tealDark}>
              <sphereGeometry args={[0.068, 12, 12]} />
            </mesh>
            <mesh position={[0, -0.11, 0]} material={mats.tealUniform}>
              <capsuleGeometry args={[0.055, 0.16, 6, 10]} />
            </mesh>
            <group ref={forearmLRef} position={[0, -0.22, 0]}>
              <mesh position={[0, -0.1, 0]} material={mats.skin}>
                <capsuleGeometry args={[0.046, 0.13, 6, 10]} />
              </mesh>
              <mesh position={[0, -0.19, 0.015]} material={mats.skin}>
                <sphereGeometry args={[0.058, 10, 10]} />
              </mesh>
            </group>
          </group>

          {/* Right Arm (Greeting, Pointing & Gestures) */}
          <group ref={armRRef} position={[0.255, 0.44, 0]}>
            <mesh material={mats.tealDark}>
              <sphereGeometry args={[0.068, 12, 12]} />
            </mesh>
            <mesh position={[0, -0.11, 0]} material={mats.tealUniform}>
              <capsuleGeometry args={[0.055, 0.16, 6, 10]} />
            </mesh>
            <group ref={forearmRRef} position={[0, -0.22, 0]}>
              <mesh position={[0, -0.1, 0]} material={mats.skin}>
                <capsuleGeometry args={[0.046, 0.13, 6, 10]} />
              </mesh>
              <mesh position={[0, -0.19, 0.015]} material={mats.skin}>
                <sphereGeometry args={[0.058, 10, 10]} />
              </mesh>
            </group>
          </group>

          {/* Neck & Articulated Head */}
          <group ref={headRef} position={[0, 0.69, 0]}>
            {/* Neck */}
            <mesh position={[0, -0.09, 0]} material={mats.skin}>
              <cylinderGeometry args={[0.068, 0.078, 0.12, 14]} />
            </mesh>

            {/* Head */}
            <mesh position={[0, 0.08, 0]} material={mats.skin}>
              <sphereGeometry args={[0.23, 22, 18]} />
            </mesh>

            {/* Hair & Guide Cap with Gold Crest */}
            <mesh position={[0, 0.16, -0.02]} material={mats.hairDark}>
              <sphereGeometry args={[0.232, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            </mesh>
            <mesh position={[0.02, 0.29, -0.01]} rotation={[-0.12, 0, -0.14]} material={mats.tealUniform}>
              <cylinderGeometry args={[0.22, 0.18, 0.09, 20]} />
            </mesh>
            <mesh position={[0.02, 0.255, 0.16]} rotation={[0.2, 0, 0]} material={mats.goldTrim}>
              <cylinderGeometry args={[0.036, 0.036, 0.02, 14]} />
            </mesh>

            {/* Ears */}
            <mesh position={[-0.225, 0.07, 0]} material={mats.skin}>
              <sphereGeometry args={[0.045, 10, 10]} />
            </mesh>
            <mesh position={[0.225, 0.07, 0]} material={mats.skin}>
              <sphereGeometry args={[0.045, 10, 10]} />
            </mesh>

            {/* Stylized Expressive Eyes + Catchlights + Eyelids */}
            {[-0.082, 0.082].map((ex, idx) => (
              <group key={idx} position={[ex, 0.105, 0.195]}>
                <mesh material={mats.sclera}>
                  <sphereGeometry args={[0.048, 12, 12]} />
                </mesh>
                <mesh position={[0, 0, 0.032]} material={mats.pupil}>
                  <sphereGeometry args={[0.026, 10, 10]} />
                </mesh>
                <mesh position={[0.012, 0.012, 0.05]} material={mats.eyeGleam}>
                  <sphereGeometry args={[0.008, 8, 8]} />
                </mesh>
                <mesh
                  ref={idx === 0 ? eyelidLRef : eyelidRRef}
                  position={[0, 0.022, 0.012]}
                  scale={[1.06, 0.08, 1.06]}
                  material={mats.skin}
                >
                  <sphereGeometry args={[0.049, 10, 10]} />
                </mesh>
              </group>
            ))}

            {/* Eyebrows */}
            <mesh ref={browLRef} position={[-0.085, 0.148, 0.212]} material={mats.hairDark}>
              <boxGeometry args={[0.074, 0.017, 0.02]} />
            </mesh>
            <mesh ref={browRRef} position={[0.085, 0.148, 0.212]} material={mats.hairDark}>
              <boxGeometry args={[0.074, 0.017, 0.02]} />
            </mesh>

            {/* Nose */}
            <mesh position={[0, 0.055, 0.236]} material={mats.skin}>
              <sphereGeometry args={[0.028, 10, 10]} />
            </mesh>

            {/* Speech-Synchronized Articulated Mouth */}
            <group ref={jawRef} position={[0, -0.022, 0.216]} scale={[1, 0.24, 1]}>
              <mesh material={mats.mouthInner}>
                <boxGeometry args={[0.1, 0.056, 0.028]} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

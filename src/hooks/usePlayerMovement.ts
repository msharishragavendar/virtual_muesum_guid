import { useEffect, useRef } from 'react';
import { MUSEUM_CONFIG } from '../utils/museumConfig';

export interface MovementKeys {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  turnLeft: boolean;
  turnRight: boolean;
  sprint: boolean;
}

/**
 * Tracks keyboard input state for first-person movement (WASD / Arrow keys, Q/E turn, Shift sprint)
 * without triggering React re-renders on key presses.
 */
export function usePlayerMovement(enabled: boolean) {
  const keysRef = useRef<MovementKeys>({
    forward: false,
    backward: false,
    left: false,
    right: false,
    turnLeft: false,
    turnRight: false,
    sprint: false,
  });

  useEffect(() => {
    const clearKeys = () => {
      const k = keysRef.current;
      k.forward = false;
      k.backward = false;
      k.left = false;
      k.right = false;
      k.turnLeft = false;
      k.turnRight = false;
      k.sprint = false;
    };

    if (!enabled) {
      clearKeys();
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keysRef.current.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keysRef.current.backward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keysRef.current.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keysRef.current.right = true;
          break;
        case 'KeyQ':
          keysRef.current.turnLeft = true;
          break;
        case 'KeyE':
          keysRef.current.turnRight = true;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          keysRef.current.sprint = true;
          break;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          keysRef.current.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          keysRef.current.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          keysRef.current.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          keysRef.current.right = false;
          break;
        case 'KeyQ':
          keysRef.current.turnLeft = false;
          break;
        case 'KeyE':
          keysRef.current.turnRight = false;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          keysRef.current.sprint = false;
          break;
      }
    };

    const onPointerLockChange = () => {
      if (!document.pointerLockElement) clearKeys();
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', clearKeys);
    document.addEventListener('pointerlockchange', onPointerLockChange);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      clearKeys();
    };
  }, [enabled]);

  return {
    keysRef,
    config: MUSEUM_CONFIG.visitor,
  };
}

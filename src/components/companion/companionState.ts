/**
 * State definitions, session persistence, directional route angle calculation,
 * and contextual museum prompt helpers for the 3D Virtual Museum Companion.
 */
import type { CanonicalExhibit, GuideLang } from '../../guide/guideTypes';
import type { GuideIntent } from '../../guide/guideTypes';

export type CompanionAnimationState =
  | 'idle'
  | 'welcome'
  | 'listening'
  | 'speaking'
  | 'thinking'
  | 'explaining'
  | 'navigation'
  | 'farewell';

const SESSION_PREF_KEY = 'vm_companion_enabled_v1';

export function readCompanionEnabledPreference(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_PREF_KEY) === 'true';
  } catch {
    return false;
  }
}

export function writeCompanionEnabledPreference(enabled: boolean): void {
  try {
    window.sessionStorage.setItem(SESSION_PREF_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage unavailability in strict privacy contexts
  }
}

/**
 * Selects the appropriate character animation state from live interaction flags.
 */
export function resolveCompanionAnimationState(params: {
  isFarewell: boolean;
  isWelcome: boolean;
  isListening: boolean;
  isSending: boolean;
  isSpeaking: boolean;
  isNavigating: boolean;
  latestIntent?: GuideIntent;
  hasBubbleContent: boolean;
}): CompanionAnimationState {
  if (params.isFarewell) return 'farewell';
  if (params.isSending) return 'thinking';
  if (params.isListening) return 'listening';
  if (params.isWelcome) return 'welcome';
  if (params.latestIntent === 'NAVIGATION_REQUEST' && params.isSpeaking) return 'navigation';
  if (params.isSpeaking) {
    return params.latestIntent === 'ARTIFACT_INFORMATION' ||
      params.latestIntent === 'GALLERY_INFORMATION' ||
      params.latestIntent === 'ARTIFACT_COMPARISON' ||
      params.latestIntent === 'EDUCATIONAL_QUESTION' ||
      params.latestIntent === 'HERITAGE_INFORMATION'
      ? 'explaining'
      : 'speaking';
  }
  if (params.isNavigating) return 'navigation';
  if (params.hasBubbleContent && params.latestIntent === 'NAVIGATION_REQUEST') return 'navigation';
  return 'idle';
}

/**
 * Computes signed horizontal pointing angle (-1 left .. 0 forward .. +1 right)
 * from visitor heading vector to target destination so the 3D companion points along the route.
 */
export function computeRelativeRouteBearing(
  pose: { x: number; z: number; headingX?: number; headingZ?: number },
  targetCoords: [number, number, number] | null | undefined,
): number {
  if (!targetCoords) return 0.35;
  const dx = targetCoords[0] - pose.x;
  const dz = targetCoords[2] - pose.z;
  const len = Math.hypot(dx, dz);
  if (len < 0.01) return 0;
  const hx = pose.headingX ?? 0;
  const hz = pose.headingZ ?? -1;
  const hLen = Math.hypot(hx, hz) || 1;
  const nx = dx / len;
  const nz = dz / len;
  const uhx = hx / hLen;
  const uhz = hz / hLen;
  // Cross product Y component determines left (-1) vs right (+1) relative to camera forward
  const crossY = uhx * nz - uhz * nx;
  const dot = uhx * nx + uhz * nz;
  const angle = Math.atan2(crossY, dot);
  return Math.max(-1.1, Math.min(1.1, angle));
}

/**
 * Finds the closest canonical exhibit within `maxRadiusMeters` of visitor pose
 * for contextual non-intrusive proximity suggestions.
 */
export function findClosestCanonicalExhibit(
  exhibits: CanonicalExhibit[],
  pose: { x: number; y: number; z: number },
  maxRadiusMeters = 3.8,
): { exhibit: CanonicalExhibit; distance: number } | null {
  let best: { exhibit: CanonicalExhibit; distance: number } | null = null;
  for (const ex of exhibits) {
    if (!ex.world_coordinates) continue;
    const dx = ex.world_coordinates[0] - pose.x;
    const dy = ex.world_coordinates[1] - (pose.y ?? 0);
    const dz = ex.world_coordinates[2] - pose.z;
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (d <= maxRadiusMeters && (!best || d < best.distance)) {
      best = { exhibit: ex, distance: Math.round(d * 10) / 10 };
    }
  }
  return best;
}

export function buildGalleryArrivalMessage(zoneLabel: string, lang: GuideLang): {
  en: string;
  ta: string;
  askPrompt: string;
} {
  return {
    en: `Welcome to ${zoneLabel}! Would you like me to introduce some highlights here?`,
    ta: `${zoneLabel} பகுதிக்கு நல்வரவு! இங்கிருக்கும் முக்கியக் காட்சிகளைப் பற்றி அறிமுகப்படுத்தட்டுமா?`,
    askPrompt:
      lang === 'ta'
        ? `${zoneLabel} பகுதியில் என்ன பார்க்கலாம்?`
        : `What can I see in ${zoneLabel}?`,
  };
}

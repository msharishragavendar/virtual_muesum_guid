# Phase 8.3 Report: VEDA 3D Virtual Museum Guide — Visual & Framing Refinement

## 1. Root Cause of Head & Upper-Body Cropping
Inspection of [CompanionCharacter.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/CompanionCharacter.tsx) and [CompanionAnimations.ts](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/CompanionAnimations.ts) identified two compounding causes for the cropped upper body in Phase 8.2:
1. `CompanionCharacter` placed `<group ref={rootRef} position={[0, -0.78, 0]}>`, while `stepCompanionAnimations(...)` overwrote `rig.root.position.y = damp(rig.root.position.y, p.rootY, k, dt)` where idle `p.rootY = 0`. On the first frame, the entire character shifted upward by `+0.78` units so the feet rested at `y = 0.0` and the head beret rose to `y = +1.505`.
2. The companion `<Canvas>` in [MuseumCompanion.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/MuseumCompanion.tsx) was positioned at `[0, 0.25, 2.25]` with `fov: 36` looking at default `[0, 0, 0]`, cutting off everything above `y ≈ 0.90` (head, neck, and shoulders).

## 2. Camera, Positioning & Lighting Adjustments
- **Fixed Centering Outer Wrapper ([CompanionCharacter.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/CompanionCharacter.tsx))**: Separated static vertical centering into `<group position={[0, -0.75, 0]}>` wrapping `<group ref={rootRef}>`, keeping shoes at world `y ≈ -0.74` and head/beret top at `y ≈ +0.77` while allowing local `rootRef` bounce (`0 .. +0.03`) safely inside frame. Added a subtle sculpted neck cylinder, stylized eye catchlights, and a stage base ring under the shoes.
- **Explicit Camera Target & Full-Body Frustum ([MuseumCompanion.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/MuseumCompanion.tsx))**:
  - Updated `<Canvas camera={{ position: [0, 0.06, 2.9], fov: 38, near: 0.1, far: 25 }} />`.
  - Added `<CompanionCameraRig />` calling `camera.lookAt(0, 0.02, 0)`.
- **Bright Three-Point Studio + Hemisphere Lighting**:
  - Upgraded to `ambientLight (0.75)` + `hemisphereLight (#dff8f6 / #2a3d4d, 1.1)` + frontal key `directionalLight ([1.8, 2.4, 3.8], 2.0, #fff9ef)` + gentle fill `directionalLight ([-2.2, 0.9, 3.0], 1.05, #d9f4f2)` + silhouette rim `directionalLight ([-0.6, 2.2, -3.2], 1.35, #72ece2)`.
  - Brightened character materials (`skin: #edc29f`, `tealUniform: #249c93`, `goldTrim: #ecc56f`) over a radial teal-slate studio backdrop in `.cmp-canvas-box`.

## 3. Dominant Character Layout, Bubble & Window Controls
Updated [CompanionSpeechBubble.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/CompanionSpeechBubble.tsx), [CompanionControls.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/CompanionControls.tsx), [MuseumCompanion.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/MuseumCompanion.tsx), and [App.css](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/App.css):
- **Prominent Character Viewport**: `.cmp-canvas-box` expanded from `175px` to responsive `clamp(248px, 35vh, 330px)` height (`width: clamp(256px, 22vw, 315px)`), making full-body Veda the primary focus.
- **Compact Greeting & Scrollable Speech Bubble**: Replaced the oversized welcome paragraph in the floating bubble with a concise greeting (`"Hi! I'm Veda, your museum guide..."`), capping `.cmp-bubble` to `clamp(92px, 16vh, 145px)` with automatic `"Read full response..."` expansion and `"Full Chat"` shortcut into Zone 5 (`AIAssistantStation.tsx`).
- **Expand / Minimize / Close Controls**:
  - **Expand (`⤢`)**: Enlarges stage width to `clamp(330px, 28vw, 395px)` and canvas height to `clamp(305px, 44vh, 410px)`.
  - **Minimize (`–`)**: Unmounts the floating `<Canvas>` (zero WebGL overhead) and displays a compact bottom-right `Veda Guide` avatar pill (`.cmp-minimized-dock`) with one-click restore and close (`✕`).

## 4. Verification & Measurement Results
- **3D PerspectiveCamera NDC Frustum & Rig Verification** (`node scripts/verify_companion_phase82.mjs` using [verify_companion_phase82.mjs](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/scripts/verify_companion_phase82.mjs)):
  - `COMPANION PHASE 8.2 UNIT VERIFICATION PASSED: states=8, mouthOpen=1.07, mouthClosed=0.22, bearing=1.10, nearExhibit=exhibit_E01_obj0`
  - `FRUSTUM PROJECTION PROOF PASSED across 8 states: verticalCoverage=74.3%-75.9% (zero top/bottom/side clipping)` — mathematically verifies across `idle`, `welcome`, `listening`, `thinking`, `speaking`, `explaining`, `navigation`, and `farewell` that head beret top, shoe sole bottom, and outstretched hands remain inside NDC `[-0.96, +0.96]` and occupy `74.3%–75.9%` of the canvas height.
- **TypeScript Check** (`npx tsc --noEmit`): `0` errors.
- **Production Build** (`npx vite build`): `661 modules transformed`, built in `19.35s`; lazy companion chunk `dist/assets/MuseumCompanion-WoiHkIFR.js` is `23.12 kB` (`7.01 kB` gzipped).
- **Preserved Architecture**: `complete_museum.glb`, pointer-lock controls, collision system, indoor A* navigation, Phase 8/8.1 RAG backend, and `useMuseumConversation` pipeline remain intact.

## 5. Modified Files
- [src/components/companion/CompanionCharacter.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/CompanionCharacter.tsx)
- [src/components/companion/MuseumCompanion.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/MuseumCompanion.tsx)
- [src/components/companion/CompanionSpeechBubble.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/CompanionSpeechBubble.tsx)
- [src/components/companion/CompanionControls.tsx](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/companion/CompanionControls.tsx)
- [src/App.css](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/App.css)
- [scripts/verify_companion_phase82.mjs](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/scripts/verify_companion_phase82.mjs)

## 6. Visual QA Note (Before/After Screenshots)
- Attempted live Chrome DevTools QA via `browser` subagent (`Veda 3D Companion WebGL Visual QA`, `http://127.0.0.1:4173/`), which reported `ENOENT: no such file or directory, open 'C:\Users\ragav\AppData\Local\Google\Chrome\User Data\DevToolsActivePort'` because Chrome remote debugging was not active in the environment. Therefore, live interactive browser screenshots (`idle`, `welcome`, `listening`, `speaking`, `expanded`, `minimized`, `EN/TA`) could not be captured automatically here; visual verification was confirmed mathematically via 3D PerspectiveCamera NDC frustum projection + production build checks. Once Chrome remote debugging is enabled (`chrome://inspect/#remote-debugging`), re-running `npm run dev` allows visual screenshot capture immediately.

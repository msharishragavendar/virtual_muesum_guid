# Phase 1 — Main Gallery Authenticity & Visual Improvement Report

**Date:** 2026-12-07  
**Target Gallery:** `mod_main_gallery` (Main Gallery only; all other 7 museum modules left untouched)  
**Model File Preserved Unchanged:** `public/models/complete_museum.glb` (`50,783,380` bytes / `48.43 MB`, unmodified)

---

## 1. Summary of Changes Made

Rather than altering `complete_museum.glb` or touching the walkthrough/navigation code, all visual upgrades were implemented non-destructively in React Three Fiber at runtime via a dedicated module ([`src/utils/mainGalleryEnhancer.ts`](src/utils/mainGalleryEnhancer.ts)) wired into [`src/components/Museum.tsx`](src/components/Museum.tsx):

1. **Isolated Subtree Traversal:** `enhanceMainGallery()` targets only children of `mod_main_gallery`.
2. **Material Cloning:** Shared GLTF materials (`art_palace`, `art_floral`, `art_folio`, `stone_relief_panel`, `info_label_blank`, `manuscript_page`) are cloned onto each individual target mesh (`mat.clone()`) prior to assigning new textures, preventing cross-contamination across other paintings, plaques, or other galleries (such as `manuscript_page` in `Cultural Heritage`).
3. **UV & ColorSpace Calibration:** Vertex UV inspection (`TEXCOORD_0`) confirmed GLB planar quads map `(0,0)` at the top-left and `(1,1)` at the bottom-right. All loaded runtime textures enforce `flipY = false`, `colorSpace = THREE.SRGBColorSpace`, `ClampToEdgeWrapping`, and up to `8x` anisotropic filtering (`gl.capabilities.getMaxAnisotropy()`).
4. **AI / RAG Compatibility Metadata:** Every painting, relief, label, and exhibit mesh in `mod_main_gallery` is tagged with `userData.galleryId = 'main-gallery'` and `userData.museumArtifactId = obj.name`, backed by machine-readable bilingual JSON in [`public/assets/museum/main-gallery/artifact-data.json`](public/assets/museum/main-gallery/artifact-data.json) and [`public/assets/museum/main-gallery/metadata/rag-index.json`](public/assets/museum/main-gallery/metadata/rag-index.json).

---

## 2. Assets Replaced (Runtime Texture Upgrades)

### A. 10 Synthetic Wall Paintings → Verified Historical Indian Artworks
All 10 portrait wall canvases (`wallart_01_west_canvas`–`wallart_06_east_canvas` `1.30×1.70 m` and `wallart_07_north_canvas`–`wallart_10_south_canvas` `1.60×2.00 m`) previously cycling through synthetic vector art (`art_palace`, `art_floral`, `art_folio`) now display curated historical artworks (Tanjore School, Raja Ravi Varma, and Pahari miniatures). Margin frames/borders were trimmed cleanly without stretching (`<= 6%` aspect delta to GLB frames). Full credits and licenses are recorded in [`artifact_sources.md`](artifact_sources.md).

### B. 2 Flat Schematic Reliefs → Amaravati Limestone Relief Photography
- `relief_east_01` → **Amaravati *Purnaghata* Limestone Relief Slab** (c. 150 CE, Government Museum, Chennai Acc. No. 190, `CC BY-SA 4.0`).
- `relief_east_02` → **Amaravati Stupa Limestone Drum Slab Relief** (3rd century CE, comparative British Museum slab, `CC BY-SA 3.0`).
- Both panels apply matte stone parameters (`roughness: 0.88`, `metalness: 0.0`, `bumpScale: 0.025`) so overhead spotlights highlight carved stone texture while preserving existing slab geometry and sandstone trim.

### C. 12 Blank Information Boards → Bilingual English & Tamil Museum Plaques
All 12 stands (`infoboard_01_label`–`infoboard_12_label`), previously displaying dummy grey bars (`info_label_blank`), now render custom `1024×734` museum plaques (`labels/infoboard_01.jpg`–`12.jpg`) built via native Windows DirectWrite shaping (`Nirmala UI` + `Georgia`). Each plaque includes:
1. Exhibit title (neutral where unverified — zero invented dynasties/dates)
2. Historical period & verification confidence (`Medium` / `Unknown`)
3. Material
4. Visitor explanation & cultural significance (English)
5. Tamil description (`தமிழ் விளக்கம்`)
6. Verified reference URL

### D. Open Folio (`exhibit_E10_obj0`) Texture Upgrade
Replaced the dashed-line `manuscript_page` texture on `exhibit_E10_obj0` with an illuminated Mughal folio texture from the *Farhang-i Jahangiri* (Cleveland Museum of Art `2013.318.b`, `CC0 1.0`).

---

## 3. Resolution of `exhibit_E10_obj0` & 21-Exhibit Geometric Audit

Software-rendered 3D orthographic silhouettes and vertex bounds of all `exhibit_E*` objects resolved two earlier audit questions:
- **`exhibit_E10_obj0` Conclusion:** It is **not** a stray placeholder cube or corrupted mesh. Its 8 vertices (`0.28 × 0.02 × 0.20 m`, 4 triangles, V-folded open spine along `x = ±0.001 m`) sit centered directly on top of teak backing board `exhibit_E10_obj1` (`0.34 × 0.03 × 0.24 m`) inside showcase `E10`. It is a **legitimate open two-page manuscript folio** whose visual defect came solely from its schematic `manuscript_page` texture. Geometry was retained intact and re-textured.
- **All Inspected Exhibit Meshes (`21` total across `E01`–`E12`):** Classified cleanly in [`artifact_inventory.json`](artifact_inventory.json) with explicit `Medium` / `Unknown` confidence levels (e.g., `E01_obj0` bronze Nataraja silhouette [`Medium`], `E02_obj0` seated stone stele [`Unknown`], `E03_obj0` tiered brass lamp [`Medium`], `E06_obj0` Ashokan four-lion capital motif [`Medium`], `E10_obj5..7` three-bossed circular leather shield on easel [`Medium`], `E12_obj0` ceremonial temple brass bell [`Medium`]). No uncertain artifact was altered or deleted.

---

## 4. Assets Retained Untouched

- **Model File & Geometry:** `public/models/complete_museum.glb` (`48.43 MB`) untouched on disk.
- **Walkthrough & Navigation:** `PlayerControls.tsx`, `usePlayerMovement.ts`, `collisionSystem.ts`, `navigationGraph.ts`, `pathfinding.ts`, `NavigationPanel.tsx`, `MuseumMap2D.tsx`, `RouteVisualizer3D.tsx`, `museumConfig.ts`, and `App.tsx` were **not modified**.
- **Main Gallery Architecture & Hardware:** All walls, marble floors, inlay stone, pendant lights, benches (`bench_1..2`), gilt painting frames (`10`), sandstone relief frames (`2`), metal infoboard stands (`12`), glass vitrines (`E04`, `E05`, `E10`), pedestals, `dais_center`, `plinth_center`, and all `21` exhibit 3D meshes remain unmodified in position, rotation, and scale.
- **Other 7 Galleries:** Completely untouched.

---

## 5. Issues Found & Curatorial Caveats

1. **No Accession Numbers in GLB Geometry:** Because the 21 Blender-modeled sculptural/vessel props in `mod_main_gallery` lack inscribed museum accession tags, none can claim `High` historical provenance; they are responsibly tagged `Medium` (clear typological/iconographic motif) or `Unknown` until replaced or matched to scanned collection objects.
2. **Initial Asset Inspection Caught Margins & Wrong Folio:** Visual inspection of initial Wikimedia downloads caught an outer silver frame (`Natarajar`/`Venugopala`), gallery glass glare (`Purnaghata` relief), a patterned cloth background (`Palm leaf` draft), and an oversized `3.9 MB` PNG (`Gajalakshmi`). All were trimmed/replaced and compressed to Web-optimized JPEGs (`127–391 KB` each).
3. **Browser Testing Scope:** Automated Chromium WebGL rendering checks were unavailable in the headless environment (`DevToolsActivePort` error); however, TypeScript checks, production Vite bundle compilation, disk verification, live HTTP asset serving (`26/26` HTTP `200`), and pixel-level visual inspection of all paintings, reliefs, and rendered Tamil+English plaques passed completely.

---

## 6. Performance Observations

- **GLB Size Impact:** `0` bytes added (`complete_museum.glb` unchanged at `48.43 MB`).
- **Texture Payload:** `25` optimized JPEG textures totaling **`4.51 MB`** (`~185 KB` average; max dimension `1024 px`), loaded asynchronously only once via `TextureLoader` without blocking initial scene geometry or collision initialization.
- **Shader / Memory Overhead:** Only `25` cloned `MeshStandardMaterial` instances created within `mod_main_gallery`, properly disposed on unmount via `cleanup()`.

---

## 7. Verification Results & Manual Testing Checklist

### Browser Validation & Defect Pass (2026-12-07)

1. **Defect Caught & Fixed During Validation Audit (`src/utils/mainGalleryEnhancer.ts`):**
   - **Inherited Placeholder Material Maps:** Inspection of raw `complete_museum.glb` material definitions showed that `stone_relief_panel` carried an embedded `normalTexture` (`index 46`) and `metallicRoughnessTexture` (`index 47`) baked from the old schematic circle diagram, while `info_label_blank` and `manuscript_page` carried `metallicRoughnessTexture` maps (`52`, `73`) matching the old dummy bars/lines. Updated `enhanceMainGallery()` to clear `normalMap = null`, `roughnessMap = null`, `metalnessMap = null`, and `aoMap = null` on cloned materials before applying the Phase 1 textures.
   - **React 18 `<StrictMode>` Cleanup Safety:** Updated `enhanceMainGallery()` to record each target mesh's original material and restore it on `cleanup()`, ensuring clean remounts in development mode (`src/main.tsx` uses `<StrictMode>`).

2. **Live Browser / WebGL Inspection Status — BLOCKED (`DevToolsActivePort` missing):**
   - Started live Vite dev server at `http://localhost:5173/` (`BypassSandbox: true`) and invoked the Chrome DevTools `browser` QA subagent.
   - **Result:** The browser subagent returned `BLOCKED`: `mcp_chrome_devtools_list_pages` failed immediately with `Could not find DevToolsActivePort for chrome at C:\Users\ragav\AppData\Local\Google\Chrome\User Data\DevToolsActivePort` (`ENOENT`).
   - **Transparency Statement:** Because Chrome remote debugging (`chrome://inspect/#remote-debugging`) is not enabled in the user's Chrome profile, **live WebGL screenshots, interactive WASD/navigation playback, and live browser console logs could NOT be captured or verified**. Visual browser testing is therefore marked **NOT PERFORMED (BLOCKED)**.

### Automated Verification Executed (Post-Final Edit)
- **TypeScript & Production Build:** `npx tsc --noEmit` → exit code `0`; `npx vite build` → exit code `0` (`dist/assets/index-xOugm7B5.js 1,141.65 kB`, built in `16.03s`).
- **Asset Disk & Mapping Integrity:** `25/25` mapped texture files present (`0` missing, `4.51 MB` total).
- **Local HTTP Preview Probe (`vite preview` on `127.0.0.1:4173`):** `26/26` served paths returned HTTP `200` (`0` failures), covering all 10 paintings, 2 reliefs, 12 bilingual plaques, `exhibit_e10_manuscript_folio.jpg`, `artifact-data.json`, and `metadata/rag-index.json`.
- **Untouched Assets Confirmed:** `public/models/complete_museum.glb` (`50,783,380` bytes), `PlayerControls.tsx`, `usePlayerMovement.ts`, `collisionSystem.ts`, `navigationGraph.ts`, `pathfinding.ts`, `App.tsx`, and all other 7 galleries remain unmodified.

### Manual Browser Walkthrough Checklist
1. Open the app (`npm run dev` → `http://localhost:5173/`).
2. Click **Enter Museum Walkthrough** (or teleport via quick waypoint to **Main Gallery**).
3. Inspect West, East, North, and South walls: confirm all 10 historical paintings fit neatly inside existing gilt frames right-side-up with zero stretching.
4. Inspect the East wall (`x ≈ +6.92`): confirm the two Amaravati limestone reliefs appear crisp and textured inside their sandstone frames.
5. Approach pedestals `E01`–`E12` and read `infoboard_01`–`12`: confirm crisp dark-green/gold English + Tamil plaques paired accurately with each exhibit (and verify `exhibit_E10_obj0` inside showcase `E10` renders the illuminated folio cleanly).
6. Verify WASD / Sprint / Pointer-Lock / Free-Cursor movement and press `N` to confirm A* Indoor Navigation still routes cleanly into and out of Main Gallery.
7. Walk into adjacent wings (**Archaeology & Bronze**, **Digital Experience**, **Natural History**) and confirm no artifacts or textures were altered outside Main Gallery.

---

## 8. Modified / Added Files & Backups

### Backups Created Before Modification
- `backups/pre-phase1/Museum.tsx.bak` (original `src/components/Museum.tsx`)
- `backups/pre-phase1/artifact_inventory.json.bak` (pre-Phase-1 `artifact_inventory.json`)

### Modified Project Files
- `src/components/Museum.tsx` — mounts `enhanceMainGallery(scene, maxAnisotropy)` and cleans up on unmount.
- `artifact_inventory.json` — updated `Main Gallery` records and added `mainGalleryInspectedObjects` (`21` exhibit objects with Section 2.D fields).

### New Code, Assets & Documentation
- `src/utils/mainGalleryEnhancer.ts`
- `public/assets/museum/main-gallery/artifact-data.json`
- `public/assets/museum/main-gallery/metadata/rag-index.json`
- `public/assets/museum/main-gallery/paintings/` (`10` `.jpg` files)
- `public/assets/museum/main-gallery/reliefs/` (`2` `.jpg` files)
- `public/assets/museum/main-gallery/labels/` (`12` `.jpg` files)
- `public/assets/museum/main-gallery/exhibits/exhibit_e10_manuscript_folio.jpg`
- `main_gallery_texture_mapping.json`
- `artifact_sources.md`
- `main_gallery_improvement_report.md`

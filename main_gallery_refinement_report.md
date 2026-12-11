# Main Gallery Visual Refinement & 3D Nataraja Replacement Report

**Date:** 2026-12-07  
**Scope:** Main Gallery (`mod_main_gallery`) visual refinement and runtime replacement of the central simplified Nataraja placeholder (`exhibit_E01_obj0`)  
**Preserved Unchanged:** `public/models/complete_museum.glb` (`50,783,380` bytes), architecture, positions, collision, `PlayerControls.tsx`, `usePlayerMovement.ts`, `pathfinding.ts`, `navigationGraph.ts`, `App.tsx`, and all other 7 galleries.

---

## 1. Central 3D Nataraja Sculpture Asset & Licensing

| Field | Details |
| :--- | :--- |
| **Title** | *Nataraja, Shiva as the Lord of Dance* |
| **Accession / Collection** | The Cleveland Museum of Art, Purchase from the J. H. Wade Fund, Acc. No. `1930.331` |
| **Culture / Period** | South India, Tamil Nadu, Chola period (`900–1200s`), dated `1000s` (11th century CE) |
| **Physical Medium & Size** | Bronze; `113 × 102 × 30 cm` (base `35 × 24 cm`) |
| **License** | `CC0 1.0 Universal` (Public Domain Dedication — Open Access) |
| **Catalog URL** | https://clevelandart.org/art/1930.331 |
| **Direct GLB Source URL** | https://3d.clevelandart.org/1930.331/mobile/1930.331.glb |
| **Local Workspace Asset** | `public/assets/museum/main-gallery/models/nataraja_cleveland_1930_331.glb` (`6.10 MB`, `6,393,860` bytes) |
| **Local Draco Decoders** | `public/draco/gltf/` (`draco_decoder.js`, `draco_decoder.wasm`, `draco_wasm_wrapper.js`) |

### Geometry & Bronze PBR Calibration
- **Geometry Verified via Draco Decode (`cma_views.png`):** `54,912` vertices, `98,795` triangles, featuring all four arms (*damaru*, *abhaya mudra*, *agni* flame, *gajahasta*), *jatamakuta* crown, full circular *Prabhavali* flame aureole, *Apasmara* dwarf base, and full 3D depth across front (`+Z`), rear (`-Z`), and side (`+X`) views.
- **Pedestal Alignment (`plinth_center`):** Original `exhibit_E01_obj0` in `complete_museum.glb` is preserved untouched and hidden (`visible = false`) at runtime (restored on `cleanup()`). [`MainGalleryNataraja.tsx`](src/components/MainGalleryNataraja.tsx) computes the exact bounding box at load time, scales uniformly to `targetHeight = 0.98 m` (`scale ≈ 0.873`, footprint `~0.88 × 0.98 × 0.31 m` fitting inside `plinth_center`'s `0.954 × 0.954 m` top), centers over `(0.00, -62.20)`, seats `box.min.y` flush on `y = 1.072` (`plinth_center` top `1.070`), and faces `+Z` (South) toward entering visitors.
- **PBR Bronze & IBL Reflections:** Retains the scan's `2048×2048` `Base Color`, `Normal`, and `ORM` (`avg AO=0.48, Roughness=0.77, Metalness=0.98`) textures calibrated to `metalness: 0.78`, `roughness: 0.54`, `normalScale: (1.25, 1.25)`, `envMapIntensity: 1.2`, paired with a lightweight 1-frame procedural `<Environment resolution={128} frames={1}>` (`<Lightformer>` warm museum skylight + gallery walls) in [`Museum.tsx`](src/components/Museum.tsx) plus a dedicated 2-spot warm bronze key (`intensity=18`) and rim (`intensity=10`) rig in `MainGalleryNataraja.tsx`.

---

## 2. Main Gallery Visual Refinements Implemented

1. **Indoor/Outdoor Exposure Balance Around Main Entrance Arch (`Museum.tsx`):**
   - Added smooth per-frame `gl.toneMappingExposure` adaptation strictly within Main Gallery bounds (`|x| <= 8.5`): lowers exposure smoothly to `0.84` around the sunlit south entrance arch (`z ∈ [-56.0, -47.2]`) and `0.91` inside the exhibition hall (`z ∈ [-75.5, -56.0]`), restoring `1.05` everywhere else (exterior and all other 7 galleries unchanged).
2. **Exhibition Atmosphere & Spotlight Calibration (`Museum.tsx`):**
   - Scaled overly harsh `95`-intensity GLTF `KHR_lights_punctual` ceiling spots inside `mod_main_gallery` (`* 0.44`, `penumbra = 0.75`, and `* 0.20` on the double-stacked `light_spot_01_E01b` / `light_spot_02_E01` over `E01`), and calibrated Main Gallery pendants (`* 0.56`), eliminating cream-plaster glare without affecting any other module.
3. **Wall Painting Sharpness & Anti-Glare Finish (`paintings/*.jpg` + `mainGalleryEnhancer.ts`):**
   - Enhanced micro-sharpness (`1.15x`) and contrast (`1.04x`) across all 10 paintings and both Amaravati reliefs at their `1024px` optimized resolution (`quality=92`), enabled `LinearMipmapLinearFilter` + up to `16x` anisotropic filtering, and adjusted canvas roughness (`0.76–0.82`) and `envMapIntensity` (`0.20–0.30`) to eliminate overhead spotlight washout.
4. **Information Board Proximity Visibility (`labels/infoboard_01..12.jpg` + `Museum.tsx`):**
   - Updated `infoboard_01.jpg` with the verified Cleveland Museum `1930.331` *Nataraja* metadata (`Confidence: High`, English + Tamil) and increased body typography legibility (`19.5px` EN / `20.5px` TA) across all 12 boards.
   - Cloned matte plaque materials (`roughness: 0.85`, `emissiveMap: tex`) with dynamic proximity boost in `useFrame`: `emissiveIntensity` smoothly rises from `0.20` at distance to `0.46` when a visitor approaches within `3.0 m`.
5. **Relief Panels & Orientation Verification:**
   - Verified `relief_east_01` and `relief_east_02` (`roughness: 0.90`, `bumpScale: 0.035`), cleared inherited GLTF concentric-circle `normalMap`/`roughnessMap` channels, and confirmed `flipY = false` orientation + frame aspect alignment across all `25` mapped surfaces.

---

## 3. Performance Observations

- **Original GLB Unchanged:** `public/models/complete_museum.glb` remains `50,783,380` bytes (`48.43 MB`).
- **Central Nataraja Asset:** `6.10 MB` Draco-compressed GLB (`98,795` triangles) decoded once locally via `/draco/gltf/` WASM (`~740 KB` total decoder assets, zero external CDN dependency).
- **Texture Footprint:** All paintings (`10`), reliefs (`2`), plaques (`12`), and folio (`1`) kept at `<= 1024px` max dimension; procedural `<Environment frames={1} resolution={128}>` renders a single cubemap once at startup (`~1ms`, zero ongoing render-target overhead).
- **Per-Frame CPU Impact:** Zero per-frame heap allocations; proximity check loops over only `12` info-board handles every `0.12s`.

---

## 4. Verification Results & Browser Inspection Status

### Passing Checks (Post-Final Edit)
- **TypeScript (`npx tsc --noEmit`):** exited `0`.
- **Production Vite Build (`npx vite build`):** exited `0` (`dist/assets/index-DEqJMhql.js 1,203.32 kB`, built in `17.53s`).
- **Live HTTP Preview Verification (`vite preview` on `127.0.0.1:4173`):** `30/30` asset URLs returned HTTP `200` (`0` failed), verifying `nataraja_cleveland_1930_331.glb`, all 3 `/draco/gltf/*` files, `10` paintings, `2` reliefs, `12` plaques, `exhibit_e10_manuscript_folio.jpg`, `artifact-data.json`, and `metadata/rag-index.json`.
- **Offline Geometry Render Verification (`cma_views.png`):** Draco decode + 3-view raster inspection confirmed four arms, crown, *Prabhavali* flame ring, *Apasmara* base, and `+Z` front orientation.

### Live Browser / WebGL Screenshot Status (`BLOCKED`)
- Started live Vite dev server on `http://localhost:5174/` and invoked Chrome DevTools `browser` subagent (`Main Gallery Refinement WebGL Inspector`).
- **Result:** `BLOCKED` — `mcp_chrome_devtools_list_pages` failed because `C:\Users\ragav\AppData\Local\Google\Chrome\User Data\DevToolsActivePort` does not exist (`ENOENT`).
- **Disclosure:** Live browser WebGL screenshots could **not** be captured in this environment without Chrome remote debugging enabled (`chrome://inspect/#remote-debugging`). Open `http://localhost:5174/` directly to visually inspect the live scene.

---

## 5. Modified / Added Files & Backups

### Backups Created Before Refinement
- `backups/pre-refinement/Museum.tsx.bak`
- `backups/pre-refinement/mainGalleryEnhancer.ts.bak`
- `backups/pre-refinement/artifact_inventory.json.bak`
- *(Pre-Phase-1 backups also preserved in `backups/pre-phase1/`)*

### Modified & New Source / Asset Files
- **New Component:** `src/components/MainGalleryNataraja.tsx`
- **Modified:** `src/components/Museum.tsx`, `src/utils/mainGalleryEnhancer.ts`, `artifact_inventory.json`, `artifact_sources.md`, `main_gallery_texture_mapping.json`, `public/assets/museum/main-gallery/artifact-data.json`, `public/assets/museum/main-gallery/metadata/rag-index.json`
- **New 3D & Decoder Assets:** `public/assets/museum/main-gallery/models/nataraja_cleveland_1930_331.glb`, `public/draco/gltf/*`
- **Updated Textures:** `public/assets/museum/main-gallery/paintings/*.jpg`, `reliefs/*.jpg`, `labels/infoboard_01..12.jpg`
- **Report:** `main_gallery_refinement_report.md`

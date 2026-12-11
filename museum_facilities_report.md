# Phase 6 Report — Museum Facilities & Visitor Services Enhancement

## 1. Overview & Strict Preservation Summary

Phase 6 enhances the **Visitor Facilities Pavilion (`mod_museum_facilities`)** and campus visitor services of the Virtual Museum without rebuilding or altering the existing 3D architecture:

- **Original GLB Unchanged**: `public/models/complete_museum.glb` remains untouched (`50,783,380` bytes, mtime `2026-12-05T16:19:51.999Z`).
- **Zero New 3D GLB Models Added**: Reused existing `mod_museum_facilities` geometry (`mapboard`, `dirboard`, `rates`, `menuboard`, `tactile`, `signs`, `screen`, `leather`, `fabric`, `fabric2`, `bk0..bk4`) plus verified exterior service locations (`ext_ticket_west`, `ext_ticket_east`, `ext_promenade_south`, `ext_gate_arch`).
- **Pre-Edit Backups Created**: `backups/pre-phase6/` holds copies of `App.css.bak`, `App.tsx.bak`, `ATTRIBUTION.md.bak`, `Museum.tsx.bak`, `navigationGraph.ts.bak`, and `NavigationPanel.tsx.bak`.
- **Phases 1–5 Intact**: Existing walkthrough (`PlayerControls.tsx`), collision (`collisionSystem.ts`), indoor A* navigation graph, Natural History, National Art Gallery, Digital Experience, Archaeology & Bronze, and Main Gallery modules were preserved cleanly.

---

## 2. GLB Scene Inspection Findings (`mod_museum_facilities`)

- **Module Origin & World Bounds**: `[-51.4, -0.1, 32.25] .. [-4.6, 6.5, 63.75]` (`60` scene nodes inspected via `complete_museum.glb`).
- **Upgraded Display Boards (`<= 512 px` bilingual WebP textures, `flipY = false`)**:
  - `mapboard` (`[-37.3, 0.77, 38.83] .. [-32.8, 3.13, 40.34]`, 4 tris) -> `/assets/museum/museum-facilities/boards/mapboard.webp` (`512x277`, `15,768 B`)
  - `dirboard` (`[-23.4, 1.2, 38.83] .. [-21.0, 3.0, 38.83]`, 2 tris) -> `/assets/museum/museum-facilities/boards/dirboard.webp` (`512x384`, `22,014 B`)
  - `rates` (`[-22.55, 1.5, 58.67] .. [-21.05, 2.5, 58.67]`, 2 tris) -> `/assets/museum/museum-facilities/boards/rates.webp` (`512x341`, `16,448 B`)
  - `menuboard` (`[-5.08, 2.35, 44.05] .. [-5.08, 4.05, 47.45]`, 2 tris) -> `/assets/museum/museum-facilities/boards/menuboard.webp` (`512x256`, `13,954 B`)
- **Additional Clickable In-Scene Surfaces**: `tactile` (`[-39.77, 0.0, 32.35] .. [-26.2, 0.52, 58.25]`), `signs`, `screen`, `leather`, `fabric`, `fabric2`, and `bk0..bk4`.
- **Accessibility & Terrain Observation**: Facilities (`y = 0.0 m`), National Art Gallery (`y = 0.0 m`), and Natural History Gallery (`y = 0.0 m`) sit at ground level, while the Main Gallery front approach (`ext_b1_steps`, `y = 0.24 -> 1.0 -> 0.0 m`) includes exterior stairs without a ramp or lift modeled in the GLB.

---

## 3. Five Visitor-Service Zones & Transparency Classification

All `16` documented entries across **5 Zones** and **8 Categories** (`Visitor Information`, `Ticketing`, `Restrooms`, `Drinking Water`, `Seating`, `Accessibility`, `Safety`, `Emergency`) support English and Tamil (`src/data/museumFacilities.ts`, `museum_facility_data.json`, and `public/assets/museum/museum-facilities/metadata/rag-index.json`):

| Facility ID | Zone | Category | Physical Presence | Navigable (`A*` Dest ID) | Verified Coordinates |
|---|---|---|---|---|---|
| `fac_reception_hub` | 1. Reception | Visitor Information | `verified_in_glb` | Yes (`dest-visitor-reception`) | `[-29.0, 0.0, 42.0]` |
| `fac_gallery_directory` | 1. Reception | Visitor Information | `verified_in_glb` | Yes (`dest-visitor-reception`) | `[-22.2, 0.0, 42.0]` |
| `fac_ticket_plaza` | 2. Ticketing | Ticketing | `verified_in_glb` | Yes (`dest-ticket-west` / `dest-ticket-east`) | `[-6.0, 0.12, 76.2]` |
| `fac_rates_advisory` | 2. Ticketing | Ticketing | `verified_in_glb` | Yes (`dest-facilities-rates`) | `[-22.0, 0.0, 54.0]` |
| `fac_restrooms_pavilion` | 3. Amenities | Restrooms | `verified_in_glb` | Yes (`dest-restrooms-facilities`) | `[-29.0, 0.0, 46.5]` |
| `fac_cafe_refreshments` | 3. Amenities | Seating | `verified_in_glb` | Yes (`dest-museum-cafe`) | `[-12.0, 0.0, 45.8]` |
| `fac_bookshop_wing` | 3. Amenities | Visitor Information | `verified_in_glb` | Yes (`dest-museum-bookshop`) | `[-44.5, 0.0, 46.5]` |
| `fac_lounge_seating` | 3. Amenities | Seating | `verified_in_glb` | Yes (`dest-accessible-tactile`) | `[-29.0, 0.0, 46.5]` |
| `fac_courtyard_benches` | 3. Amenities | Seating | `verified_in_glb` | Yes (`dest-courtyard-seating`) | `[0.0, 0.24, 62.0]` |
| `fac_drinking_water` | 3. Amenities | Drinking Water | `unavailable_in_model` | No (Info-Only) | `null` |
| `fac_cloakroom_parking` | 3. Amenities | Visitor Information | `unavailable_in_model` | No (Info-Only) | `null` |
| `fac_tactile_route` | 4. Accessibility | Accessibility | `verified_in_glb` | Yes (`dest-accessible-tactile`) | `[-29.0, 0.0, 46.5]` |
| `fac_lifts_accessible_wc` | 4. Accessibility | Accessibility | `unavailable_in_model` | No (Info-Only) | `null` |
| `fac_pavilion_exits` | 5. Safety | Safety | `verified_in_glb` | Yes (`dest-fac-north-exit` / `dest-fac-south-exit`) | `[-29.0, 0.0, 39.2]` |
| `fac_main_gate_exit` | 5. Safety | Emergency | `verified_in_glb` | Yes (`dest-main-exit`) | `[0.0, 0.24, 85.0]` |
| `fac_first_aid_safety_rules` | 5. Safety | Emergency | `unavailable_in_model` | No (Info-Only) | `null` |

### Non-Invention & Time-Sensitive Advisory Policy
- Ticket pricing, camera charges, holiday closures, visiting hours, and emergency helpline numbers are **not fabricated**. Time-sensitive notices explicitly direct visitors to `https://govtmuseumchennai.org`.
- Unmodeled items (Drinking Water, Cloakroom/Lockers, Visitor Parking, Passenger Lift/Elevator, Accessible Restroom Stall, Dedicated First-Aid Room) are labeled **Unavailable in 3D Model (Information-Only)** with navigation disabled.

---

## 4. UI, Indoor Navigation & AI Integration Files

- `src/navigation/navigationGraph.ts` — Registered 6 additional facility destinations (`dest-visitor-reception`, `dest-facilities-rates`, `dest-accessible-tactile`, `dest-courtyard-seating`, `dest-fac-north-exit`, `dest-fac-south-exit`) reusing verified existing `fac_*` and `ext_*` nodes without adding fictional coordinates.
- `src/data/museumFacilities.ts` — Strongly typed bilingual (`English` / `தமிழ்`) dataset (`FACILITY_ZONES`, `MUSEUM_FACILITIES`, `getFacilityById`).
- `src/components/MuseumFacilitiesGallery.tsx` — Lazy-activated (`camera.position.x < -2.0 && camera.position.z > 20.0 && camera.position.z < 70.0`) R3F component enhancing the 4 board materials and tagging `userData.facilityId` on `mod_museum_facilities` meshes with clean disposal.
- `src/components/MuseumFacilityModal.tsx` — Bilingual detail modal displaying availability status, verified board preview, official policy callout, quick gallery links, Previous/Next switching, AI Assistant Hub bridge, and `Navigate Here in 3D` integration.
- `src/components/MuseumFacilityDirectory.tsx` — Searchable & filterable 5-Zone directory with bilingual switch and Info-Only vs. Navigable badges.
- `src/components/NavigationPanel.tsx`, `src/components/Museum.tsx`, `src/App.tsx`, `src/App.css` — Wired `Facilities` HUD pill button, 3D click picking, shared `handleNavigateFromHub`, pointer-lock/movement pause, and styling.
- Deliverables & Metadata:
  - `museum_facility_data.json` & `public/assets/museum/museum-facilities/metadata/museum_facility_data.json`
  - `public/assets/museum/museum-facilities/metadata/rag-index.json`
  - `museum_facilities_inventory.json`
  - `museum_facility_sources.md`
  - `public/assets/museum/ATTRIBUTION.md` (Section 6 appended)

---

## 5. Verification Results

1. **TypeScript & Vite Production Build (`npx tsc --noEmit` + `npx vite build`)**:
   - **PASS** (`0` TypeScript errors, `650 modules transformed`, `✓ built in 15.29s`).
2. **A\* Navigation Route Verification (`verify_phase6.mjs` via `esbuild` + real `museumNavGraph.findShortestPath`)**:
   - **PASS** — `48 / 48` shortest-path queries succeeded (`12` unique facility destination IDs tested from `Main Gate`, `Main Gallery`, `Natural History`, and `National Art`).
3. **Production Dist Asset & Regression Check**:
   - **PASS** — Verified `dist/index.html`, all `4` WebP boards, both Phase 6 metadata JSONs, unmodified `public/models/complete_museum.glb` (`50,783,380` B), and Phases 1–5 component files.
4. **Live Browser / WebGL QA (`mcp_chrome_devtools_list_pages` via `browser` subagent)**:
   - **BLOCKED** — Chrome remote debugging port is unavailable in this environment (`ENOENT: no such file or directory, open 'C:\Users\ragav\AppData\Local\Google\Chrome\User Data\DevToolsActivePort'`). Live WebGL interaction and in-browser screenshots could not be captured; visual board alignment inside live WebGL awaits user verification in Chrome.

# Complete Museum Model Audit & Visual Inspection Report

**Target Asset:** `public/models/complete_museum.glb` (48.43 MB)  
**Curatorial Reference:** Government Museum, Chennai (Egmore Campus)  
**Audit Date:** 2026-12-07  
**Companion Deliverables:** [`artifact_inventory.json`](./artifact_inventory.json) · [`gallery_exhibit_plan.md`](./gallery_exhibit_plan.md)

> **Non-Destructive Guarantee:** `complete_museum.glb`, the first-person walkthrough (`src/`), and the indoor navigation system were **not modified** during this audit. All unknown historical identities are strictly marked `UNKNOWN` (`D. Verify`) without guessing from mesh names.

---

## 1. Executive Summary & Asset Metrics

Full scene-graph inspection of `public/models/complete_museum.glb` recorded:
- **Scene Nodes:** `1,514` across 8 top-level modules (`mod_museum_exterior`, `mod_main_gallery`, `mod_archaeology_bronze_gallery`, `mod_digital_experience`, `mod_natural_history`, `mod_national_art_gallery`, `mod_cultural_heritage`, `mod_museum_facilities`)
- **Meshes / Geometry:** `746` unique meshes (`649,632` total triangles across scene nodes)
- **Materials & Textures:** `425` materials, `264` embedded images (`211` JPEG, `53` PNG)
- **Lighting:** `147` `KHR_lights_punctual` lights (`32` point, `115` spot)
- **World Bounding Box:** `[-210.0, -0.3, -210.0]` to `[210.0, 34.856, 210.0]` m

### Visual Inspection Methodology
Automated live headless Chrome screenshots via `chrome_devtools` could not be captured due to a local `DevToolsActivePort` launch error (`ENOENT`). To ensure visual truth rather than relying solely on mesh/material names, embedded GLB textures were extracted directly and inspected pixel-by-pixel (`art_palace.jpg`, `info_label_blank.jpg`, `stone_relief_panel.jpg`, `Painting_Classical_01_MughalGardenPavilion.jpg`, `Folk_MadhubaniPainting.jpg`, `Board_earth.jpg`, `InfoPanel_Atlas.jpg`, `sign_b1_plate.jpg`, `manuscript_page.jpg`), combined with triangle counts, UV/texture presence, bounding dimensions, and scene hierarchy inspection.

### Audit Classification Summary (`1,050` Inventory Entries)

| Gallery / Module | Total Entries | A. Keep | B. Improve | C. Replace | D. Verify (`UNKNOWN`) | Duplicated Entries |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Main Gallery** (`mod_main_gallery`) | 161 | 116 | 0 | 25 | 20 | 122 |
| **2. Archaeology and Bronze Gallery** (`mod_archaeology_bronze_gallery`) | 30 | 18 | 0 | 4 | 8 | 0 |
| **3. Digital Experience Gallery** (`mod_digital_experience`) | 251 | 209 | 38 | 4 | 0 | 130 |
| **4. Natural History Gallery** (`mod_natural_history`) | 367 | 231 | 94 | 32 | 10 | 179 |
| **5. National Art Gallery** (`mod_national_art_gallery`) | 51 | 20 | 0 | 25 | 6 | 0 |
| **6. Cultural Heritage Gallery** (`mod_cultural_heritage`) | 58 | 22 | 7 | 5 | 24 | 0 |
| **7. Museum Facilities** (`mod_museum_facilities`) | 49 | 32 | 17 | 0 | 0 | 0 |
| **8. Exterior Campus** (`mod_museum_exterior`) | 83 | 38 | 39 | 0 | 6 | 0 |
| **TOTAL** | **1,050** | **686 (65.3%)** | **195 (18.6%)** | **95 (9.0%)** | **74 (7.0%)** | **431** |

---

## 2. Systemic Issues Discovered Across the Model

1. **Programmatic Placeholder Textures Revealed by Pixel Inspection:**
   - **Dummy Info Boards (`info_label_blank.jpg`, `Board_earth.jpg`, `InfoPanel_Atlas.jpg`):** Titles are readable (e.g., *"Structure of the Earth"*, *"Textiles and Costume"*), but body copy consists of solid grey horizontal placeholder bars and empty `"Region map"` boxes.
   - **Schematic / Flat Vector Paintings (`Painting_Classical_01_MughalGardenPavilion.jpg`, `Folk_MadhubaniPainting.jpg`, `art_palace.jpg`):** Built from flat vector primitives (circles, ellipses, stripes) rather than real brushstrokes, pigments, or archival artwork scans.
   - **Schematic Reliefs & Manuscripts (`stone_relief_panel.jpg`, `manuscript_page.jpg`):** Reliefs are 2D flat beige vector line diagrams; palm-leaf manuscript text is simulated dashed black/red horizontal strokes.
2. **Material-Merged Exhibit Meshes:**
   - `Archaeology and Bronze Gallery`, `Cultural Heritage Gallery`, sculpture pedestals in `National Art Gallery`, and `Exterior Campus` stone park sculptures combine dozens of unrelated artifacts into single material-grouped meshes (`bronze`, `stone`, `terra`, `copper`, `mann`, etc.). Individual artifacts cannot be positively identified, targeted by raycast/AI-guide RAG metadata, or textured individually without mesh separation.
3. **Untextured Emissive Screens:**
   - In `Digital Experience Gallery`, `299` meshes yield only `3` textured surfaces (`Hall_Shell_0/floor`, `Sign_VR_Zone_13/sign29`, `Sign_Learning_14/sign30`). All `scr_*` screens and tablets rely on flat solid emissive colors.
4. **Curatorial Mismatch in Natural History:**
   - Presence of a North/South American dinosaur (`titan:0#1` + steel support rods + `eggs:0#1`), `dna:0..2#1`, and `earth:0..4#1` dilutes the authentic **Government Museum Chennai (Egmore)** Natural History identity (Marine/Baleen Whale, South Indian fauna, Ariyalur Cretaceous fossils, and Tamil Nadu geology).

---

## 3. Gallery-by-Gallery Visual Inspection Report

### 3.1 Main Gallery (`mod_main_gallery`)
*Meshes: `189` · Triangles: `66,160` · Textured Meshes: `108` · Inventory Entries: `161` (`A: 116`, `B: 0`, `C: 25`, `D: 20`)*

1. **What is already good:**
   - Clean architectural hall structure, rotunda `dais_center` and `plinth_center`, balanced `pendant_1..3` lighting fixtures, benches (`bench_1..2`), and crisp architectural framing around `exhibit_E01`–`exhibit_E12` display cases (`116` structural/case items classified `A. Keep`).
2. **What looks unrealistic:**
   - All `10` wall frames (`wallart_01_west_canvas` – `wallart_10_south_canvas`) cycle through only 3 flat programmatic vector illustrations (`art_palace.jpg`, `art_floral`, `art_folio`) — confirmed synthetic via visual inspection of `art_palace.jpg`.
   - `relief_east_01` and `relief_east_02` display flat 2D beige geometric line diagrams (`stone_relief_panel.jpg`) instead of carved 3D or normal-mapped stone reliefs.
   - All `12` info boards (`infoboard_01_label` – `infoboard_12_label`) display `info_label_blank.jpg` (grey dummy text bars + blank rectangle).
   - `exhibit_E10_obj0` is an untextured blocky object (`UNKNOWN`) inside the multi-item display case.
3. **What should be replaced (`25` `C. Replace`):**
   - `wallart_01_west_canvas` through `wallart_10_south_canvas` (`10` canvases)
   - `relief_east_01`, `relief_east_02` (`2` reliefs)
   - `infoboard_01_label` through `infoboard_12_label` (`12` labels)
   - `exhibit_E10_obj0` (`1` anomalous case object)
4. **What should be retained (`116` `A. Keep` + verify `20` `D. Verify`):**
   - Retain all architectural walls, colonnades, glass vitrines, pedestals, benches, and pendant lights (`A. Keep`).
   - Audit & verify exact subjects for `exhibit_E01_obj0`–`exhibit_E09_obj0`, `exhibit_E10_obj1`–`obj8`, `exhibit_E11_obj0/1`, and `exhibit_E12_obj0` (`20` `D. Verify` / `UNKNOWN`).
5. **What additional artifacts are genuinely necessary:**
   - Authentic **Amaravati limestone relief scans/normals** for `relief_east_01/02`, a verified flagship **Chola bronze** centerpiece (`exhibit_E01_obj0`), real bilingual curatorial text cards for all `12` boards, and unified **Dowleshwaram gold coin / Sangam pottery** labels for `exhibit_E10`.

---

### 3.2 Archaeology and Bronze Gallery (`mod_archaeology_bronze_gallery`)
*Meshes: `30` · Triangles: `103,958` · Textured Meshes: `11` · Inventory Entries: `30` (`A: 18`, `B: 0`, `C: 4`, `D: 8`)*

1. **What is already good:**
   - High geometric detail on the bronze and stone sculpture silhouettes (`bronze` `45,952` tris, `stone` `24,412` tris, `granite` `10,108` tris) and strong exhibition room proportions (`18` architectural/case entries classified `A. Keep`).
2. **What looks unrealistic:**
   - `exit`, `entr`, `panel`, and `title` (`4` meshes) are completely untextured blank panels.
   - All sculptures, coins, copper plates, and pottery are baked into `8` material-merged meshes (`bronze`, `brass`, `copper`, `copperdark`, `gold`, `silver`, `terracotta`, `blackware`), leaving individual historical subjects `UNKNOWN` (`8` `D. Verify`).
3. **What should be replaced (`4` `C. Replace`):**
   - `title`, `panel`, `entr`, and `exit` blank didactic/signage planes with high-resolution gallery signage, dynastic timeline graphics, and lost-wax casting illustrations.
4. **What should be retained (`18` `A. Keep` + separate/verify `8` `D. Verify`):**
   - Retain hall shell, plinths, and showcases (`18` `A. Keep`).
   - Retain underlying `45k`-tri bronze and `24k`-tri stone mesh geometry, splitting merged groups into discrete identifiable icons (`Chola Nataraja`, `Somaskanda`, `Ardhanarisvara`, `Nagapattinam Buddha`, `Tirthankara`, `Amaravati Slabs`, `Adichanallur Black-and-Red Ware`).
5. **What additional artifacts are genuinely necessary:**
   - Discrete **copper-plate grant** inscriptions (`copper` / `copperdark`), individually mounted **Chola/Roman/Pandya coins** (`gold`, `silver`), and per-pedestal curatorial labels so visitors/AI RAG can distinguish each bronze and stone work.

---

### 3.3 Digital Experience Gallery (`mod_digital_experience`)
*Meshes: `299` · Triangles: `29,116` · Textured Meshes: `3` · Inventory Entries: `251` (`A: 209`, `B: 38`, `C: 4`, `D: 0`)*

1. **What is already good:**
   - Clean spatial layout with themed hardware stations (`Central_Information_Station_18`, `Touch_Kiosk_23..28`, `AI_Assistant_Kiosk_29`, `Digital_Guide_Dock_32`, `Hologram_Station_pot_33`, `Touch_Table_3dview_34`, `Wall_Screen_3dview_36`) and clear textured signage on `Sign_VR_Zone_13/sign29` and `Sign_Learning_14/sign30` (`209` `A. Keep` structural/kiosk entries).
2. **What looks unrealistic:**
   - `38` interactive screen and display surfaces (`scr_welcome`, `scr_timeline`, `scr_map`, `scr_kiosk`, `scr_ai`, `scr_3dview*`, `scr_bronze`, `scr_pottery`, `scr_coin`, `scr_learning`, `scr_tablet`, `holo`) have **zero image textures** — rendering only flat solid glowing quads.
   - `4` signs (`Sign_Title_9/sign27`, `Sign_Exit_10/sign28`, `Sign_AI_15/sign31`, `Sign_VR_54/sign40`) are blank untextured emissive panels (`UNKNOWN` content).
3. **What should be replaced (`4` `C. Replace`):**
   - `Sign_Title_9/sign27`, `Sign_Exit_10/sign28`, `Sign_AI_15/sign31`, and `Sign_VR_54/sign40` with designed high-resolution gallery signage matching `sign29`/`sign30`.
4. **What should be retained (`209` `A. Keep` + upgrade `38` `B. Improve`):**
   - Keep all kiosk furniture, floor shell, and existing readable VR/Learning signs (`209` `A. Keep`).
   - Upgrade all `38` `scr_*` / `holo` meshes (`B. Improve`) with rich UI mockups / dynamic HTML Canvas textures showing authentic Chennai bronzes, Amaravati timelines, and campus navigation.
5. **What additional artifacts are genuinely necessary:**
   - Screen UI textures specifically showcasing **Chola bronze casting stages**, **Amaravati stupa architectural diagrams**, and **Arikamedu archaeological trade maps** (digital interpretation only; no physical sculptures needed here).

---

### 3.4 Natural History Gallery (`mod_natural_history`)
*Meshes: `429` · Triangles: `104,660` · Textured Meshes: `165` · Inventory Entries: `367` (`A: 231`, `B: 94`, `C: 32`, `D: 10`)*

1. **What is already good:**
   - Strong hall geometry (`231` `A. Keep` architectural/casework entries), recognizable mammal/skeleton dioramas (`elephant`, `tiger`, `chital`), and a solid mineral/crystal/fossil sub-wing (`geode`, `cl_q1`, `cl_am`, `pyr`, `cl_s0..5`, `amm0..2`, `tri0..3`).
2. **What looks unrealistic:**
   - **Out-of-scope pop-science exhibits:** `titan:0#1` (`12,076` tris Titanosaur) + `titan_rods:0#1` + `eggs:0..1#1`, `dna:0..2#1`, and `earth:0..4#1` do not belong in a Government Museum Chennai heritage gallery.
   - **Placeholder Text Boards (`22` boards, e.g., `Board_earth.jpg`, `info_board_titanosaur`, `info_board_elephant`, `info_board_tiger_sk`):** Contain readable headings over grey dummy text bars.
   - **Low-poly Untextured Fauna:** `fish0..7`, `coral0..2`, `conch0..2`, `dolphin:0#1`, `peacock`, `parrot`, `kf`, `owl` (~`300` tris untextured bodies) look crude up close.
   - **Repeated Duplicates & Unknown Skulls:** `179` duplicated entries (`chital_dio`/`chital_dio2`, scaled `amm0..2` & `tri0..3` copies, paired fish/coral); `sk0..3` (`8` mesh nodes) lack identifiable textures or verified taxonomy (`UNKNOWN`).
3. **What should be replaced (`32` `C. Replace`):**
   - Remove/replace `titan:0#1`, `titan_rods:0#1`, `dna:0..2#1`, `earth:0..4#1`, untextured `fish0..7`, `coral0..2`, and `conch0..2`.
4. **What should be retained (`231` `A. Keep` + upgrade `94` `B. Improve` + verify `10` `D. Verify`):**
   - Retain all showcases, structural architecture, and primary large mammal dioramas (`A. Keep`).
   - Upgrade all `22` specimen boards, mineral shaders (`geode`, quartz, amethyst, pyrite), de-duplicated fossils, `dolphin:0#1`, and avian taxidermy textures (`94` `B. Improve`).
   - Verify and label `sk0..3` skulls and `eggs:0..1#1` (`10` `D. Verify`).
5. **What additional artifacts are genuinely necessary:**
   - **Suspended *Baleen Whale Skeleton*** (Chennai's most famous natural history landmark) replacing the dinosaur, **Ariyalur Cretaceous fossils & Tiruvakkarai petrified wood**, and **Gulf of Mannar marine specimens** (*Indian Chank*, authentic coral/reef fish models).

---

### 3.5 National Art Gallery (`mod_national_art_gallery`)
*Meshes: `51` · Triangles: `30,778` · Textured Meshes: `31` · Inventory Entries: `51` (`A: 20`, `B: 0`, `C: 25`, `D: 6`)*

1. **What is already good:**
   - Refined architectural gallery proportions, ornate/clean picture framing, lighting rhythm, and logical curatorial grouping across Classical, Traditional, and Contemporary wings (`20` `A. Keep` architectural/frame entries).
2. **What looks unrealistic:**
   - **All `24` Paintings (`Painting_Classical_01..08`, `Painting_Traditional_01..08`, `Painting_Contemporary_01..08`):** Visual inspection of `Painting_Classical_01_MughalGardenPavilion.jpg` confirmed that paintings are flat geometric vector drawings (rectangles, ellipses, flat fills) rather than authentic paintings.
   - **`InfoPanels` (`InfoPanel_Atlas.jpg` pattern):** Uses dummy grey text bars and empty `"Region map"` boxes.
   - **Merged Untextured Sculptures (`6` meshes: `chrome`, `bronze`, `corten`, `stone`, `terra`, `blackpol`):** Merged geometry with no textures and `UNKNOWN` subjects (`6` `D. Verify`).
3. **What should be replaced (`25` `C. Replace`):**
   - All `24` synthetic `Painting_*` canvas textures and `InfoPanels`.
4. **What should be retained (`20` `A. Keep` + verify `6` `D. Verify`):**
   - Retain room geometry, ornate/modern frames, lighting, and sculpture plinths (`20` `A. Keep`).
   - Separate and verify the `6` merged sculpture meshes (`chrome`, `bronze`, `corten`, `stone`, `terra`, `blackpol`).
5. **What additional artifacts are genuinely necessary:**
   - High-resolution public-domain / museum-grade reproductions of **Tanjore gold-leaf paintings**, **Raja Ravi Varma & Madras School paintings**, authentic **Mughal/Rajput/Pahari miniatures**, and documented **Cholamandal / Madras Art Movement sculptures** with real artist plaques.

---

### 3.6 Cultural Heritage Gallery (`mod_cultural_heritage`)
*Meshes: `58` · Triangles: `96,932` · Textured Meshes: `19` · Inventory Entries: `58` (`A: 22`, `B: 7`, `C: 5`, `D: 24`)*

1. **What is already good:**
   - Rich variety of display zones covering Indian regional textiles (`tx_kanchi`, `tx_banarasi`, `tx_bandhani`, `tx_ikat`, `tx_phulkari`, `tx_ajrakh`), pottery (`bluepot` with `Pottery_JaipurBlue`), masks, and crafts, housed in clean exhibition architecture (`22` `A. Keep`).
2. **What looks unrealistic:**
   - **Placeholder Didactics (`InfoPanels`, `InfoPlaques`):** Visually confirmed via `InfoPanel_Atlas.jpg` to show grey dummy bars and empty `"Region map"` boxes.
   - **Vector Folk Paintings (`Folk_MadhubaniPainting`, `Folk_WarliPainting`, `Folk_GondPainting`):** Visually confirmed via `Folk_MadhubaniPainting.jpg` as simple geometric illustrations; `manuscript_page.jpg` uses simulated black/red dashes instead of Tamil palm-leaf script.
   - **Low-Res Merged Textiles (`256×256`):** `tx_kanchi`, `tx_banarasi`, `tx_bandhani`, `tx_ikat`, `tx_phulkari`, `tx_ajrakh`, and `bluepot` (`7` `B. Improve`) lack fine weave/zari/glaze detail.
   - **Heavy Material-Merging (`24` `D. Verify`):** `sheesham`, `sand`, `bronze`, `copper`, `bidri`, `silver`, `terra`, `blackpot`, `creampot`, `mann`, `cloth`, `bgold`, `bmaroon`, `bamboo`, `ivory`, `black`, `skin`, `palm`, `mk_blue`, `mk_pink`, `mk_green`, `red`, `white`, `gem` are untextured material clusters whose individual objects remain `UNKNOWN`.
3. **What should be replaced (`5` `C. Replace`):**
   - `InfoPanels`, `InfoPlaques`, `Folk_MadhubaniPainting`, `Folk_WarliPainting`, and `Folk_GondPainting`.
4. **What should be retained (`22` `A. Keep` + improve `7` `B. Improve` + verify `24` `D. Verify`):**
   - Retain all gallery architecture, display cases, mannequins, and pottery/craft geometry (`22` `A. Keep`).
   - Upgrade `tx_*` and `bluepot` to `1024px+` PBR textile/ceramic maps (`7` `B. Improve`), and split + texture the `24` material-merged craft/palm-leaf/mask meshes (`24` `D. Verify`).
5. **What additional artifacts are genuinely necessary:**
   - Macro-textured **Kanchipuram Zari & Banarasi Brocade weaves**, authentic **Tamil *Olai Chuvadi* (palm-leaf manuscript)** photography, **Thanjavur Art Plate & Swamimalai/Nachiyarkoil lamp labels**, and a true **Indian Craft Atlas infographic**.

---

### 3.7 Museum Facilities (`mod_museum_facilities`)
*Meshes: `49` · Triangles: `70,338` · Textured Meshes: `15` · Inventory Entries: `49` (`A: 32`, `B: 17`, `C: 0`, `D: 0`)*

1. **What is already good:**
   - Clear visitor-facing signage (`signs`, `rates`, `mapboard`, `dirboard`, `menuboard`) and clean interior architectural finishes (`floorA/B`, `wood`, `plaster`, `wallstone`, `stone`, `ceiling`, `terracotta`, `granite`, `bronze` — `32` `A. Keep`).
2. **What looks unrealistic:**
   - Bookshop/souvenir/lounge props (`bk0..4`, `cloth0..3`, `screen`, `leafA/B/C`, `fabric`, `fabric2`, `blackware`, `terracotta`, `soil` — `17` `B. Improve`) are untextured solid-colored geometry.
   - No dedicated modeled restroom fixtures/stalls exist despite wayfinding/navigation targets referencing restrooms.
3. **What should be replaced (`0` `C. Replace`):**
   - No full replacements required; assets are structurally sound and merely need material/texture upgrades.
4. **What should be retained (`32` `A. Keep` + improve `17` `B. Improve`):**
   - Retain all structural lobby, ticketing counter, café, bookshop shelving, and existing textured wayfinding boards (`32` `A. Keep`); apply texture maps to the `17` untextured prop meshes (`B. Improve`).
5. **What additional artifacts are genuinely necessary:**
   - Real **Chennai Museum publication cover textures** for bookshop books (`bk0..4`), schedule graphics for `screen`, and modeled interior restroom cubicles/fixtures if visitors walk directly into restroom zones.

---

### 3.8 Exterior Campus (`mod_museum_exterior`)
*Meshes: `83` · Triangles: `147,690` · Textured Meshes: `29` · Inventory Entries: `83` (`A: 38`, `B: 39`, `C: 0`, `D: 6`)*

1. **What is already good:**
   - Recognizable Indo-Saracenic architectural character (`Building1_Main_Museum`, `Building2_Art_Sculpture_Gallery`, `Building3_Natural_History_Museum`), crisp green-and-gold signage (`sign_b1_plate.jpg` verified readable: `"MAIN MUSEUM BUILDING"`), `Main_Visitor_Gate`, `Ticket_Offices`, granite pathways, and perimeter boundary (`38` `A. Keep`).
2. **What looks unrealistic:**
   - Several exterior building material layers, stained glass, red brick/sandstone trim, and low-poly landscaping elements (`39` `B. Improve`, e.g., `Gardens_Trees_Planting__foliage_*`, `flower_*`, `Building*__glass/red_brick/sandstone/cream`) use flat or low-detail shaders/geometry.
   - `6` open-air stone park meshes (`Sculptures_Stone_Elements__granite`, `bronze`, `buff_stone`, `granite_dark`, `gold`, `stone_grey`) are untextured and material-merged (`UNKNOWN` individual sculptures — `6` `D. Verify`).
3. **What should be replaced (`0` `C. Replace`):**
   - No campus structures need full replacement; existing Indo-Saracenic massing is strong.
4. **What should be retained (`38` `A. Keep` + improve `39` `B. Improve` + verify `6` `D. Verify`):**
   - Retain campus layout, gate, ticketing booths, pathways, courtyard fountain, and building massing (`38` `A. Keep`).
   - Upgrade exterior brick/sandstone PBR roughness/normal detail and tree foliage textures (`39` `B. Improve`), and separate/verify the `6` merged open-air sculpture groups (`D. Verify`).
5. **What additional artifacts are genuinely necessary:**
   - Weather-worn stone PBR shaders and bilingual ground plaques for the **Open-Air Sculpture Park** (identifying specific Pallava/Chola stone pillars, Nandi, and steles on the Egmore lawn).

---

## 4. Recommended Implementation Roadmap (Awaiting User Approval)

Once approved, remediation can proceed cleanly in 4 non-destructive phases without breaking `IndoorNavigation` or `PlayerControls`:

1. **Phase A — Texture-Only Quick Wins (Zero Geometry Change):**
   - Replace all `info_label_blank`, `Board_*`, `InfoPanels`, `InfoPlaques`, `manuscript_page`, `sign27/28/31/40`, `Painting_*` (24 slots), `Folk_*` (3 slots), `wallart_*` (10 slots), `relief_east_01/02`, and `Digital Experience` screen textures (`38` `scr_*` quads) via GLB texture replacement or runtime React Three Fiber texture overrides.
2. **Phase B — Out-of-Scope Asset Removal & Replacement (`Natural History`):**
   - Swap `titan:0#1` / `titan_rods` / `eggs` / `dna` / `earth` for a suspended **Baleen Whale Skeleton** and **Ariyalur Fossil** display; upgrade low-poly marine/avian meshes.
3. **Phase C — Mesh Separation & Curatorial Tagging (`D. Verify` → Named Exhibits):**
   - Unmerge `Archaeology & Bronze` (`8` material groups), `Cultural Heritage` (`24` material groups), `National Art` (`6` sculpture groups), `Main Gallery` (`exhibit_E01..E12`), and `Exterior Sculpture Park` (`6` groups) in Blender so every single artifact has its own mesh node, exact identity, and RAG metadata ID.
4. **Phase D — Exterior PBR & Museum Facilities Polish:**
   - Upgrade campus Indo-Saracenic brick/sandstone/foliage textures (`39` exterior items) and bookshop/lounge props (`17` facilities items).

---

*End of Audit Report — Ready for Review and Approval.*

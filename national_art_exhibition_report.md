# Phase 4 — National Art Gallery Enhancement Report

**Date:** 2026-12-09  
**Target Module:** `mod_national_art_gallery` (`public/models/complete_museum.glb` unchanged)  
**Architecture Strategy:** Lightweight 2D Open-Access Artworks Reusing All Existing GLB Frames + Crisp Interactive Title Plaques + Bilingual AI/RAG Readiness (`0` new GLB models added)

---

## 1. Existing Gallery Inspection & Reused Scene Architecture

Inspecting `mod_national_art_gallery` (`88` scene nodes spanning `x: -57.65..-45.05`, `z: -26.60..+16.60`, `y: 0..5.20`, divided into three architectural halls centered at `-51.35, 0, -5`) confirmed:

- **`24` Existing Framed Canvas Meshes Reused 1:1:** Eight frames each across North Classical Hall (`Painting_Classical_01`–`08`, `z: +2..+16.6`), Central Traditional Hall (`Painting_Traditional_01`–`08`, `z: -12..+2`), and South Contemporary Hall (`Painting_Contemporary_01`–`08`, `z: -26.6..-12`). All 24 meshes use flat top-down GLTF UVs (`uv0 = [0,1]` bottom to `uv2 = [1,0]` top -> `flipY = false`).
- **`24` Existing Title Plaque Slots (`InfoPanels`):** One `0.30 m x 0.22 m` bronze/steel wall plaque beside every framed painting at `y = 1.24..1.46`, mapped 1:1 via vertex centroids and inward hall normals (`maxDist = 1.65 m` across `24/24` unique paintings).
- **Clear Walkways & Doorways:** Existing benches, pedestals, glazed cases, `Sign_*` hall banners, and doorway connectors remain 100% unobstructed (`0` extra pedestals or bulky 3D meshes added).

---

## 2. Five Exhibition Zones & Artwork Count (`24` Exhibits Total)

| Exhibition Zone | Artworks | Representative Works & Attribution Basis |
| :--- | :---: | :--- |
| **Zone 1: Traditional Indian Painting** | `5` | `nag_tanjore_001` (Thanjavur School Krishna, `CC BY-SA 3.0`), `nag_mysore_001` (Mysore Palace Traditional Painting, `CC BY 4.0`), `nag_madhubani_001` (Mithila Madhubani Elephant, `CC0`), `nag_pattachitra_001` (Odisha Raghurajpur Pattachitra Scroll, `CC BY-SA 4.0`), `nag_kalamkari_001` (Late 18th-c. Coromandel Kalamkari Tree of Life, `Public domain`) |
| **Zone 2: Indian Miniature Painting** | `5` | `nag_miniature_mughal_001` (*A Feast for Babur* by Basavana, c. 1589, CMA `2013.300`, `CC0 1.0`), `nag_miniature_rajput_001` (*Maharana Jagat Singh II Hunting* by Jugarsi, Mewar 1747, CMA `1998.102`, `CC0 1.0`), `nag_miniature_pahari_001` (*Krishna Awaiting Radha*, Pahari c. 1750–60, CMA `1936.685`, `CC0 1.0`), `nag_miniature_deccan_001` (*A Prince Riding a Composite Elephant*, Golconda c. 1590, CMA `2013.282`, `CC0 1.0`), `nag_miniature_rajasthani_001` (*Shri Raga, from a Ragamala*, c. 1695, CMA `1931.451`, `CC0 1.0`) |
| **Zone 3: Famous Indian Artists** | `5` | `nag_artist_ravi_varma_001` (Raja Ravi Varma, *Damayanti Vanavasa*, 1894, `Public domain`), `nag_artist_amrita_shergil_001` (Amrita Sher-Gil with *South Indian Villagers Going to Market*, 1937 archival studio photo, `Public domain`), `nag_artist_abanindranath_001` (Abanindranath Tagore, *The Victory of Buddha*, 1914, `Public domain`), `nag_artist_jamini_roy_001` (Jamini Roy, *Untitled (Seated Cat)*, `CC BY-SA 2.0`), `nag_artist_nandalal_bose_001` (Nandalal Bose, *Untitled Brush Study ('To M. Patel')*, `CC BY-SA 2.0`) |
| **Zone 4: Modern & Contemporary Indian Art** | `4` | `nag_modern_bengal_001` (Gaganendranath Tagore, *Meeting at the Staircase*, c. 1920–25, `Public domain`), `nag_modern_rabindranath_001` (Rabindranath Tagore, *A Human Face*, c. 1930s, `Public domain`), `nag_modern_venkatappa_001` (K. Venkatappa, *Burning of Lanka*, 1914, `Public domain`), `nag_modern_pag_001` (*Progressive Artists' Group & Contemporary Indian Visual Art*, curatorial historiography synthesis panel, `CC BY 4.0`) |
| **Zone 5: Indian Sculpture & Artistic Heritage** | `5` | `nag_sculpture_bronze_001` (*Shiva and Parvati*, Chola bronze c. 1020–40, CMA `1961.94`, `CC0 1.0`), `nag_sculpture_stone_001` (*Bodhisattva Lokeshvara*, Pala stone late 1000s, CMA `1991.155`, `CC0 1.0`), `nag_heritage_ajanta_001` (*Bodhisattva Padmapani*, Ajanta Cave 1 mural c. 450–490 CE, `Public domain`), `nag_heritage_temple_001` (*Brihadishvara Temple Vimana Walls*, 1858 Tripe plate, CMA `2020.210`, `CC0 1.0`), `nag_heritage_materials_001` (*Traditional Indian Painting Materials, Pigments & Techniques* diagram, `CC BY 4.0`) |

---

## 3. Image Optimization, Aspect Preservation & Title Plaques

- **Zero Stretching inside Fixed GLB Frames:** Because each existing `Painting_*` canvas frame has its own aspect ratio (`1.30x1.70`, `2.40x1.50`, `1.90x1.40`, `1.50x1.50`, `1.40x1.10`, etc.), all `24` wall display thumbnails (`<= 512 px` `_thumb.webp`) are cleanly fitted onto an archival cream passe-partout mat (`rgb(235, 227, 210)`) with a subtle antique-gold hairline border matching each slot's exact width/height ratio—zero distortion or cropping of the painting composition. Full `1024 px` `.webp` artworks opened in the detail modal preserve original un-matted aspect ratios.
- **Asset Size Reduction Across All 24 Exhibits:**
  - **Source museum scans & baseline total:** `14.18 MB`
  - **Lazy Modal Full Resolution (`<= 1024 px` `.webp`):** **`3.71 MB`** total across all `24` exhibits (fetched lazily only when a user opens an artwork modal via `<img loading="lazy" />`).
  - **Lazy 3D Wall Canvas Thumbnails (`<= 512 px` `_thumb.webp`):** **`0.548 MB`** total across all `24` framed canvases (loaded only when the visitor enters/approaches Building 2 West `x < -30`).
- **Crisp Title Plaques (`24` `_plaque.webp` files):** Rendered at `320 x 234` WebP (`Artwork Title`, `Artist / Artistic Tradition`, `Approximate Period`) and mounted `+0.005 m` along each `InfoPanels` normal.

---

## 4. Interactive Modal, Bilingual Content & RAG Readiness

- **Interactive Exhibition UI:** Clicking any of the `24` framed artworks or `24` wall plaques in [`src/components/NationalArtGallery.tsx`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/NationalArtGallery.tsx) / [`src/components/Museum.tsx`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/Museum.tsx) (or clicking **NG Exhibits** in [`src/components/NavigationPanel.tsx`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/NavigationPanel.tsx)) releases pointer lock, pauses movement cleanly in [`src/App.tsx`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/App.tsx), opens [`src/components/NationalArtExhibitModal.tsx`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/components/NationalArtExhibitModal.tsx) with bilingual English & Tamil titles and descriptions, technique, cultural significance, curated highlights, source/licence links, Zone switcher, Related Artworks, and Previous/Next navigation, and restores walkthrough controls on close.
- **Structured Metadata & RAG Index Files:**
  - [`public/assets/museum/national-art-gallery/metadata/artifact-data.json`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/public/assets/museum/national-art-gallery/metadata/artifact-data.json) (`97,083` B)
  - [`public/assets/museum/national-art-gallery/metadata/rag-index.json`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/public/assets/museum/national-art-gallery/metadata/rag-index.json) (`91,082` B — indexed for questions on Tanjore painting, Mughal vs. Rajput/Pahari/Deccan/Rajasthani miniatures, Raja Ravi Varma, Bengal School characteristics, traditional painting pigments & materials, Chola bronze importance, and tradition filtering)
  - [`src/data/nationalArtExhibits.ts`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/src/data/nationalArtExhibits.ts)
  - [`national_art_exhibit_inventory.json`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/national_art_exhibit_inventory.json) (`25,592` B) & [`national_art_sources.md`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/national_art_sources.md) (`8,834` B)
  - Updated [`public/assets/museum/ATTRIBUTION.md`](file:///c:/Users/ragav/OneDrive/Desktop/virtual_museum/public/assets/museum/ATTRIBUTION.md) (added Section 5 covering all 24 exhibits).

---

## 5. Verification, Testing & Known Limitations

1. **TypeScript & Vite Production Build:**
   - `npx tsc --noEmit` and `npx vite build` exited `0` (`639` modules transformed -> `dist/index.html` `0.75 kB`, `dist/assets/index-Du10iWxl.css` `22.93 kB`, `dist/assets/index-RuMN5h6n.js` `1,400.62 kB`, built in `23.05s`).
2. **Production Preview HTTP Verification (`vite preview` on `http://127.0.0.1:4183`):**
   - Passed **`76/76` routes returned `HTTP 200`** with `0` failures (`/`, all `24` full `.webp`, all `24` `_thumb.webp`, all `24` `_plaque.webp`, `artifact-data.json`, `rag-index.json`, and `ATTRIBUTION.md`).
3. **Preservation / Regression Check:**
   - Verified `complete_museum.glb` (`50,783,380` B), `MainGalleryNataraja.tsx` (`4,673` B), `GalleryApprovedArtifacts.tsx` (`17,099` B), `NaturalHistoryGallery.tsx` (`8,336` B), and `navigationGraph.ts` (`30,430` B) remained untouched.
   - Pre-Phase 4 backups preserved in `backups/pre-phase4/` (`App.css.bak`, `App.tsx.bak`, `ATTRIBUTION.md.bak`, `Museum.tsx.bak`, `NavigationPanel.tsx.bak`).
4. **Known Limitation — Automated Live Browser QA (`BLOCKED`) & Copyright Historiography:**
   - **Browser DevTools QA:** Chrome DevTools MCP (`mcp_chrome_devtools_list_pages`) was **blocked** (`ENOENT: DevToolsActivePort`), so automated live modal clicking, Previous/Next traversal, pointer-lock release/restore, and in-engine 3D visual placement inside Chrome could not be executed automatically in this session. Artwork visual contact sheets (`nag_artworks_sheet.png`) and title plaques (`nag_*_plaque.webp`) were visually verified prior to bundling; run `npm run dev` with Chrome WebGL enabled (or enable `chrome://inspect/#remote-debugging`) to verify live 3D visual placement and modal interaction in the browser.
   - **Copyright Boundary on Post-Independence Artists:** Post-1950 canvases by Progressive Artists' Group members still under statutory copyright were intentionally not reproduced without permission; `nag_modern_pag_001` provides a factual historiography overview panel alongside public-domain precursors (Gaganendranath Tagore, Rabindranath Tagore, K. Venkatappa).

# Phase 7 Report — Archaeology & Bronze and Cultural Heritage 2D Enhancement

## 1. Exhibit Titles, Gallery Assignments & Verified 3D Wall Placements

Zero new 3D models or GLB/GLTF/OBJ/FBX assets were created or imported. Both galleries received two curated high-resolution 2D photographic museum displays mounted flush on verified clear wall bays/frames:

1. **Archaeology & Bronze Gallery (`mod_archaeology_bronze_gallery`)** — *Existing 4 3D exhibits (`arch_nataraja_001`, `arch_somaskanda_001`, `arch_buddha_001`, `arch_pottery_001`) preserved untouched*
   - **`arch_coins_2d_001`**: **Ancient Indian Coins and Numismatics (Kushan Gold Dinar of Huvishka)** (`பண்டைய இந்திய நாணயவியல் — குஷான மன்னர் ஹுவிஷ்கரின் தங்க தினாரா நாணயம்`)
     - Wall placement: South Wall Clear Bay (`[21.0, 1.95, -50.25]`, `rotationY = π`, `1.68 m × 0.84 m`), directly above/behind the coin vitrine aisle (`arc_south_aisle`).
   - **`arch_casting_2d_001`**: **Traditional Lost-Wax Bronze Casting (*Madhuchishta Vidhana*)** (`பாரம்பரிய மெழுகு இழப்பு வெண்கல வார்ப்பு முறை`)
     - Wall placement: North Wall Existing Framed Panel Bay `#16` (`[22.65, 1.48, -74.08]`, `rotationY = 0`, `1.20 m × 0.80 m`), facing South into the central bronze promenade.

2. **Cultural Heritage Gallery (`mod_cultural_heritage`)** — *Existing 2 3D exhibits (`cult_mahabalipuram_wall_001`, `cult_simma_yazhi_001`) preserved untouched*
   - **`cult_temple_arch_2d_001`**: **South Indian Dravida Temple Architecture (Madurai Meenakshi Gopuram)** (`தென்னிந்திய திராவிடக் கோயில் கட்டிடக்கலை — மதுரை மீனாட்சியம்மன் கோபுரம்`)
     - Wall placement: East Wall Clear Bay (`[83.30, 1.92, 7.0]`, `rotationY = -π/2`, `1.14 m × 1.52 m`).
   - **`cult_craftsmanship_2d_001`**: **Traditional South Indian Stone Craftsmanship (Airavatesvara Temple Pillar, Darasuram)** (`பாரம்பரியத் தென்னிந்தியக் கற்சிற்பக் கலை — தாராசுரம் ஐராவதேஸ்வரர் கோயில் தூண்`)
     - Wall placement: West Wall Clear Bay (`[71.46, 1.90, 7.0]`, `rotationY = π/2`, `1.56 m × 1.04 m`).

---

## 2. Selected Authentic Photographs, Creators & Licences

| Exhibit ID | Source Image Title | Creator / Institution | Licence | Original Source URL |
|---|---|---|---|---|
| `arch_coins_2d_001` | *Coin (c. 106–149 CE, Mathura, Kushan period — Obverse & Reverse)* | The Cleveland Museum of Art (Anonymous Gift, Acc. `1999.227`) | `CC0 1.0` | https://clevelandart.org/art/1999.227 |
| `arch_casting_2d_001` | *Panchaloha-Lost-wax casting-Swamimalai-WUS-03162.jpg* | Rainer Halama (Wikimedia Commons) | `CC BY-SA 4.0` | https://commons.wikimedia.org/wiki/File:Panchaloha-Lost-wax_casting-Swamimalai-WUS-03162.jpg |
| `cult_temple_arch_2d_001` | *Gopurams of the Madurai Meenakshi Temple, Madurai, Tamil Nadu, India (2010).jpg* | Maitreyo Bhattacharjee (Wikimedia Commons) | `CC BY-SA 4.0` | https://commons.wikimedia.org/wiki/File:Gopurams_of_the_Madurai_Meenakshi_Temple,_Madurai,_Tamil_Nadu,_India_(2010).jpg |
| `cult_craftsmanship_2d_001` | *A Dravidian architecture Pillar in Airavatesvara Temple, Darasuram @ Thanjavur district..JPG* | KARTY JazZ (Wikimedia Commons) | `CC BY-SA 4.0` | https://commons.wikimedia.org/wiki/File:A_Dravidian_architecture_Pillar_in_Airavatesvara_Temple,_Darasuram_@_Thanjavur_district..JPG |

*(Visual inspection caught a photographer corner watermark on an initial Brihadisvara candidate, which was rejected and replaced with the clean `Madurai Meenakshi Gopuram` photograph above.)*

---

## 3. Image Optimization & Performance Footprint

- Gallery wall panels load only `<= 512 px` WebP thumbnails lazily when the visitor approaches each wing; full `<= 1400 px` WebPs load only on demand when opening the detail modal.

| Exhibit ID | Raw Dimensions & Size | Optimized Full WebP | Gallery Thumb WebP | Wall Label WebP |
|---|---|---|---|---|
| `arch_coins_2d_001` | `3400×1704` (`1,936.9 KB`) | `1400×702` (`199,050 B`) | `512×257` (`30,660 B`) | `512×96` (`7,236 B`) |
| `arch_casting_2d_001` | `6000×4000` (`13,548.5 KB`) | `1400×933` (`166,684 B`) | `512×341` (`26,802 B`) | `512×96` (`7,264 B`) |
| `cult_temple_arch_2d_001` | `1944×2592` (`1,958.1 KB`) | `1050×1400` (`294,914 B`) | `384×512` (`45,928 B`) | `512×96` (`6,974 B`) |
| `cult_craftsmanship_2d_001` | `2592×1728` (`3,429.1 KB`) | `1400×933` (`260,192 B`) | `512×341` (`42,462 B`) | `512×96` (`7,206 B`) |

- **Total Added Asset Footprint (`dist/assets/museum/.../exhibits/`)**: **`1,095,372 B` (`1,069.7 KB` / `~1.04 MB`)** across all full images, gallery thumbnails, and wall label plates (`145,852 B` thumbnail load + `28,680 B` captions in 3D view).

---

## 4. Bilingual Content, Modal Interaction & RAG Integration

- **English & Tamil Completion**: Full bilingual titles, curatorial descriptions, cultural significance, four verified historical facts per exhibit, and source/licence details across all 4 exhibits.
- **New Files**:
  - `src/data/archaeologyCultural2DExhibits.ts`
  - `src/components/ArchaeologyCultural2DExhibits.tsx`
  - `src/components/ArchaeologyCulturalExhibitModal.tsx`
  - `public/assets/museum/archaeology-bronze/metadata/rag-index.json`
  - `public/assets/museum/cultural-heritage/metadata/rag-index.json`
  - `public/assets/museum/archaeology-bronze/exhibits/*` and `public/assets/museum/cultural-heritage/exhibits/*` (`12` WebP files)
  - `backups/pre-phase7/*`
- **Updated Files**:
  - `src/components/Museum.tsx`, `src/App.tsx`, `src/App.css`, `src/components/digital/DigitalArtifactExplorer.tsx`
  - `public/assets/museum/archaeology-bronze/metadata/artifact-data.json`, `public/assets/museum/cultural-heritage/metadata/artifact-data.json`
  - `public/assets/museum/rag-index.json` (`totalIndexedItems` updated to `43`)
  - `artifact_inventory.json` (`phase7Exhibits2D`), `artifact_sources.md` (Section 6), `public/assets/museum/ATTRIBUTION.md` (Section 7)

---

## 5. Verification Results & Limitations

1. **Original GLB & Six 3D Exhibits Preserved**: `complete_museum.glb` (`50,783,380` B, `2026-12-05T16:19:51.999Z`) and total `public/` 3D asset count (`17` existing files) remain unchanged; `GalleryApprovedArtifacts.tsx` and all six approved 3D exhibits remain unmodified.
2. **TypeScript & Vite Production Build (`npx tsc --noEmit` + `npx vite build`)**: **PASS** (`0` TS errors, `653 modules transformed`, `✓ built in 13.84s`).
3. **Metadata, RAG & Dist Asset Verification (`verify_phase7.mjs`)**: **PASS** — Archaeology (`4` 3D + `2` 2D), Cultural Heritage (`2` 3D + `2` 2D), root RAG (`43` items), gallery RAG files (`2` + `2`), all `12` built WebPs verified in `dist/`, and TS dataset check passed.
4. **Live Browser / WebGL Inspection**: Chrome remote debugging (`mcp_chrome_devtools_list_pages`) remained unavailable in this environment (`DevToolsActivePort` `ENOENT`), so live WebGL wall alignment and click/modal visual verification should be checked once launched in Chrome.

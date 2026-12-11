# Sketchfab 3D Artifact Selection Catalog & Proposed Placement Plan

**Primary Source:** Sketchfab (`https://sketchfab.com/`) via Sketchfab Data API v3 (`downloadable=true`)  
**Scope:** **Main Gallery** (`mod_main_gallery`) & **Archaeology and Bronze Gallery** (`mod_archaeology_bronze_gallery`)  
**Audit Date:** 2026-12-08  
**Download Authorization Status:** Verified via API probe (`GET /v3/models/{uid}/download` → HTTP `401 {"detail":"Authentication credentials were not provided."}`). **Sketchfab account authentication / API token is required before downloading additional models.**

---

## 1. Selection Summary & Category Coverage (`11` Selected Across `12` Categories)

- **Already Downloaded & Integrated (CC0 Direct Museum Open Access):** `1` (`Nataraja` — Cleveland Museum of Art `1930.331`, `CC0`)
- **Selected Sketchfab Candidates Pending Authorized Download:** `9` carefully vetted models (`2 CC0`, `4 CC BY`, `3 CC BY-NC / CC BY-NC-SA` museum heritage scans where no `CC0`/`CC BY` Indian alternative existed)
- **Unavailable / Limitation Recorded (`2` categories — no silent substitution):**
  - **Ardhanarishvara bronze sculpture (`AB-B`):** Sketchfab's `ardhanarishvara` results returned an Elephanta rock-cut cave panel (`by-nc`) and a generic small brass Shiva (`by`), not a Chola/South Indian Ardhanarishvara bronze. Recommend keeping existing pedestal `bronze` cluster intact until a verified scan is sourced or commissioned.
  - **Copper plates and inscriptions (`AB-G`):** Queries returned European metal plates (`cc0`, Kraków) and Maldivian coralstone steles (`by-nc-nd`), with **zero** genuine South Indian copper-plate charters (*Velvikudi* / *Tiruvalangadu* style). Recommend retaining `copperdark` (`20.28, 0.96, -51.90`) or commissioning a custom engraved copper-plate ring-bound GLB.

---

## 2. Full Candidate Evaluation & Selection Table

| Artifact | Model title | Creator | Sketchfab URL | Licence | Poly Count (Faces) | Downloaded | Selected |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :---: |
| **MG-A: Nataraja** | *1930.331 Nataraja, Shiva as the Lord of Dance* | `clevelandart` (Cleveland Museum of Art) | https://sketchfab.com/3d-models/1930331-nataraja-shiva-as-the-lord-of-dance-6862a3c673d4434a8dc39ced2a5b5720 | `CC0` | 98,795 | **Yes** (via CMA Open Access CDN) | **Yes** (Central plinth) |
| MG-A (Alt) | *Shiva Nataraja (after conservation), c. 1100 CE* | `artsmia` (Minneapolis Institute of Art) | https://sketchfab.com/3d-models/shiva-nataraja-after-conservation-c-1100-ce-5bc151d954f74b238079726bf2205c23 | `CC0` | 64,000 | Checked (No Prabhavali ring) | No |
| MG-A (Alt) | *Shiva Nataraja* | `jsdolphin14` (Birmingham Museum of Art) | https://sketchfab.com/3d-models/shiva-nataraja-c979a955881540dd803eec412df8fe6e | `CC BY` | 887,278 | No (requires auth + heavy decimation) | No |
| **MG-B: Buddha Sculpture** | *Gandhara Standing Buddha Statue* | `daydev` | https://sketchfab.com/3d-models/gandhara-standing-buddha-statue-afc98897cf724a9f8b01859d1459371d | `CC BY` | 56,392 | **No** (401 Auth Required) | **Yes** (Main Gallery Pedestal `E02` candidate, or `Hamza.Bangash` Gandhara alt) |
| MG-B (Alt) | *Buddha statue found in Gandhara* | `Hamza.Bangash` | https://sketchfab.com/3d-models/buddha-statue-found-in-gandhara-8d69595bbf154dacae2d068a96d4684c | `CC BY` | 270,305 | No | Runner-up |
| **MG-C: Ancient Indian Stone Sculpture** | *Photogrammetry of Tamil -Simma Yazhi* (Mahabalipuram) | `HAREX-STUDIO` | https://sketchfab.com/3d-models/photogrammetry-of-tamil-simma-yazhi-d6e483e0dced4c0fafff33f406d49e73 | `CC BY-NC` *(Non-Commercial)* | 27,624 | **No** (401 Auth Required) | **Conditional** *(Tamil Pallava heritage; requires non-commercial compatibility check)* |
| MG-C (Alt) | *Ancient Water Tank carved from a single stone* (Mamallapuram) | `HAREX-STUDIO` | https://sketchfab.com/3d-models/ancient-water-tank-carved-from-a-single-stone-d9d125aa158f4e6fa23568b67be3dc69 | `CC BY-NC` | 4,176 | No | No |
| **MG-D: Traditional Indian Temple Sculpture** | *Ganesha from Ukhimath Temple (VCU_3D_5751)* | `virtualcurationlab` (Virtual Curation Lab) | https://sketchfab.com/3d-models/ganesha-from-ukhimath-temple-vcu-3d-5751-899f26a1779b4d14b6ee938ffd7e92d1 | `CC BY` | 360,592 | **No** (401 Auth Required) | **Yes** (Needs decimation to ~60–90k tris) |
| MG-D (Alt) | *Nandi from Ukhimath Temple* | `virtualcurationlab` | https://sketchfab.com/3d-models/nandi-from-ukhimath-temple-1ebadf6a706d4f05af8f616d159adda9 | `CC BY` | 157,454 | No | Runner-up (already modest poly count) |
| MG-D (Alt) | *Kulasekaranallur Nandi Sculpture, Kerala* | `devakivadakepatmenon` | https://sketchfab.com/3d-models/kulasekaranallur-nandi-sculpture-kerala-20917415b0aa4802ad1bca4bfae3dd74 | `CC BY` | 1,000,142 | No | Runner-up (South Indian heritage; heavy mesh) |
| **AB-A: Somaskanda Bronze** | *Somaskanda, 14th or 15th C CE* | `artsmia` (Minneapolis Institute of Art) | https://sketchfab.com/3d-models/somaskanda-14th-or-15th-c-ce-c4377b0209764be4a3baa10969d6cd01 | `CC0` | 100,000 | **No** (401 Auth Required) | **Yes** (`CC0` museum bronze scan, 100k faces) |
| **AB-B: Ardhanarishvara Bronze** | *(No authentic freestanding bronze found)* | — | Search: `ardhanarishvara` | — | — | No | **Unavailable** (Only rock relief / generic brass Shiva found) |
| **AB-C: Jain Tirthankara** | *Head with radiant crown* (3rd c. Mathura sandstone Tirthankara) | `danielpett` | https://sketchfab.com/3d-models/head-with-radiant-crown-b97e264ac7994c909d490549f51a9d62 | `CC BY` | 1,000,002 | **No** (401 Auth Required) | **Yes** (`CC BY`; needs decimation to ~75k tris) |
| AB-C (Alt) | *Mahavira* (Gujarat, 1470, Jasper) | `geoffreymarchal` | https://sketchfab.com/3d-models/mahavira-9c2ab30f6f41431b86a55a06bc89116a | `CC BY-NC-SA` | 569,128 | No | Runner-up (full seated figure if NC-SA allowed) |
| **AB-D: Ancient Indian Buddha** | *Head from an image of the Buddha, 11th-12th C CE* | `artsmia` (Minneapolis Institute of Art) | https://sketchfab.com/3d-models/head-from-an-image-of-the-buddha-11th-12th-c-ce-070cb30f27d24c3fbe4e7c13f0eaebad | `CC0` | 64,000 | **No** (401 Auth Required) | **Yes** (`CC0`, 64k browser-ready) |
| AB-D (Alt) | *Head of Buddha* (Kushan, 2nd/3rd c. Gandhara) | `ArtInstituteChicago` | https://sketchfab.com/3d-models/head-of-buddha-ca2b12a1efce405b9b6204dc57b24542 | `CC BY` | 3,263,910 | No | Runner-up (very high poly; requires heavy decimation) |
| **AB-E: Ancient Indian Pottery** | *Indian Pottery* | `Adarshsahu` | https://sketchfab.com/3d-models/indian-pottery-6b2ff84f95184c69a1690e818e41a126 | `CC BY` | 33,640 | **No** (401 Auth Required) | **Yes** (Low-poly 33k, `CC BY`; other 2 query hits were Mexican/Pueblo pottery) |
| **AB-F: Ancient Indian Coins** | *Silver Rupee of Muhammad Shah* (1747 CE Mughal) | `frankmcmains` | https://sketchfab.com/3d-models/silver-rupee-of-muhammad-shah-e99f78a9f69843c6b9681f81ec91e045 | `CC BY` | 200,000 | **No** (401 Auth Required) | **Yes** (`CC BY`, authentic Indian silver coin photogrammetry; note: historical Mughal rather than Chola/Roman) |
| AB-F (Alt) | *1 Dokdo, Pragmalji I (1698-1715), Cutch State* | `lezak` | https://sketchfab.com/3d-models/1-dokdo-pragmalji-i-1698-1715-cutch-state-482a29b477f840a7af7b4bcfe12a9015 | `CC BY-NC-SA` | 109,239 | No | Runner-up |
| **AB-G: Copper Plates & Inscriptions** | *(No South Indian copper plate grants found)* | — | Search: `ancient copper plate inscription` | — | — | No | **Unavailable** (Hits were Krakow Gothic plate & Maldivian coralstone) |
| **AB-H: Amaravati Stone Reliefs** | *Drum-frieze from Amaravati* (Palnad limestone, 5 registers) | `danielpett` | https://sketchfab.com/3d-models/drum-frieze-from-amaravati-63ea41533ffa46c4a925a448d294a3f8 | `CC BY` | 1,000,008 | **No** (401 Auth Required) | **Yes** (`CC BY`! Requires decimation to ~100k tris) |
| AB-H (Alt) | *Drum slab from the Amaravati stupa* | `britishmuseum` | https://sketchfab.com/3d-models/drum-slab-from-the-amaravati-stupa-eac426ee159145898d549cac8f01645c | `CC BY-NC-SA` | 500,000 | No | Runner-up (500k British Museum scan if NC-SA permitted) |
| AB-H (Alt) | *Railing pillar from the Amaravati Stupa* | `britishmuseum` | https://sketchfab.com/3d-models/railing-pillar-from-the-amaravati-stupa-084ae534eb93408f84a31cc519401547 | `CC BY-NC-SA` | 1,000,000 | No | Runner-up |

---

## 3. Proposed Gallery Placement Plan (Non-Destructive)

### 3.1 Main Gallery (`mod_main_gallery`, Center `x = 0.00, z = -62.20`)
*(Note: `exhibit_E01_obj0` was already cleanly replaced at runtime on `plinth_center` with CMA `1930.331` Nataraja without touching `complete_museum.glb`.)*

| Exhibit Slot / Target Mesh | World Position (`X, Y_base, Z`) | Proposed Selected Model | Existing Geometry Disposition |
| :--- | :--- | :--- | :--- |
| `exhibit_E01_obj0` (`plinth_center`) | `(0.00, 1.072, -62.20)` | **CMA `1930.331` Shiva Nataraja** *(Integrated)* | Hidden at runtime; preserved in GLB |
| `exhibit_E02_obj0` (`exhibit_E02_support`) | `(-5.40, 0.950, -54.00)` | **MG-B: Gandhara Standing Buddha Statue** (`daydev`, `CC BY`) | Hide only after verified replacement loads |
| `exhibit_E08_obj0` (`exhibit_E08_support`) or `E12` | `(-6.00, 0.400, -57.30)` | **MG-D: Ganesha / Nandi from Ukhimath** (`virtualcurationlab`, `CC BY`) | Hide only after verified replacement loads |
| *(Reserved if `CC BY-NC` approved)* | `(5.40, 0.750, -54.00)` (`E03`) or `(5.00, 1.250, -66.00)` (`E07`) | **MG-C: Tamil Simma Yazhi** (`HAREX-STUDIO`, `CC BY-NC`) | Pending commercial/non-commercial licence confirmation |

### 3.2 Archaeology and Bronze Gallery (`mod_archaeology_bronze_gallery`, Floor `X: 8.02..33.98, Z: -74.18..-50.22`)
*(Note on merged meshes: Inside `mod_archaeology_bronze_gallery`, `bronze`, `stone`, `terracotta`, `blackware`, `gold`, `silver`, and `copper` are single merged meshes in `complete_museum.glb`. Because hiding a whole merged mesh would hide adjacent stands, **recommended non-destructive approach** is either selective triangle/clipping or placing replacement plinth toppers cleanly over/replacing specific standalone vitrine slots — or splitting only the replaced pedestal mesh cluster cleanly via vertex bounding filter in Three.js at runtime without touching `complete_museum.glb`!)*

| Gallery Zone / Target Cluster | Exact World Pedestal / Shelf (`X, Y_top, Z`) | Proposed Selected Model | Notes |
| :--- | :--- | :--- | :--- |
| **North-West Bronze Pedestal `[0]`** | `(16.60, 1.01, -66.80)` (pedestal `0.86×0.86`) | **AB-A: Somaskanda, 14th–15th C CE** (`artsmia`, `CC0`) | Fits 60×70×30 cm original physical scale! |
| **North-East Bronze Pedestal `[1]`** | `(25.40, 1.01, -66.80)` | *(Hold for Ardhanarishvara — currently **Unavailable**)* | Do not substitute unrelated statue |
| **North Wall Stone Alcove `[0]`** | `(14.40, 0.36, -72.50)` | **AB-C: Head with radiant crown (Mathura Tirthankara)** (`danielpett`, `CC BY`) | Set on clean riser block atop alcove base |
| **North Wall Stone Alcove `[1]`** | `(17.70, 0.36, -72.48)` | **AB-D: Head of Buddha, 11th–12th C CE** (`artsmia`, `CC0`) | 64k faces browser-ready |
| **East Wall Relief Bay `[12]` / `[14]`** | `(29.92, 2.30, -67.60)` / `(29.92, 2.30, -56.80)` | **AB-H: Drum-frieze from Amaravati** (`danielpett`, `CC BY`) | Decimate `1M → ~90k` tris before runtime load |
| **South Vitrine Bay 5 (Pottery)** | `(27.00, 0.86, -51.84)` (inside glass case) | **AB-E: Indian Pottery** (`Adarshsahu`, `CC BY`) | Aged terracotta finish |
| **South Vitrine Bay 4 (Coins)** | `(24.30, 0.90, -51.91)` (velvet coin tray) | **AB-F: Silver Rupee of Muhammad Shah** (`frankmcmains`, `CC BY`) | Scaled cleanly inside tray (`~0.03–0.05m` display scale or magnified study disk) |
| **South Vitrine Bay 3 (Copper Plates)** | `(20.28, 0.93, -51.90)` | *(Hold — no South Indian copper plates on Sketchfab)* | Retain existing `copperdark` |

---

## 4. Target Directory Structure (Ready for Download & Optimization)

```text
public/assets/museum/
  main-gallery/
    sculptures/
      nataraja/           (original/ + optimized/ -> CMA 1930.331 already active)
      buddha/             (original/ + optimized/)
      stone-sculptures/   (original/ + optimized/)
      temple-sculptures/  (original/ + optimized/)
    metadata/
  archaeology-bronze/
    sculptures/
      somaskanda/         (original/ + optimized/)
      ardhanarishvara/    (reserved — unavailable on Sketchfab)
      tirthankara/        (original/ + optimized/)
      buddha/             (original/ + optimized/)
    pottery/              (original/ + optimized/)
    coins/                (original/ + optimized/)
    copper-plates/        (reserved — unavailable on Sketchfab)
    reliefs/              (original/ + optimized/)
    metadata/
```

---

## 5. Step 4 Stop Notice — Action Required to Proceed with Downloads

To authorize downloads legally without bypassing Sketchfab's access controls:

1. **Review & Approve Selections Above:**
   - Confirm whether **`CC BY-NC`** / **`CC BY-NC-SA`** models (e.g., `HAREX-STUDIO`'s Tamil *Simma Yazhi* or `britishmuseum` Amaravati slab) are acceptable for your academic/research museum project, or restrict strictly to **`CC0` + `CC BY`** (`Nataraja`, `Somaskanda`, `Budda Head`, `Gandhara Buddha`, `Ganesha`/`Nandi`, `Mathura Tirthankara`, `Indian Pottery`, `Muhammad Shah Rupee`, `Amaravati Drum-Frieze`).
2. **Authorize Sketchfab Downloads (Choose Either Option):**
   - **Option A (Fastest — Sketchfab API Token):** Log into your Sketchfab account, copy your personal **API Token** from `https://sketchfab.com/settings/password`, and share it (or set `$env:SKETCHFAB_TOKEN="..."`) so we can programmatically call Sketchfab's official `/v3/models/{uid}/download` endpoint to download the original GLTF/GLB archives automatically.
   - **Option B (Manual Browser Download):** Click **Download 3D Model → glTF / GLB** on the approved Sketchfab links in Section 2 while logged into Sketchfab, extract/place the `.glb` / `.gltf` files into the `original/` folders above, and let me know when ready to run Steps 5–10 (mesh inspection, polygon optimization, non-destructive runtime placement, bilingual RAG metadata, and testing).

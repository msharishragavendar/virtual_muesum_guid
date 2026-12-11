# Government Museum Chennai — Thematic Gallery Exhibit Plan

> **Scope & Constraint Notice:** This plan maps historically appropriate **Government Museum, Chennai (Egmore)** collections onto the **existing 8 architectural modules** of `public/models/complete_museum.glb`. No new galleries, rooms, or structural redesigns are proposed, and no GLB assets have been modified. Collections are strictly segregated by gallery theme rather than repeated across modules.

---

## 1. Collection-to-Gallery Allocation Matrix

| Documented Collection Category | Primary Designated Gallery | Secondary / Supporting Context | Excluded From |
| :--- | :--- | :--- | :--- |
| **Chola & Pallava Bronze Sculptures** | **Archaeology and Bronze Gallery** | **Main Gallery** (1–2 signature rotunda centerpieces only) | Natural History, National Art, Cultural Heritage |
| **Stone Sculptures** | **Archaeology and Bronze Gallery** | **Main Gallery** (reliefs / hall sculptures), **Exterior Campus** (documented open-air stone park) | Natural History, Digital Experience |
| **Buddhist & Jain Sculptures** | **Archaeology and Bronze Gallery** | **Main Gallery** (if dedicated showcase slot assigned) | Natural History, National Art, Cultural Heritage |
| **Amaravati Sculptures** | **Main Gallery** (`relief_east_01/02` + designated stone bays) & **Archaeology and Bronze Gallery** | — | Natural History, National Art, Cultural Heritage |
| **Ancient Coins & Pottery** | **Archaeology and Bronze Gallery** (`gold`, `silver`, `copper`, `terracotta`, `blackware`) | **Main Gallery** (`exhibit_E10` multi-item numismatic/ceramic case) | National Art, Natural History |
| **Inscriptions & Architectural Fragments** | **Main Gallery** (`relief_east_01/02`, epigraphy panels) & **Exterior Campus** | **Archaeology and Bronze Gallery** (copper-plate & stone inscriptions) | Natural History, National Art |
| **Indian Traditional Paintings** | **National Art Gallery** (primary picture gallery) | **Cultural Heritage Gallery** (3 regional folk painting slots only, or consolidated into National Art) | Natural History, Archaeology & Bronze |
| **Kanchipuram & Banarasi Textiles** | **Cultural Heritage Gallery** (`tx_kanchi`, `tx_banarasi`, regional weaves) | — | National Art, Main Gallery, Archaeology |
| **Folk Art & Handicrafts** | **Cultural Heritage Gallery** (wood, bidri, terracotta, masks, basketry, instruments) | — | Natural History, Archaeology |
| **Natural History Specimens** | **Natural History Gallery** (Zoology, Marine, Avian, Entomology, Botany) | **Exterior Campus** (botanical landscaping only) | Main Gallery, Archaeology, National Art, Cultural Heritage |
| **Fossils, Minerals & Geological Exhibits** | **Natural History Gallery** (Geology & Palaeontology wing) | — | Main Gallery, Archaeology, National Art, Cultural Heritage |

---

## 2. Module-by-Module Exhibit Plan

### 2.1 Main Gallery (`mod_main_gallery`) — Orientation, Epigraphy, Architectural Sculpture & Flagship Highlights
**Curatorial Role:** Grand introductory hall (inspired by the Old Main Building / Pantheon Complex rotunda & wings) introducing the museum's heritage through curated architectural fragments, Amaravati reliefs, epigraphy, and one flagship numismatic/vessel showcase (`exhibit_E10`).

- **Centerpiece (`plinth_center`, `dais_center`, `exhibit_E01_obj0`):**
  - Replace/verify unidentifiable `exhibit_E01_obj0` with a documented **Chola Bronze Hero Piece** (e.g., *Nataraja from Tiruvalangadu*, 11th century CE, or *Somaskanda*) accompanied by a real bilingual museum plaque.
- **Stone & Amaravati Reliefs (`relief_east_01`, `relief_east_02`):**
  - Replace the flat schematic `stone_relief_panel.jpg` vectors with high-resolution baked relief geometry/normal-mapped reproductions of **Amaravati Stupa Limestone Casing Slabs** (2nd c. BCE – 3rd c. CE, e.g., *Worship of the Bodhi Tree / Stupa Medallion*, Satavahana–Ikshvaku period).
- **Pedestal Exhibits (`exhibit_E02_obj0` – `exhibit_E09_obj0`, `exhibit_E11_obj0/1`, `exhibit_E12_obj0`):**
  - Assign strictly to **Pallava/Chola stone sculptures, inscribed hero stones (*Viragal*), and Tamil-Brahmi / Chola stone inscriptions & copper-plate grant replicas** (e.g., Pallava Dwarapala, Pallava Vishnu, Chola granite pillar capital, Hero Stone inscription).
- **Multi-Object Case (`exhibit_E10_obj0`–`obj8`):**
  - Remove the anomalous untextured `exhibit_E10_obj0` (`UNKNOWN`) or convert the full 9-item case into a unified **South Indian Numismatics & Megalithic Pottery Showcase**:
    - *Dowleshwaram Chola Gold Coin Hoard* replicas (Raja Raja Chola I, Kulottunga I)
    - *Roman Imperial Gold Aurei* (Augustus/Tiberius from Tamilakam coastal finds)
    - *Pandya & Sangam Punch-Marked Silver Kahapanas*
    - *Adichanallur Black-and-Red Ware* funerary vessels and *Arikamedu Rouletted Ware*
- **Wall Frames (`wallart_01_west_canvas` – `wallart_10_south_canvas`):**
  - Replace the 3 repeated programmatic vector graphics (`art_palace`, `art_floral`, `art_folio`) with **Archival Photographs & Historical Elevations of the Egmore Campus**, **Tamil Epigraphy Rubbings**, and **Measured Drawings of the Amaravati Stupa & Shore Temple**. *(Full easel paintings belong in the National Art Gallery, not here.)*
- **Info Boards (`infoboard_01_label` – `infoboard_12_label`):**
  - Replace all 12 instances of `info_label_blank.jpg` (dummy grey bars) with crisp typographic curatorial labels (Tamil & English) matching each verified pedestal.
- **Explicit Exclusions:** Do not place natural history specimens, folk textiles, or modern abstract sculptures here.

---

### 2.2 Archaeology and Bronze Gallery (`mod_archaeology_bronze_gallery`) — Bronzes, Stone/Buddhist/Jain Sculpture, Coins & Excavated Pottery
**Curatorial Role:** Core heritage collection wing modeled after Chennai's world-renowned Bronze Gallery, Hindu/Buddhist/Jain Stone Sculpture Galleries, Amaravati Wing, and Archaeological Excavations (Adichanallur / Arikamedu).

- **Structural Prerequisite:** Split the 10 material-merged meshes (`bronze` 45,952 tris, `stone` 24,412 tris, `granite` 10,108 tris, `brass`, `copper`, `copperdark`, `gold`, `silver`, `terracotta`, `blackware`) into discrete per-artifact meshes with dedicated plinth labels and curatorial metadata.
- **Assigned Sub-Collections:**
  1. **Chola & Pallava Bronze Sculptures (`bronze`, `brass`, `copper`, `copperdark`):**
     - *Nataraja* (Tiruvalangadu / Velankanni)
     - *Ardhanarisvara* (Tiruvengadu)
     - *Somaskanda* (Pallava/Early Chola)
     - *Vrishabhavahana & Parvati*
     - *Vishnu with Sri Devi & Bhu Devi*, *Rama, Lakshmana, Sita, Hanuman*
  2. **Buddhist & Jain Bronzes & Stone Sculptures (`bronze`, `stone`, `granite`):**
     - *Nagapattinam Standing & Seated Buddha Bronzes* (Chola period)
     - *Avalokitesvara / Maitreya* bronze
     - *Tirthankara Mahavira & Parsvanatha* (Danavulapadu / South Indian Jain bronzes & stone steles)
  3. **Amaravati & Early Stone Sculptures (`stone`, `granite`):**
     - *Amaravati Limestone Rail Pillars, Crossbar Medallions, and Dome Slabs* (Scenes from the Life of the Buddha & Jataka Tales)
     - *Pallava & Chola Shaiva/Vaishnava Stone Icons*
  4. **Ancient Coins & Copper-Plate Inscriptions (`gold`, `silver`, `copper`):**
     - *Velvikudi / Tiruvalangadu Copper-Plate Grant* replicas (with seal ring)
     - *Gupta, Satavahana, Chola, Vijayanagara & Roman Trade Coinage* trays
  5. **Ancient Pottery & Excavation Finds (`terracotta`, `blackware`):**
     - *Adichanallur Megalithic Urns & Black-and-Red Ware*
     - *Arikamedu Roman Amphora Sherds & Rouletted Ware*
     - *Prehistoric / Neolithic Celt & Terracotta Votive Figures*
- **Signage & Didactics (`panel`, `title`, `entr`, `exit`):**
  - Replace the 4 untextured blank meshes with high-contrast architectural gallery titles, chronological dynastic timelines (Satavahana → Pallava → Chola → Vijayanagara), and metallurgical lost-wax (*Madhuchishta Vidhana*) process diagrams.

---

### 2.3 Digital Experience Gallery (`mod_digital_experience`) — Interactive Interpretation & RAG Guide Hub
**Curatorial Role:** Contemporary interpretive bridge connecting visitors to archival context without competing with physical artifacts. *(Note: Exhibits should represent high-resolution interactive media about Chennai collections rather than generic placeholders.)*

- **Interactive Kiosks & Wall Screens (`scr_welcome`, `scr_timeline`, `scr_map`, `scr_kiosk`, `scr_ai`, `scr_3dview*`, `scr_learning`, `scr_tablet`):**
  - Replace flat solid emissive colors with curated high-res UI textures / live HTML/Canvas textures depicting:
    - Interactive *3D Lost-Wax Chola Bronze Inspection* (`scr_bronze`)
    - *Amaravati Stupa Reconstruction Timeline* (`scr_timeline`)
    - *Arikamedu & Adichanallur Stratigraphic Pottery Explorer* (`scr_pottery`)
    - *Roman–Sangam Maritime Coin Trade Map* (`scr_coin`, `scr_map`)
    - *Museum Campus Wayfinding & AI Docent Interface* (`scr_ai`, `scr_welcome`)
- **Hologram Station (`Hologram_Station_pot_33/holo`):**
  - Retain thematic concept (digital hologram of excavated pottery vessel) and enhance texture/shader detail.
- **Signage (`sign27`, `sign28`, `sign31`, `sign40`):**
  - Add crisp typography textures matching `Sign_VR_Zone_13/sign29` and `Sign_Learning_14/sign30`.

---

### 2.4 Natural History Gallery (`mod_natural_history`) — Zoology, Marine Life, Botany, Fossils & Geology
**Curatorial Role:** Modeled on Chennai's historic Natural History & Geology Galleries (Zoology, Botany, Geology/Palaeontology). Must eliminate non-Indian/out-of-scope pop-science clutter and replace low-poly placeholder fauna/text boards.

- **Retain & Upgrade Core Specimens:**
  - **Osteology & Mammals:** Upgrade `info_board_elephant`, `info_board_tiger_sk`, `info_board_tiger`, `info_board_chital`, consolidate/de-duplicate `chital_dio`/`chital_dio2`, and properly identify and texture `sk0..sk3` (or restrict to labeled Indian mammal skulls: *Asian Elephant, Bengal Tiger, Gaur, Sloth Bear* with readable anatomical keys).
  - **Marine & Osteology Flagship Replacement:** Replace the anomalous North/South American dinosaur (`titan:0#1` Titanosaur + steel `titan_rods:0#1` + `eggs:0#1`) with **Government Museum Chennai's iconic *Baleen Whale Skeleton*** suspended/mounted in the hall, or a **Cretaceous Ariyalur / Tiruchirappalli Fossil Wing** (where Chennai's actual palaeontology collection originates).
  - **Geology, Minerals & Fossils (`geode`, `cl_q1`, `cl_am`, `pyr`, `cl_s0..5`, `cl_fl`, `cl_tu`, `cl_mal`, `cl_ca`, `cl_az`, `amm0..2`, `tri0..3`):**
    - Upgrade crystal shader/PBR textures (quartz, amethyst, pyrite, fluorite, malachite, azurite, calcite) and de-duplicate fossil ammonites/trilobites with varied **Tamil Nadu / Ariyalur Cretaceous Molluscs, Ammonites & Tiruvakkarai Fossilized Wood** (*Petrosilex / Petrified Wood* specimens from Villupuram/Tiruvakkarai).
  - **Avian & Marine Dioramas (`fish0..7`, `coral0..2`, `conch0..2`, `dolphin:0#1`, `peacock`, `parrot`, `kf`, `owl`):**
    - Replace untextured ~300-tri placeholders with textured **Gulf of Mannar Marine Fauna** (Indian Chank *Turbinella pyrum*, Dugong / Spinner Dolphin, Reef Corals) and **Vedanthangal / Tamil Nadu Avifauna** (*Indian Peafowl, Rose-ringed Parakeet, White-throated Kingfisher, Spotted Owlet*).
- **Replace All 22 Placeholder Info Boards (`Board_*`, `info_board_*`):**
  - Replace all dummy grey-bar textures (e.g., `Board_earth.jpg`) with real bilingual specimen cards containing taxonomy, habitat/geological horizon, and provenance.
- **Remove Out-of-Scope Clutter:**
  - Remove `dna:0..2#1` and generic `earth:0..4#1` (30+ total `C. Replace` items) to restore curatorial focus on authentic South Indian natural history, palaeontology, and mineralogy.

---

### 2.5 National Art Gallery (`mod_national_art_gallery`) — Indian Paintings & Studio Sculptures
**Curatorial Role:** Modeled on the historic red-sandstone **National Art Gallery (Victoria Technical Institute / Raja Ravi Varma & Traditional Painting wing)** in Egmore. Strictly dedicated to **Indian Traditional & Modern Paintings** and **curated Fine-Art Sculptures** (not crafts or natural history).

- **Classical & Traditional Paintings (`Painting_Classical_01..08`, `Painting_Traditional_01..08`, `Painting_Contemporary_01..08`):**
  - Replace all 24 synthetic geometric vector textures (confirmed via `Painting_Classical_01_MughalGardenPavilion.jpg`) with authentic high-resolution public-domain / museum-grade photographic reproductions matched to Chennai's documented painting holdings:
    - **Tanjore Gold-Leaf & Glass Paintings** (*Rama Pattabhishekam*, *Balakrishna*, *Gajalakshmi*) — replacing `Painting_Classical_06_TanjoreCourtDeity` and related classical slots.
    - **Raja Ravi Varma & Madras School Oil Paintings** (authentic portrait/mythological works held in the National Art Gallery).
    - **Mughal, Deccan, Rajput & Pahari Miniatures** (authentic archival reproductions replacing the vector stand-ins in `Painting_Classical_01..05, 07..08`).
    - **Traditional Indian Folk/Scroll Paintings** (*Madhubani, Warli, Pattachitra, Kalamkari — specifically Srikalahasti/Masulipatnam Kalamkari*, *Gond*, replacing vector art in `Painting_Traditional_01..08`).
    - **Madras Art Movement / Cholamandal Artists' Village Works** (e.g., K.C.S. Paniker, S. Dhanapal — upgrading `Painting_Contemporary_01..08` with authentic stylistic references rather than generic modern rectangles).
- **Art Gallery Sculptures (`chrome`, `bronze`, `corten`, `stone`, `terra`, `blackpol`):**
  - Separate merged geometry into individual pedestals and identify/curate as **Modern Indian & Madras School Sculptures** (e.g., D.P. Roy Choudhury, S. Dhanapal, P.V. Janakiram sheet-metal works) with explicit plinth plaques.
- **Info Panels (`InfoPanels`):**
  - Replace `InfoPanel_Atlas.jpg`-style grey dummy bars with school-by-school curatorial essays (Tanjore School, Company School, Bengal/Madras Schools, Raja Ravi Varma).

---

### 2.6 Cultural Heritage Gallery (`mod_cultural_heritage`) — Textiles, Folk Art & Regional Handicrafts
**Curatorial Role:** Dedicated to living South Indian and pan-Indian material culture: **Handloom Textiles, Metal/Wood/Pottery Handicrafts, Folk Arts, and Traditional Performance**. *(Keep full classical canvas paintings in National Art Gallery; keep ancient excavated bronzes/pottery in Archaeology.)*

- **Kanchipuram, Banarasi & Regional Indian Textiles (`tx_kanchi`, `tx_banarasi`, `tx_bandhani`, `tx_ikat`, `tx_phulkari`, `tx_ajrakh`, `mann`, `cloth`, `bgold`, `bmaroon`):**
  - Separate the merged textile meshes into discrete draped/framed loom bays with **1024px–2048px macro weave/zari PBR textures**:
    - **Kanchipuram Silk & Zari Korvai Saree** (`tx_kanchi`) — temple border, *rudraksham*, *annapakshi* motifs
    - **Banarasi Brocade / Kadwa Silk** (`tx_banarasi`)
    - **Pochampally / Patan Ikat** (`tx_ikat`), **Bandhani** (`tx_bandhani`), **Phulkari** (`tx_phulkari`), **Ajrakh Block-Print** (`tx_ajrakh`), plus **Kalamkari textile hangings** & **Chettinad Kandangi cotton weaves** on properly dressed mannequins (`mann`/`cloth`).
- **Handicrafts & Artisanal Vessels (`bluepot`, `blackpot`, `creampot`, `terra`, `bidri`, `copper`, `silver`, `bronze`, `sheesham`, `sand`, `bamboo`, `ivory`):**
  - Split merged material clusters (`D. Verify`, `24` entries) into distinct labeled craft stations:
    - **Thanjavur Art Plate (Swamimalai/Thanjavur repoussé brass-silver-copper)** & **Nachiyarkoil Brass Lamps (*Kuthuvilakku*)** (`copper`, `silver`, `bronze`)
    - **Bidriware Silver-Inlay Vessels** (`bidri`)
    - **Jaipur Blue Pottery** (`bluepot`) & **Karigiri Glazed Pottery / Vilachery Terracotta** (`terra`, `blackpot`, `creampot`)
    - **Sandalwood & Sheesham Wood Carving** (`sand`, `sheesham`) & **Pattamadai Korai Grass / Bamboo Basketry** (`bamboo`)
    - **Ethical Ivory-Replica / Carved Bone Crafts** (`ivory` — clearly labeled as historical/replica material)
- **Folk Performance & Tribal Traditions (`mk_blue`, `mk_pink`, `mk_green`, `palm`, `Folk_*`):**
  - Identify and label the mask displays (`mk_blue/pink/green`) as **Chhau / Therukoothu / Kathakali & Wooden Folk Masks**; label `palm` as **Tamil Palm-Leaf Manuscripts (*Olai Chuvadi*)** with authentic Tamil script photography (replacing `manuscript_page.jpg` dashed-line placeholder); consolidate or upgrade `Folk_MadhubaniPainting/WarliPainting/GondPainting` textures with real photographed folk textiles/murals.
- **Didactics (`InfoPanels`, `InfoPlaques`):**
  - Replace `InfoPanel_Atlas.jpg` (dummy bars + blank `"Region map"` boxes) with a genuine geographic Indian Craft & Textile Atlas map and craft process captions.

---

### 2.7 Museum Facilities (`mod_museum_facilities`) — Visitor Amenity Fidelity
**Curatorial Role:** Lobby, ticketing, bookshop/gift shop, reading nook, café, and visitor amenities. (No primary historical artifacts belong here.)

- **Retail & Lounge Upgrades (`bk0..4`, `cloth0..3`, `screen`, `leafA/B/C`, `fabric`, `fabric2`):**
  - Replace untextured book spines (`bk0..4`) with real Chennai Museum publication covers (*Catalogue of South Indian Bronzes*, *Amaravati Sculptures Guide*, *Egmore Heritage Walks*).
  - Texture `cloth0..3` as museum souvenir totes/reproduction textile wraps; texture `screen` with live visitor orientation schedule.
- **Restroom Completeness Note:**
  - Verify directional signage (`signs`, `dirboard`) and consider adding dedicated interior restroom stall/sink geometry if the navigation graph targets restrooms inside the facilities wing.

---

### 2.8 Exterior Campus (`mod_museum_exterior`) — Egmore Architectural Shell, Heritage Grounds & Sculpture Park
**Curatorial Role:** Historically grounded **Government Museum Chennai (Egmore) Red-Brick Indo-Saracenic Campus** with manicured gardens and an **Open-Air Stone Sculpture Park**.

- **Architecture (`Building1_Main_Museum`, `Building2_Art_Sculpture_Gallery`, `Building3_Natural_History_Museum`, `Main_Visitor_Gate`, `Ticket_Offices`):**
  - Retain the crisp `sign_b1_plate` signage, colonnades, domes, and red-brick/cream trim; upgrade tileable PBR brick, sandstone, and stained-glass materials (`39` `B. Improve` material slots).
- **Open-Air Sculpture Park (`Sculptures_Stone_Elements__*`):**
  - Split the 6 untextured material-merged meshes (`granite`, `bronze`, `buff_stone`, `granite_dark`, `gold`, `stone_grey`) into discrete documented open-air stone sculptures (e.g., weathered Pallava/Chola Nandi, granite pillar capitals, inscribed steles, and architectural plinths matching the actual Egmore campus lawn sculptures) with weathered stone normal/roughness maps and QR/plaque bases.
- **Botanical Landscaping (`Gardens_Trees_Planting__*`):**
  - Upgrade untextured low-poly tree foliage and flower beds with Southern Indian campus flora textures (Rain tree, Banyan, Palm, Neem, flowering beds) while preserving performance.

---

## 3. Additions Strictly Needed vs. What Should NOT Be Added

### Genuinely Needed Additions (Collection Gaps Identified in Audit)
1. **Baleen Whale Skeleton & Ariyalur Cretaceous Fossils** in **Natural History Gallery** (filling the void once `titan` dinosaur is removed and aligning with Chennai's signature osteology/geology holdings).
2. **Real Curated Plaque / Map Textures** across all **Main Gallery (`12` labels)**, **Natural History (`22` boards)**, **National Art (`InfoPanels`)**, **Cultural Heritage (`InfoPanels`, `InfoPlaques`)**, and **Archaeology (`panel`, `title`, `entr`, `exit`)** spaces.
3. **Authentic Amaravati Stupa Reliefs** (`relief_east_01/02` in Main Gallery + dedicated stone slabs in Archaeology Gallery) replacing schematic line art.
4. **Museum Publications & Restroom Fixtures** in **Museum Facilities** (`bk0..4` bookshop covers + restroom stall modeling matching wayfinding signs).

### What Must NOT Be Added
- Do **not** add European classical casts, dinosaurs, DNA helices, or generic modern office art into heritage rooms.
- Do **not** scatter textiles, paintings, and bronzes across every gallery — maintain strict domain separation per the Matrix in Section 1.
- Do **not** alter building walls, navigation corridors, or walkable coordinates already wired to `indoorNavigation.ts`.

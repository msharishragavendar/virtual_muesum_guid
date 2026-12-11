# Virtual Museum — 3D Asset Attribution & Licence Registry

> **Project Policy Notice:** This Virtual Museum is a strictly **academic and non-commercial** interactive heritage showcase built with React Three Fiber. No advertising, paid access, or commercial redistribution is conducted. Every integrated 3D model retains its individual licence as specified by its creator or holding institution; no blanket licence is applied across assets.

---

## 1. Main Gallery (Preserved Centerpiece)

### `main_nataraja_1930_331` — *Nataraja, Shiva as the Lord of Dance* (Chola Bronze, 1000s CE)
- **Creator / Institution:** The Cleveland Museum of Art (Purchase from the J. H. Wade Fund, Acc. No. `1930.331`)
- **Original Model Title:** *1930.331 Nataraja, Shiva as the Lord of Dance*
- **Source URL:** https://clevelandart.org/art/1930.331 · Sketchfab: https://sketchfab.com/3d-models/1930331-nataraja-shiva-as-the-lord-of-dance-6862a3c673d4434a8dc39ced2a5b5720
- **Licence:** `CC0 1.0 Universal` — https://creativecommons.org/publicdomain/zero/1.0/
- **Original / Runtime File:** `public/assets/museum/main-gallery/models/nataraja_cleveland_1930_331.glb`
- **Modifications Made:** Scaled uniformly to `0.98 m` height to seat flush on `plinth_center`; Bronze PBR roughness/metalness calibrated at runtime.
- **Required Attribution:** Public Domain (`CC0 1.0`). Courtesy of The Cleveland Museum of Art Open Access Collection (`1930.331`).

---

## 2. Archaeology and Bronze Gallery

### 1. `arch_nataraja_001` — *Shiva Nataraja (Lord of the Dance)*
- **Creator:** Vijay Saini (https://sketchfab.com/Vijay_Kumar_Saini)
- **Original Model Title:** *VM God Shiva_ Nataraja Final*
- **Source URL:** https://sketchfab.com/3d-models/vm-god-shiva--nataraja-final-5bbf11ac0fea4ea9a432731e7cf245f3
- **Licence:** `Creative Commons Attribution 4.0 International (CC BY 4.0)` — https://creativecommons.org/licenses/by/4.0/
- **Original Archive:** `public/assets/museum/imported-originals/vm_god_shiva__nataraja_final.glb` (`45.85 MB`, `1,042,629` tris)
- **Optimized Archive:** `public/assets/museum/imported-optimized/vm_god_shiva__nataraja_final.glb` (`1.07 MB`, `74,991` tris)
- **Modifications Made:** Mesh decimated (`1,042,629 → 74,991` tris) in Blender 5.3; rescaled from `0.25 m` raw height to `1.05 m` (`0.82x` runtime fit inside showcase); textures resized to `<= 1024 px` WebP; Draco mesh compression enabled; bronze PBR response calibrated at runtime.
- **Attribution Text:** `"VM God Shiva_ Nataraja Final"` by Vijay Saini, licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Modified for real-time WebGL display (decimated, rescaled, WebP + Draco compressed).

### 2. `arch_somaskanda_001` — *Somaskanda (Shiva, Uma and Skanda)* (14th–15th c. CE)
- **Creator / Institution:** Minneapolis Institute of Art (https://sketchfab.com/artsmia)
- **Original Model Title:** *Somaskanda, 14th or 15th C CE*
- **Source URL:** https://sketchfab.com/3d-models/somaskanda-14th-or-15th-c-ce-c4377b0209764be4a3baa10969d6cd01
- **Licence:** `CC0 1.0 Universal` — https://creativecommons.org/publicdomain/zero/1.0/
- **Original Archive:** `public/assets/museum/imported-originals/somaskanda_14th_or_15th_c_ce.glb` (`7.34 MB`, `100,000` tris)
- **Optimized Archive:** `public/assets/museum/imported-optimized/somaskanda_14th_or_15th_c_ce.glb` (`0.87 MB`, `67,998` tris)
- **Modifications Made:** Offset pivot `(-3.65, -0.90, -2.64)` recentered flush to `(0, 0, 0)`; decimated (`100,000 → 67,998` tris); textures resized `<= 1024 px` WebP; Draco compressed; bronze PBR parameters calibrated.
- **Attribution Text:** `"Somaskanda, 14th or 15th C CE"` by Minneapolis Institute of Art, dedicated to the Public Domain under CC0 1.0.

### 3. `arch_buddha_001` — *Buddha in Bhumisparsha Mudra* (15th-Century Thailand)
- **Creator:** Geoffrey Marchal (https://sketchfab.com/geoffreymarchal) — photogrammetry of a 15th-century Thai bronze in the National Museum of Denmark (Copenhagen)
- **Original Model Title:** *Buddha earth-touching gesture*
- **Source URL:** https://sketchfab.com/3d-models/buddha-earth-touching-gesture-566c8991164041219b007a89fd0b4c91
- **Licence:** `Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (CC BY-NC-SA 4.0)` — https://creativecommons.org/licenses/by-nc-sa/4.0/
- **Original Archive:** `public/assets/museum/imported-originals/buddha_earth-touching_gesture.glb` (`12.78 MB`, `395,712` tris)
- **Optimized / Adapted Archive:** `public/assets/museum/imported-optimized/buddha_earth-touching_gesture.glb` (`0.99 MB`, `69,997` tris)
- **Modifications Made:** Decimated (`395,712 → 69,997` tris) in Blender 5.3; corrected unnormalized raw scale (`20,865 m` height) and `13 km` offset origin down to `1.05 m` flush at `(0, 0, 0)`; compressed textures `<= 1024 px` WebP + Draco.
- **Share-Alike Adaptation Notice:** Because the optimized GLB constitutes a technical adaptation (re-topologized/decimated & re-scaled mesh) of `"Buddha earth-touching gesture"` by Geoffrey Marchal, this adapted asset (`public/assets/museum/imported-optimized/buddha_earth-touching_gesture.glb`) is explicitly made available under the same **`CC BY-NC-SA 4.0`** licence (https://creativecommons.org/licenses/by-nc-sa/4.0/) with zero additional restrictions preventing exercise of ShareAlike rights.

### 4. `arch_pottery_001` — *Traditional Indian Earthenware Pottery Ensemble*
- **Creator:** Adarsh Sahu (https://sketchfab.com/Adarshsahu)
- **Original Model Title:** *Indian Pottery*
- **Source URL:** https://sketchfab.com/3d-models/indian-pottery-6b2ff84f95184c69a1690e818e41a126
- **Licence:** `Creative Commons Attribution 4.0 International (CC BY 4.0)` — https://creativecommons.org/licenses/by/4.0/
- **Original Archive:** `public/assets/museum/imported-originals/indian_pottery.glb` (`8.82 MB`, `33,640` tris)
- **Optimized Archive:** `public/assets/museum/imported-optimized/indian_pottery.glb` (`0.98 MB`, `33,640` tris)
- **Modifications Made:** Preserved all `33,640` triangles; scaled ensemble width `1.21 m → 0.96 m` to fit South Vitrine Bay 5; compressed `8` PNG textures to WebP `<= 1024 px` + Draco mesh compression.
- **Attribution Text:** `"Indian Pottery"` by Adarsh Sahu, licensed under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Scaled and texture-compressed for WebGL vitrine integration.

---

## 3. Cultural Heritage Gallery

### 5. `cult_mahabalipuram_wall_001` — *Mahabalipuram Carved Stone Temple Wall Relief*
- **Creator:** Harex-Studio (https://sketchfab.com/HAREX-STUDIO)
- **Original Model Title:** *Photogrammetry of mahabalipuram temple wall*
- **Source URL:** https://sketchfab.com/3d-models/photogrammetry-of-mahabalipuram-temple-wall-801e36b73d6b49078d8914cb3cb0b73d
- **Licence:** `Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)` — https://creativecommons.org/licenses/by-nc/4.0/
- **Original Archive:** `public/assets/museum/imported-originals/photogrammetry_of_mahabalipuram_temple_wall.glb` (`4.09 MB`, `15,313` tris)
- **Optimized Archive:** `public/assets/museum/imported-optimized/photogrammetry_of_mahabalipuram_temple_wall.glb` (`1.09 MB`, `15,313` tris)
- **Modifications Made:** Upgraded legacy `KHR_materials_pbrSpecularGlossiness` material to standard Three.js PBR metallicRoughness; scaled width `8.69 m → 3.20 m` with `minY = 0`; compressed textures `<= 1024 px` WebP + Draco.
- **Attribution Text:** `"Photogrammetry of mahabalipuram temple wall"` by Harex-Studio, licensed under CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/). Non-commercial use only; converted to PBR metallicRoughness, rescaled, and compressed.

### 6. `cult_simma_yazhi_001` — *Tamil Simha Yazhi Stone Sculpture (Mahabalipuram)*
- **Creator:** Harex-Studio (https://sketchfab.com/HAREX-STUDIO)
- **Original Model Title:** *Photogrammetry of Tamil -Simma Yazhi*
- **Source URL:** https://sketchfab.com/3d-models/photogrammetry-of-tamil-simma-yazhi-d6e483e0dced4c0fafff33f406d49e73
- **Licence:** `Creative Commons Attribution-NonCommercial 4.0 International (CC BY-NC 4.0)` — https://creativecommons.org/licenses/by-nc/4.0/
- **Original Archive:** `public/assets/museum/imported-originals/photogrammetry_of_tamil_-simma_yazhi.glb` (`5.22 MB`, `27,624` tris)
- **Optimized Archive:** `public/assets/museum/imported-optimized/photogrammetry_of_tamil_-simma_yazhi.glb` (`1.42 MB`, `27,624` tris)
- **Modifications Made:** Upgraded legacy `KHR_materials_pbrSpecularGlossiness` to standard Three.js PBR metallicRoughness; scaled height `3.15 m → 1.55 m` with `minY = 0`; compressed textures `<= 1024 px` WebP + Draco.
- **Attribution Text:** `"Photogrammetry of Tamil -Simma Yazhi"` by Harex-Studio, licensed under CC BY-NC 4.0 (https://creativecommons.org/licenses/by-nc/4.0/). Non-commercial use only; converted to PBR metallicRoughness, rescaled, and compressed.

---

## 4. Excluded Assets (Preserved Untouched in `imported-originals/` Only)

- `teacupbowl_copper_01.glb` — `"Teacup/Bowl Copper 01"` by `jeff_severson` (`CC BY 4.0`, https://sketchfab.com/3d-models/teacupbowl-copper-01-dccaa4be4aa8461d9c99e8257adc36fe) — excluded per curator decision (real-time game prop, not an archaeological scan).
- `japan_statue_buddha_stand.glb` — `"Japan Statue Buddha Stand"` by `dartp` (`CC BY 4.0`, https://sketchfab.com/3d-models/japan-statue-buddha-stand-885f01a9d1ca4ddc918216f885d5bb1a) — excluded per curator decision (Japanese stylized asset outside South Indian museum scope).

---

## 5. National Art Gallery (24 Lightweight 2D Open-Access Artworks)

- `nag_tanjore_001` — *Thanjavur (Tanjore) Painting — Krishna* (Thanjavur Traditional School (Tamil Nadu), `Contemporary / Traditional Heritage Revival`) — Wikimedia Commons (`CC BY-SA 3.0`), https://commons.wikimedia.org/wiki/File%3AThanjavur_Painting.jpg
- `nag_mysore_001` — *Mysore Traditional Painting (Palace Pavilion)* (Mysore Classical School (Karnataka), `Traditional / Heritage Collection (Mysore Palace)`) — Wikimedia Commons (`CC BY 4.0`), https://commons.wikimedia.org/wiki/File%3AReligious_Painting_from_Mysore_Palace.jpg
- `nag_madhubani_001` — *Madhubani (Mithila) Painting — Ornate Elephant* (Mithila Folk Tradition (Bihar), `Contemporary Mithila Folk Work (verified CC0)`) — Wikimedia Commons (`CC0`), https://commons.wikimedia.org/wiki/File%3AMithila-Madhubani_Painting.jpg
- `nag_pattachitra_001` — *Odisha Pattachitra Narrative Scroll* (Raghurajpur Chitrakar Tradition (Odisha), `Traditional Living Tradition`) — Wikimedia Commons (`CC BY-SA 4.0`), https://commons.wikimedia.org/wiki/File%3AOdisha_Pattachitra_DSCN1052_04.jpg
- `nag_kalamkari_001` — *Kalamkari / Palampore Tree of Life Hanging* (Coromandel / Srikalahasti–Machilipatnam Kalamkari Tradition, `Late 18th Century (Public Domain Textile)`) — Wikimedia Commons (`Public domain`), https://commons.wikimedia.org/wiki/File%3A%E5%8D%B0%E5%BA%A6_%E7%94%9F%E5%91%BD%E4%B9%8B%E6%A8%B9%E7%B4%8B%E7%B9%AA%E6%9F%93%E6%8E%9B%E9%A3%BE.png
- `nag_miniature_mughal_001` — *A Feast for Babur Hosted by Jahangir Mirza in Ghazni* (Basavana (Imperial Mughal Atelier, reign of Akbar), `c. 1589 (CMA 2013.300, CC0 Open Access)`) — CMA Open Access (`CC0 1.0`), https://clevelandart.org/art/2013.300
- `nag_miniature_rajput_001` — *Maharana Jagat Singh II Hunting at Nahar Magra* (Jugarsi, son of Jiva (Mewar Rajput School), `1747 CE (CMA 1998.102, CC0 Open Access)`) — CMA Open Access (`CC0 1.0`), https://clevelandart.org/art/1998.102
- `nag_miniature_pahari_001` — *Krishna Awaiting Radha* (Northern India, Pahari Kingdoms (Kangra / Guler style), `c. 1750–1760 (CMA 1936.685, CC0 Open Access)`) — CMA Open Access (`CC0 1.0`), https://clevelandart.org/art/1936.685
- `nag_miniature_deccan_001` — *A Prince Riding a Composite Elephant* (Golconda School, Deccan Sultanates, `c. 1590 (CMA 2013.282, CC0 Open Access)`) — CMA Open Access (`CC0 1.0`), https://clevelandart.org/art/2013.282
- `nag_miniature_rajasthani_001` — *Shri Raga, from a Ragamala (Garland of Melodies)* (Rajasthani Court Atelier (Northwestern India), `c. 1695 (CMA 1931.451, CC0 Open Access)`) — CMA Open Access (`CC0 1.0`), https://clevelandart.org/art/1931.451
- `nag_artist_ravi_varma_001` — *Damayanti Vanavasa (Damayanti in Exile)* (Raja Ravi Varma (1848–1906), `1894 (Public Domain Oil Painting)`) — Wikimedia Commons (`Public domain`), https://commons.wikimedia.org/wiki/File%3ARaja_Ravi_Varma%2C_Damayanti_Vanavasa.jpg
- `nag_artist_amrita_shergil_001` — *Amrita Sher-Gil with 'South Indian Villagers Going to Market' (1937)* (Amrita Sher-Gil (1913–1941), `1937 Archival Studio Photograph (Public Domain)`) — Wikimedia Commons (`Public domain`), https://commons.wikimedia.org/wiki/File%3AAmrita_Sher-Gil_painting_South_Indian_Villagers_Going_to_Market_1937_Simla.jpg
- `nag_artist_abanindranath_001` — *The Victory of Buddha (1914)* (Abanindranath Tagore (1871–1951), `1914 (Public Domain Wash Watercolour)`) — Wikimedia Commons (`Public domain`), https://commons.wikimedia.org/wiki/File%3AAbanindranath_Tagore_-_The_Victory_of_Buddha%2C_1914.jpg
- `nag_artist_jamini_roy_001` — *Untitled (Seated Cat)* (Jamini Roy (1887–1972), `Mid-20th Century Work (Wikimedia CC BY-SA 2.0)`) — Wikimedia Commons (`CC BY-SA 2.0`), https://commons.wikimedia.org/wiki/File%3AUntitled_%28Cat%29_by_Jamini_Roy.jpg
- `nag_artist_nandalal_bose_001` — *Untitled Brush Study ('To M. Patel')* (Nandalal Bose (1882–1966), `20th Century Work (Wikimedia CC BY-SA 2.0)`) — Wikimedia Commons (`CC BY-SA 2.0`), https://commons.wikimedia.org/wiki/File%3AUntitled_by_Nandalal_Bose.jpg
- `nag_modern_bengal_001` — *Meeting at the Staircase (Bengal School Modernism)* (Gaganendranath Tagore (1867–1938) — Bengal School Pioneer, `c. 1920–1925 (Public Domain, Victoria Memorial Hall)`) — Wikimedia Commons (`Public domain`), https://commons.wikimedia.org/wiki/File%3AGaganendranath_Tagore_-_Meeting_at_the_Staircase_-_Google_Art_Project.jpg
- `nag_modern_rabindranath_001` — *A Human Face (Modern Indian Expressionism)* (Rabindranath Tagore (1861–1941), `c. 1930s (Public Domain, Indian Museum Kolkata)`) — Wikimedia Commons (`Public domain`), https://commons.wikimedia.org/wiki/File%3AA_human_face%2C_painting_by_Rabindranath_Tagore%2C_Indian_Museum%2C_Kolkata.jpg
- `nag_modern_venkatappa_001` — *Burning of Lanka (South Indian–Bengal School Synthesis)* (K. Venkatappa (1886–1965) — Madras–Mysore–Bengal School, `1914 (Public Domain, Mysore/Bengal Movement)`) — Wikimedia Commons (`Public domain`), https://commons.wikimedia.org/wiki/File%3ABurning_of_Lanka.jpg
- `nag_modern_pag_001` — *Progressive Artists' Group & Contemporary Indian Visual Art* (Indian Modern & Contemporary Historiography (1947–Present), `1947–Present (Curatorial Synthesis Panel)`) — Virtual Museum Curatorial Chart (`CC BY 4.0`), https://govtmuseumchennai.org
- `nag_sculpture_bronze_001` — *Chola Bronze Tradition: Shiva and Parvati* (South India, Tamil Nadu, Chola Period Bronze Guild, `c. 1020–1040 CE (CMA 1961.94, CC0 Open Access)`) — CMA Open Access (`CC0 1.0`), https://clevelandart.org/art/1961.94
- `nag_sculpture_stone_001` — *Indian Stone Sculpture Tradition: Bodhisattva Lokeshvara* (Eastern India, Bihar, Pala Dynasty Stone Guild, `Late 11th Century CE (CMA 1991.155, CC0 Open Access)`) — CMA Open Access (`CC0 1.0`), https://clevelandart.org/art/1991.155
- `nag_heritage_ajanta_001` — *Ajanta Cave 1 Mural: Bodhisattva Padmapani* (Vakataka Court–Monastic Muralists (Ajanta Cave 1), `c. 450–490 CE (Public Domain Heritage Photograph)`) — Wikimedia Commons (`Public domain`), https://commons.wikimedia.org/wiki/File%3ABodhisattva_Padmapani%2C_cave_1%2C_Ajanta%2C_India.jpg
- `nag_heritage_temple_001` — *Brihadishvara Temple Vimana Walls (Thanjavur Architecture)* (Rajaraja Chola I Guild / Photographed by Capt. Linnaeus Tripe (1858), `Temple c. 1010 CE · Archival Plate 1858 (CMA 2020.210, CC0)`) — CMA Open Access (`CC0 1.0`), https://clevelandart.org/art/2020.210
- `nag_heritage_materials_001` — *Traditional Indian Painting Materials, Pigments & Techniques* (Indian Shilpa & Atelier Material Heritage, `Classical to Contemporary Craft Continuum`) — Virtual Museum Curatorial Chart (`CC BY 4.0`), https://govtmuseumchennai.org


---

## 6. Museum Facilities Pavilion (`mod_museum_facilities`) & Official Policy Advisory

- `mapboard.webp`, `dirboard.webp`, `rates.webp`, `menuboard.webp` — Custom bilingual English/Tamil museum visitor-service signage rendered specifically for this academic Virtual Museum project (`CC BY 4.0`).
- Official Museum Visitor Reference — Government Museum, Chennai Official Website: https://govtmuseumchennai.org/ (referenced strictly to advise visitors to verify live ticket rates, visiting hours, holidays, and official emergency contacts rather than hardcoding unverified figures).

---

## 7. Archaeology & Bronze and Cultural Heritage 2D Exhibits (Phase 7)

- `arch_coins_2d_001` — *Coin (Kushan Gold Dinar of Huvishka, c. 106–149 CE)* — The Cleveland Museum of Art, Anonymous Gift, `1999.227` (`CC0 1.0`, https://clevelandart.org/art/1999.227). Modified: resized to WebP (`1400x702` full, `512x257` thumb).
- `arch_casting_2d_001` — *Panchaloha-Lost-wax casting-Swamimalai-WUS-03162.jpg* — Rainer Halama (Wikimedia Commons), `CC BY-SA 4.0` (https://commons.wikimedia.org/wiki/File:Panchaloha-Lost-wax_casting-Swamimalai-WUS-03162.jpg). Modified: resized to WebP (`1400x933` full, `512x341` thumb).
- `cult_temple_arch_2d_001` — *Gopurams of the Madurai Meenakshi Temple, Madurai, Tamil Nadu, India (2010).jpg* — Maitreyo Bhattacharjee (Wikimedia Commons), `CC BY-SA 4.0` (https://commons.wikimedia.org/wiki/File:Gopurams_of_the_Madurai_Meenakshi_Temple,_Madurai,_Tamil_Nadu,_India_(2010).jpg). Modified: resized to WebP (`1050x1400` full, `384x512` thumb).
- `cult_craftsmanship_2d_001` — *A Dravidian architecture Pillar in Airavatesvara Temple, Darasuram @ Thanjavur district..JPG* — KARTY JazZ (Wikimedia Commons), `CC BY-SA 4.0` (https://commons.wikimedia.org/wiki/File:A_Dravidian_architecture_Pillar_in_Airavatesvara_Temple,_Darasuram_@_Thanjavur_district..JPG). Modified: resized to WebP (`1400x933` full, `512x341` thumb).

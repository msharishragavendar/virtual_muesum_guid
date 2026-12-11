# Museum RAG Architecture — 54-Question Evaluation Report

- **Dataset Size**: `54` questions (`38` English, `16` Tamil, `16` Critical Regression Tests)
- **Embedding Model**: `intfloat/multilingual-e5-small` (`384`-dim multilingual E5 normalized cosine)
- **Vector Database**: `FAISS IndexFlatIP + SQLite` (`306` indexed chunks)

## Aggregate Metrics

| Metric | Measured Score |
|---|---:|
| Precision@1 | `0.9815` |
| Precision@3 | `0.506` |
| Recall@3 | `0.9815` |
| Mean Reciprocal Rank (MRR) | `0.9815` |
| Intent Classification Accuracy | `1.0` |
| Entity Identification Accuracy | `0.9815` |
| Answer Groundedness | `0.9815` |
| Source Correctness | `1.0` |
| Navigation Destination Accuracy | `0.9815` |
| English Retrieval P@1 | `1.0` |
| Tamil Retrieval P@1 | `0.9375` |
| Section 20 Critical Regression Pass Rate | `1.0` |
| Mean / Max Latency | `105.17 ms` / `3214.32 ms` |

## Per-Query Evaluation Log

| ID | Lang | Expected Intent | Actual Intent | Top Entity | Nav Dest | Latency | Status |
|---|---|---|---|---|---|---:|---|
| R01 | en | `GALLERY_DIRECTORY` | `GALLERY_DIRECTORY` | `dir_museum_sections` | `dest-main-gallery` | 10.14ms | **PASS** |
| R02 | en | `GALLERY_DIRECTORY` | `GALLERY_DIRECTORY` | `dir_museum_sections` | `dest-main-gallery` | 0.16ms | **PASS** |
| R03 | en | `GALLERY_INFORMATION` | `GALLERY_INFORMATION` | `archaeology-bronze` | `dest-archaeology-bronze` | 7.86ms | **PASS** |
| R04 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `arch_nataraja_001` | `dest-archaeology-bronze` | 3214.32ms | **PASS** |
| R05 | en | `NAVIGATION_REQUEST` | `NAVIGATION_REQUEST` | `arch_coins_2d_001` | `dest-archaeology-bronze` | 54.6ms | **PASS** |
| R06 | en | `EDUCATIONAL_QUESTION` | `EDUCATIONAL_QUESTION` | `arch_casting_2d_001` | `dest-archaeology-bronze` | 51.82ms | **PASS** |
| R07 | en | `GALLERY_INFORMATION` | `GALLERY_INFORMATION` | `natural-history` | `dest-natural-history` | 0.2ms | **PASS** |
| R08 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `cult_temple_arch_2d_001` | `dest-cultural-heritage` | 55.25ms | **PASS** |
| R09 | en | `FACILITY_INFORMATION` | `FACILITY_INFORMATION` | `fac_reception_hub` | `dest-visitor-reception` | 53.04ms | **PASS** |
| R10 | en | `FACILITY_INFORMATION` | `FACILITY_INFORMATION` | `fac_drinking_water` | `None` | 53.24ms | **PASS** |
| R11 | en | `NAVIGATION_REQUEST` | `NAVIGATION_REQUEST` | `national-art-gallery` | `dest-national-art` | 53.29ms | **PASS** |
| R12 | en | `CURRENT_LOCATION_QUERY` | `CURRENT_LOCATION_QUERY` | `archaeology-bronze` | `dest-archaeology-bronze` | 0.22ms | **PASS** |
| R13 | en | `ARTIFACT_COMPARISON` | `ARTIFACT_COMPARISON` | `arch_nataraja_001` | `dest-archaeology-bronze` | 98.55ms | **PASS** |
| R14 | ta | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `arch_somaskanda_001` | `dest-archaeology-bronze` | 52.21ms | **PASS** |
| R15 | en | `MUSEUM_OVERVIEW` | `MUSEUM_OVERVIEW` | `vm_chennai_campus` | `dest-main-gallery` | 0.14ms | **PASS** |
| Q16 | ta | `GALLERY_DIRECTORY` | `GALLERY_DIRECTORY` | `dir_museum_sections` | `dest-main-gallery` | 0.15ms | **PASS** |
| Q17 | ta | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `exhibit_E01_obj0` | `dest-chola-bronze` | 53.64ms | **PASS** |
| Q18 | ta | `NAVIGATION_REQUEST` | `NAVIGATION_REQUEST` | `arch_coins_2d_001` | `dest-archaeology-bronze` | 54.43ms | **PASS** |
| Q19 | ta | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `nh_wildlife_tiger` | `dest-mammals-minerals` | 52.83ms | **PASS** |
| Q20 | ta | `FACILITY_INFORMATION` | `FACILITY_INFORMATION` | `fac_reception_hub` | `dest-visitor-reception` | 54.05ms | **PASS** |
| Q21 | ta | `FACILITY_INFORMATION` | `FACILITY_INFORMATION` | `fac_drinking_water` | `None` | 53.76ms | **PASS** |
| Q22 | ta | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `cult_temple_arch_2d_001` | `dest-cultural-heritage` | 63.26ms | **PASS** |
| Q23 | ta | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `cult_craftsmanship_2d_001` | `dest-cultural-heritage` | 57.72ms | **PASS** |
| Q24 | ta | `EDUCATIONAL_QUESTION` | `EDUCATIONAL_QUESTION` | `arch_casting_2d_001` | `dest-archaeology-bronze` | 52.87ms | **PASS** |
| Q25 | ta | `NAVIGATION_REQUEST` | `NAVIGATION_REQUEST` | `nag_artist_abanindranath_001` | `dest-classical-paintings` | 53.13ms | **WARN** |
| Q26 | ta | `CURRENT_LOCATION_QUERY` | `CURRENT_LOCATION_QUERY` | `natural-history` | `dest-natural-history` | 0.42ms | **PASS** |
| Q27 | ta | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `relief_east_02` | `dest-main-gallery` | 55.89ms | **PASS** |
| Q28 | ta | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `nh_wildlife_elephant` | `dest-mammals-minerals` | 51.35ms | **PASS** |
| Q29 | ta | `GALLERY_INFORMATION` | `GALLERY_INFORMATION` | `cultural-heritage` | `dest-cultural-heritage` | 0.29ms | **PASS** |
| Q30 | ta | `FACILITY_INFORMATION` | `FACILITY_INFORMATION` | `fac_ticket_plaza` | `dest-ticket-west` | 54.48ms | **PASS** |
| Q31 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `exhibit_E01_obj0` | `dest-chola-bronze` | 50.84ms | **PASS** |
| Q32 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `arch_buddha_001` | `dest-archaeology-bronze` | 54.45ms | **PASS** |
| Q33 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `arch_pottery_001` | `dest-archaeology-bronze` | 52.66ms | **PASS** |
| Q34 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `cult_mahabalipuram_wall_001` | `dest-cultural-heritage` | 54.21ms | **PASS** |
| Q35 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `cult_simma_yazhi_001` | `dest-cultural-heritage` | 52.44ms | **PASS** |
| Q36 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `cult_craftsmanship_2d_001` | `dest-cultural-heritage` | 52.85ms | **PASS** |
| Q37 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `nag_artist_ravi_varma_001` | `dest-classical-paintings` | 53.59ms | **PASS** |
| Q38 | en | `NAVIGATION_REQUEST` | `NAVIGATION_REQUEST` | `nag_tanjore_001` | `dest-national-art` | 52.0ms | **PASS** |
| Q39 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `nh_fossil_dinosaur` | `dest-titanosaur` | 49.59ms | **PASS** |
| Q40 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `nh_mineral_amethyst` | `dest-mammals-minerals` | 51.57ms | **PASS** |
| Q41 | en | `EDUCATIONAL_QUESTION` | `EDUCATIONAL_QUESTION` | `nh_wildlife_tiger` | `dest-mammals-minerals` | 50.21ms | **PASS** |
| Q42 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `exhibit_E10_obj0` | `dest-royal-manuscript` | 52.48ms | **PASS** |
| Q43 | en | `ARTIFACT_INFORMATION` | `ARTIFACT_INFORMATION` | `relief_east_01` | `dest-main-gallery` | 69.07ms | **PASS** |
| Q44 | en | `HERITAGE_INFORMATION` | `HERITAGE_INFORMATION` | `tl_indus_valley` | `dest-digital-experience` | 63.99ms | **WARN** |
| Q45 | en | `HERITAGE_INFORMATION` | `HERITAGE_INFORMATION` | `tl_chola_period` | `dest-digital-experience` | 61.86ms | **PASS** |
| Q46 | en | `FACILITY_INFORMATION` | `FACILITY_INFORMATION` | `fac_restrooms_pavilion` | `dest-restrooms-facilities` | 58.2ms | **PASS** |
| Q47 | en | `FACILITY_INFORMATION` | `FACILITY_INFORMATION` | `fac_lifts_accessible_wc` | `None` | 56.33ms | **PASS** |
| Q48 | en | `FACILITY_INFORMATION` | `FACILITY_INFORMATION` | `fac_ticket_plaza` | `dest-ticket-west` | 56.34ms | **PASS** |
| Q49 | en | `FACILITY_INFORMATION` | `FACILITY_INFORMATION` | `fac_bookshop_wing` | `dest-museum-bookshop` | 53.02ms | **PASS** |
| Q50 | en | `FACILITY_INFORMATION` | `FACILITY_INFORMATION` | `fac_tactile_route` | `dest-accessible-tactile` | 55.81ms | **PASS** |
| Q51 | en | `GALLERY_INFORMATION` | `GALLERY_INFORMATION` | `natural-history` | `dest-natural-history` | 0.22ms | **PASS** |
| Q52 | en | `ARTIFACT_COMPARISON` | `ARTIFACT_COMPARISON` | `cult_temple_arch_2d_001` | `dest-cultural-heritage` | 105.9ms | **PASS** |
| Q53 | en | `UNKNOWN_QUERY` | `UNKNOWN_QUERY` | `none` | `None` | 56.89ms | **PASS** |
| Q54 | en | `NAVIGATION_REQUEST` | `NAVIGATION_REQUEST` | `cultural-heritage` | `dest-cultural-heritage` | 51.12ms | **PASS** |

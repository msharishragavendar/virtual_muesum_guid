"""
Stage 10: Comprehensive 54-Question Bilingual RAG, Intent, Vector+BM25 Hybrid,
Spatial Awareness & Navigation Evaluation Suite (including all 15 Section-20 regression tests).
"""
from __future__ import annotations

import json
import time
from pathlib import Path
from typing import Any

from backend.answer_generation.generator import MuseumGuidePipeline
from backend.embeddings.embedder import MultilingualMuseumEmbedder
from backend.retrieval.hybrid_retriever import HybridMuseumRetriever
from backend.vector_store.faiss_store import FaissMuseumVectorStore

WORKSPACE = Path(__file__).resolve().parents[2]
EVAL_DIR = WORKSPACE / "museum-knowledge" / "evaluation"


def build_54_question_dataset() -> list[dict[str, Any]]:
    return [
        # --- CRITICAL SECTION 20 REGRESSION TESTS (R01..R15) ---
        {
            "query_id": "R01", "regression": True, "lang": "en",
            "question": "What galleries are available in this museum?",
            "expected_intent": "GALLERY_DIRECTORY",
            "expected_entity_ids": ["dir_museum_sections"],
            "expected_facts": ["Main Gallery", "Archaeology & Bronze", "Natural History", "National Art", "Cultural Heritage"],
            "expected_dest_id": "dest-main-gallery",
            "must_not_top_entity": "fac_drinking_water",
        },
        {
            "query_id": "R02", "regression": True, "lang": "en",
            "question": "How many exhibition galleries are there?",
            "expected_intent": "GALLERY_DIRECTORY",
            "expected_entity_ids": ["dir_museum_sections"],
            "expected_facts": ["6 exhibition galleries"],
            "expected_dest_id": "dest-main-gallery",
        },
        {
            "query_id": "R03", "regression": True, "lang": "en",
            "question": "What can I see in the Archaeology & Bronze Gallery?",
            "expected_intent": "GALLERY_INFORMATION",
            "expected_entity_ids": ["archaeology-bronze"],
            "expected_facts": ["Somaskanda", "Nataraja", "coins", "casting"],
            "expected_dest_id": "dest-archaeology-bronze",
        },
        {
            "query_id": "R04", "regression": True, "lang": "en",
            "question": "Tell me about Nataraja.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["arch_nataraja_001"],
            "expected_facts": ["Nataraja", "Ananda Tandava"],
            "expected_dest_id": "dest-archaeology-bronze",
            "current_gallery_id": "archaeology-bronze",
            "visitor_pose": {"x": 18.0, "y": 0.0, "z": -62.2},
        },
        {
            "query_id": "R05", "regression": True, "lang": "en",
            "question": "Where can I find the ancient coins?",
            "expected_intent": "NAVIGATION_REQUEST",
            "expected_entity_ids": ["arch_coins_2d_001"],
            "expected_facts": ["Huvishka", "Kushan"],
            "expected_dest_id": "dest-archaeology-bronze",
        },
        {
            "query_id": "R06", "regression": True, "lang": "en",
            "question": "What is the lost-wax casting technique?",
            "expected_intent": "EDUCATIONAL_QUESTION",
            "expected_entity_ids": ["arch_casting_2d_001"],
            "expected_facts": ["beeswax", "clay", "bronze"],
            "expected_dest_id": "dest-archaeology-bronze",
        },
        {
            "query_id": "R07", "regression": True, "lang": "en",
            "question": "What can I explore in Natural History?",
            "expected_intent": "GALLERY_INFORMATION",
            "expected_entity_ids": ["natural-history"],
            "expected_facts": ["28", "Fossils", "Wildlife"],
            "expected_dest_id": "dest-natural-history",
        },
        {
            "query_id": "R08", "regression": True, "lang": "en",
            "question": "Tell me about the Meenakshi Temple architecture exhibit.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["cult_temple_arch_2d_001"],
            "expected_facts": ["Madurai", "gopuram"],
            "expected_dest_id": "dest-cultural-heritage",
        },
        {
            "query_id": "R09", "regression": True, "lang": "en",
            "question": "What facilities are available in this museum?",
            "expected_intent": "FACILITY_INFORMATION",
            "expected_entity_ids": ["fac_reception_hub"],
            "expected_facts": ["Reception", "Information-Only"],
            "expected_dest_id": "dest-visitor-reception",
        },
        {
            "query_id": "R10", "regression": True, "lang": "en",
            "question": "Where can I find drinking water?",
            "expected_intent": "FACILITY_INFORMATION",
            "expected_entity_ids": ["fac_drinking_water"],
            "expected_facts": ["Unavailable in 3D"],
            "expected_dest_id": None,
        },
        {
            "query_id": "R11", "regression": True, "lang": "en",
            "question": "Take me to the National Art Gallery.",
            "expected_intent": "NAVIGATION_REQUEST",
            "expected_entity_ids": ["national-art-gallery"],
            "expected_facts": ["National Art Gallery"],
            "expected_dest_id": "dest-national-art",
        },
        {
            "query_id": "R12", "regression": True, "lang": "en",
            "question": "Which exhibits are available near my current location?",
            "expected_intent": "CURRENT_LOCATION_QUERY",
            "expected_entity_ids": ["archaeology-bronze", "arch_nataraja_001"],
            "expected_facts": ["Archaeology"],
            "expected_dest_id": "dest-archaeology-bronze",
            "current_gallery_id": "archaeology-bronze",
            "visitor_pose": {"x": 19.5, "y": 0.0, "z": -62.2},
        },
        {
            "query_id": "R13", "regression": True, "lang": "en",
            "question": "Compare Nataraja and Somaskanda.",
            "expected_intent": "ARTIFACT_COMPARISON",
            "expected_entity_ids": ["arch_nataraja_001", "arch_somaskanda_001"],
            "expected_facts": ["Nataraja", "Somaskanda"],
            "expected_dest_id": "dest-archaeology-bronze",
            "current_gallery_id": "archaeology-bronze",
        },
        {
            "query_id": "R14", "regression": True, "lang": "ta",
            "question": "Explain this exhibit in Tamil.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["arch_somaskanda_001"],
            "expected_facts": ["சோமாஸ்கந்தர்"],
            "expected_dest_id": "dest-archaeology-bronze",
            "selected_exhibit_id": "arch_somaskanda_001",
            "current_gallery_id": "archaeology-bronze",
        },
        {
            "query_id": "R15", "regression": True, "lang": "en",
            "question": "What is the history of this museum?",
            "expected_intent": "MUSEUM_OVERVIEW",
            "expected_entity_ids": ["vm_chennai_campus"],
            "expected_facts": ["1851", "Government Museum"],
            "expected_dest_id": "dest-main-gallery",
        },

        # --- TAMIL REGRESSION EQUIVALENTS & MULTILINGUAL QUERIES (Q16..Q30) ---
        {
            "query_id": "Q16", "regression": True, "lang": "ta",
            "question": "இந்த அருங்காட்சியகத்தில் என்னென்ன காட்சியகங்கள் உள்ளன?",
            "expected_intent": "GALLERY_DIRECTORY",
            "expected_entity_ids": ["dir_museum_sections"],
            "expected_facts": ["முதன்மைக் காட்சியகம்"],
            "expected_dest_id": "dest-main-gallery",
            "must_not_top_entity": "fac_drinking_water",
        },
        {
            "query_id": "Q17", "regression": False, "lang": "ta",
            "question": "நடராஜர் சிற்பம் பற்றி கூறுங்கள்.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["exhibit_E01_obj0"],
            "expected_facts": ["நடராஜர்"],
            "expected_dest_id": "dest-chola-bronze",
            "current_gallery_id": "main-gallery",
        },
        {
            "query_id": "Q18", "regression": False, "lang": "ta",
            "question": "பண்டைய இந்திய நாணயங்கள் எங்கே உள்ளன?",
            "expected_intent": "NAVIGATION_REQUEST",
            "expected_entity_ids": ["arch_coins_2d_001"],
            "expected_facts": ["நாணய"],
            "expected_dest_id": "dest-archaeology-bronze",
        },
        {
            "query_id": "Q19", "regression": False, "lang": "ta",
            "question": "வங்கப் புலி பற்றி கூறுங்கள்.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["nh_wildlife_tiger"],
            "expected_facts": ["புலி"],
            "expected_dest_id": "dest-mammals-minerals",
        },
        {
            "query_id": "Q20", "regression": False, "lang": "ta",
            "question": "பார்வையாளர் வரவேற்பு மையத்திற்கு வழி காட்டு.",
            "expected_intent": "FACILITY_INFORMATION",
            "expected_entity_ids": ["fac_reception_hub"],
            "expected_facts": ["வரவேற்பு"],
            "expected_dest_id": "dest-visitor-reception",
        },
        {
            "query_id": "Q21", "regression": False, "lang": "ta",
            "question": "குடிநீர் வசதி எங்கே உள்ளது?",
            "expected_intent": "FACILITY_INFORMATION",
            "expected_entity_ids": ["fac_drinking_water"],
            "expected_facts": ["குடிநீர்"],
            "expected_dest_id": None,
        },
        {
            "query_id": "Q22", "regression": False, "lang": "ta",
            "question": "மதுரை மீனாட்சி கோபுரம் பற்றி விளக்குங்கள்.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["cult_temple_arch_2d_001"],
            "expected_facts": ["மீனாட்சி"],
            "expected_dest_id": "dest-cultural-heritage",
        },
        {
            "query_id": "Q23", "regression": False, "lang": "ta",
            "question": "தாராசுரம் ஐராவதேஸ்வரர் கோயில் தூண் பற்றி கூறுங்கள்.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["cult_craftsmanship_2d_001"],
            "expected_facts": ["தாராசுரம்"],
            "expected_dest_id": "dest-cultural-heritage",
        },
        {
            "query_id": "Q24", "regression": False, "lang": "ta",
            "question": "மெழுகு இழப்பு வார்ப்பு முறை என்றால் என்ன?",
            "expected_intent": "EDUCATIONAL_QUESTION",
            "expected_entity_ids": ["arch_casting_2d_001"],
            "expected_facts": ["மெழுகு"],
            "expected_dest_id": "dest-archaeology-bronze",
        },
        {
            "query_id": "Q25", "regression": False, "lang": "ta",
            "question": "தேசிய கலைக் காட்சியகத்திற்கு எப்படி செல்வது?",
            "expected_intent": "NAVIGATION_REQUEST",
            "expected_entity_ids": ["national-art-gallery"],
            "expected_facts": ["தேசிய கலை"],
            "expected_dest_id": "dest-national-art",
        },
        {
            "query_id": "Q26", "regression": False, "lang": "ta",
            "question": "இந்தக் கூடத்தில் என்ன பார்க்கலாம்?",
            "expected_intent": "CURRENT_LOCATION_QUERY",
            "expected_entity_ids": ["natural-history"],
            "expected_facts": ["இயற்கை வரலாற்று"],
            "expected_dest_id": "dest-natural-history",
            "current_gallery_id": "natural-history",
            "visitor_pose": {"x": 52.98, "y": 0.0, "z": -5.0},
        },
        {
            "query_id": "Q27", "regression": False, "lang": "ta",
            "question": "அமராவதி புடைப்புச் சிற்பம் பற்றி கூறுங்கள்.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["relief_east_01", "relief_east_02"],
            "expected_facts": ["அமராவதி"],
            "expected_dest_id": "dest-main-gallery",
        },
        {
            "query_id": "Q28", "regression": False, "lang": "ta",
            "question": "இந்திய யானை பற்றி கூறுங்கள்.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["nh_wildlife_elephant"],
            "expected_facts": ["யானை"],
            "expected_dest_id": "dest-mammals-minerals",
        },
        {
            "query_id": "Q29", "regression": False, "lang": "ta",
            "question": "இந்தியப் பட்டு நெசவு மற்றும் பண்பாட்டு மரபுக் கூடம் பற்றி கூறுங்கள்.",
            "expected_intent": "GALLERY_INFORMATION",
            "expected_entity_ids": ["cultural-heritage"],
            "expected_facts": ["பண்பாட்டு மரபு"],
            "expected_dest_id": "dest-cultural-heritage",
        },
        {
            "query_id": "Q30", "regression": False, "lang": "ta",
            "question": "நுழைவுச் சீட்டு கட்டணம் மற்றும் பார்வை நேரம் என்ன?",
            "expected_intent": "FACILITY_INFORMATION",
            "expected_entity_ids": ["fac_ticket_plaza", "fac_rates_advisory"],
            "expected_facts": ["govtmuseumchennai.org"],
            "expected_dest_id": "dest-ticket-west",
        },

        # --- ENGLISH ARTIFACT, HISTORY, HERITAGE, FACILITY & EDGE CASES (Q31..Q54) ---
        {
            "query_id": "Q31", "regression": False, "lang": "en",
            "question": "Tell me about Nataraja.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["exhibit_E01_obj0"],
            "expected_facts": ["Cleveland Museum of Art", "1930.331"],
            "expected_dest_id": "dest-chola-bronze",
            "current_gallery_id": "main-gallery",
        },
        {
            "query_id": "Q32", "regression": False, "lang": "en",
            "question": "What is the provenance of the Earth-Touching Buddha sculpture?",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["arch_buddha_001"],
            "expected_facts": ["Thai", "15th"],
            "expected_dest_id": "dest-archaeology-bronze",
        },
        {
            "query_id": "Q33", "regression": False, "lang": "en",
            "question": "Tell me about the Indian earthenware pottery ensemble.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["arch_pottery_001"],
            "expected_facts": ["terracotta", "earthenware"],
            "expected_dest_id": "dest-archaeology-bronze",
        },
        {
            "query_id": "Q34", "regression": False, "lang": "en",
            "question": "Explain the Mahabalipuram carved stone temple wall relief.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["cult_mahabalipuram_wall_001"],
            "expected_facts": ["Mahabalipuram"],
            "expected_dest_id": "dest-cultural-heritage",
        },
        {
            "query_id": "Q35", "regression": False, "lang": "en",
            "question": "What is the Tamil Simha Yazhi sculpture?",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["cult_simma_yazhi_001"],
            "expected_facts": ["Simha Yazhi", "Mahabalipuram"],
            "expected_dest_id": "dest-cultural-heritage",
        },
        {
            "query_id": "Q36", "regression": False, "lang": "en",
            "question": "Describe the Airavatesvara temple pillar craftsmanship.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["cult_craftsmanship_2d_001"],
            "expected_facts": ["Darasuram", "Chola"],
            "expected_dest_id": "dest-cultural-heritage",
        },
        {
            "query_id": "Q37", "regression": False, "lang": "en",
            "question": "Tell me about Raja Ravi Varma's Damayanti painting.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["nag_artist_ravi_varma_001"],
            "expected_facts": ["Raja Ravi Varma"],
            "expected_dest_id": "dest-classical-paintings",
        },
        {
            "query_id": "Q38", "regression": False, "lang": "en",
            "question": "Where can I view Tanjore paintings in National Art Gallery?",
            "expected_intent": "NAVIGATION_REQUEST",
            "expected_entity_ids": ["nag_tanjore_001"],
            "expected_facts": ["Thanjavur"],
            "expected_dest_id": "dest-national-art",
        },
        {
            "query_id": "Q39", "regression": False, "lang": "en",
            "question": "Tell me about Giraffatitan dinosaur fossil.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["nh_fossil_dinosaur"],
            "expected_facts": ["Giraffatitan", "Jurassic"],
            "expected_dest_id": "dest-titanosaur",
        },
        {
            "query_id": "Q40", "regression": False, "lang": "en",
            "question": "Explain Amethyst geode crystals.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["nh_mineral_amethyst"],
            "expected_facts": ["Quartz", "Amethyst"],
            "expected_dest_id": "dest-mammals-minerals",
        },
        {
            "query_id": "Q41", "regression": False, "lang": "en",
            "question": "Give me a short explanation of Bengal Tiger for students.",
            "expected_intent": "EDUCATIONAL_QUESTION",
            "expected_entity_ids": ["nh_wildlife_tiger"],
            "expected_facts": ["Bengal Tiger"],
            "expected_dest_id": "dest-mammals-minerals",
        },
        {
            "query_id": "Q42", "regression": False, "lang": "en",
            "question": "Tell me about the Farhang-i Jahangiri royal manuscript.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["exhibit_E10_obj0"],
            "expected_facts": ["Farhang-i Jahangiri"],
            "expected_dest_id": "dest-royal-manuscript",
        },
        {
            "query_id": "Q43", "regression": False, "lang": "en",
            "question": "Tell me about the Amaravati Stupa Purnaghata relief.",
            "expected_intent": "ARTIFACT_INFORMATION",
            "expected_entity_ids": ["relief_east_01"],
            "expected_facts": ["Amaravati"],
            "expected_dest_id": "dest-main-gallery",
        },
        {
            "query_id": "Q44", "regression": False, "lang": "en",
            "question": "Tell me about Harappa and the Indus Valley Civilization.",
            "expected_intent": "HERITAGE_INFORMATION",
            "expected_entity_ids": ["site_harappa", "tl_indus_valley"],
            "expected_facts": ["Harappa"],
            "expected_dest_id": "dest-digital-experience",
        },
        {
            "query_id": "Q45", "regression": False, "lang": "en",
            "question": "What happened during the Chola period in India?",
            "expected_intent": "HERITAGE_INFORMATION",
            "expected_entity_ids": ["tl_chola_period"],
            "expected_facts": ["Chola"],
            "expected_dest_id": "dest-digital-experience",
        },
        {
            "query_id": "Q46", "regression": False, "lang": "en",
            "question": "Where are the restrooms located?",
            "expected_intent": "FACILITY_INFORMATION",
            "expected_entity_ids": ["fac_restrooms_pavilion"],
            "expected_facts": ["Visitor Facilities Pavilion"],
            "expected_dest_id": "dest-restrooms-facilities",
        },
        {
            "query_id": "Q47", "regression": False, "lang": "en",
            "question": "Are elevators or lifts modeled inside the museum?",
            "expected_intent": "FACILITY_INFORMATION",
            "expected_entity_ids": ["fac_lifts_accessible_wc"],
            "expected_facts": ["Unavailable in 3D"],
            "expected_dest_id": None,
        },
        {
            "query_id": "Q48", "regression": False, "lang": "en",
            "question": "What are the ticket prices and opening hours?",
            "expected_intent": "FACILITY_INFORMATION",
            "expected_entity_ids": ["fac_ticket_plaza", "fac_rates_advisory"],
            "expected_facts": ["govtmuseumchennai.org"],
            "expected_dest_id": "dest-ticket-west",
        },
        {
            "query_id": "Q49", "regression": False, "lang": "en",
            "question": "Where is the museum bookshop?",
            "expected_intent": "FACILITY_INFORMATION",
            "expected_entity_ids": ["fac_bookshop_wing"],
            "expected_facts": ["West Wing"],
            "expected_dest_id": "dest-museum-bookshop",
        },
        {
            "query_id": "Q50", "regression": False, "lang": "en",
            "question": "Tell me about the tactile accessibility route.",
            "expected_intent": "FACILITY_INFORMATION",
            "expected_entity_ids": ["fac_tactile_route"],
            "expected_facts": ["tactile"],
            "expected_dest_id": "dest-accessible-tactile",
        },
        {
            "query_id": "Q51", "regression": False, "lang": "en",
            "question": "How many exhibits are in the Natural History Gallery?",
            "expected_intent": "GALLERY_INFORMATION",
            "expected_entity_ids": ["natural-history"],
            "expected_facts": ["28"],
            "expected_dest_id": "dest-natural-history",
        },
        {
            "query_id": "Q52", "regression": False, "lang": "en",
            "question": "Compare Madurai Meenakshi Gopuram and Airavatesvara temple pillar.",
            "expected_intent": "ARTIFACT_COMPARISON",
            "expected_entity_ids": ["cult_temple_arch_2d_001", "cult_craftsmanship_2d_001"],
            "expected_facts": ["Gopuram", "Airavatesvara"],
            "expected_dest_id": "dest-cultural-heritage",
        },
        {
            "query_id": "Q53", "regression": False, "lang": "en",
            "question": "Tell me about the Mona Lisa painting by Leonardo da Vinci.",
            "expected_intent": "UNKNOWN_QUERY",
            "expected_entity_ids": [],
            "expected_facts": ["could not find"],
            "expected_dest_id": None,
        },
        {
            "query_id": "Q54", "regression": False, "lang": "en",
            "question": "Guide me to the Cultural Heritage Gallery.",
            "expected_intent": "NAVIGATION_REQUEST",
            "expected_entity_ids": ["cultural-heritage"],
            "expected_facts": ["Cultural Heritage"],
            "expected_dest_id": "dest-cultural-heritage",
        },
    ]


def evaluate_retrieval() -> dict[str, Any]:
    EVAL_DIR.mkdir(parents=True, exist_ok=True)
    dataset = build_54_question_dataset()

    ds_payload = {"schema_version": "2.0.0", "total_questions": len(dataset), "questions": dataset}
    for p in (WORKSPACE / "museum_rag_evaluation_dataset.json", EVAL_DIR / "museum_rag_evaluation_dataset.json"):
        p.write_text(json.dumps(ds_payload, indent=2, ensure_ascii=False), encoding="utf-8")

    embedder = MultilingualMuseumEmbedder()
    store = FaissMuseumVectorStore()
    store.load()
    retriever = HybridMuseumRetriever(store, embedder)
    pipeline = MuseumGuidePipeline(retriever)

    rows: list[dict[str, Any]] = []
    for q in dataset:
        res = pipeline.answer(
            query=q["question"],
            preferred_lang=q["lang"],
            current_gallery_id=q.get("current_gallery_id"),
            visitor_pose=q.get("visitor_pose"),
            selected_exhibit_id=q.get("selected_exhibit_id"),
        )
        retrieved = res["retrieved_entity_ids"]
        exp = q["expected_entity_ids"]
        top1 = retrieved[0] if retrieved else None

        # MRR & Precision/Recall
        if not exp:
            p_at_1 = 1.0 if not retrieved else 0.0
            p_at_3 = 1.0 if not retrieved else 0.0
            r_at_3 = 1.0 if not retrieved else 0.0
            mrr = 1.0 if not retrieved else 0.0
        else:
            p_at_1 = 1.0 if top1 in exp else 0.0
            k3 = retrieved[:3]
            hits_k3 = sum(1 for eid in k3 if eid in exp)
            p_at_3 = hits_k3 / max(1, len(k3))
            r_at_3 = sum(1 for eid in exp if eid in k3) / len(exp)
            rank_hit = next((i + 1 for i, eid in enumerate(retrieved) if eid in exp), None)
            mrr = (1.0 / rank_hit) if rank_hit else 0.0

        # Regression negative guard (drinking water must never be primary on gallery dir!)
        must_not = q.get("must_not_top_entity")
        neg_guard_ok = (top1 != must_not) if must_not else True

        ans_text = res["answer_ta"] if q["lang"] == "ta" else res["answer_en"]
        facts_ok = all(f.lower() in ans_text.lower() for f in q["expected_facts"])
        intent_ok = res["intent"] == q["expected_intent"]
        lang_ok = res["language"] == q["lang"] and (len(ans_text) > 15)
        nav_id = (res.get("navigation") or {}).get("destination_id")
        nav_ok = nav_id == q["expected_dest_id"]
        src_ok = True if not exp else (len(res["citations"]) > 0 and all(c["url"].startswith("http") for c in res["citations"]))
        grounded_ok = facts_ok and neg_guard_ok and src_ok

        rows.append({
            "query_id": q["query_id"],
            "regression": q["regression"],
            "lang": q["lang"],
            "question": q["question"],
            "expected_intent": q["expected_intent"],
            "actual_intent": res["intent"],
            "intent_ok": intent_ok,
            "expected_entity_ids": exp,
            "retrieved_entity_ids": retrieved,
            "p_at_1": round(p_at_1, 3),
            "p_at_3": round(p_at_3, 3),
            "r_at_3": round(r_at_3, 3),
            "mrr": round(mrr, 3),
            "expected_dest_id": q["expected_dest_id"],
            "actual_dest_id": nav_id,
            "nav_ok": nav_ok,
            "lang_ok": lang_ok,
            "source_ok": src_ok,
            "grounded_ok": grounded_ok,
            "neg_guard_ok": neg_guard_ok,
            "latency_ms": res["latency_ms"],
            "generation_mode": res["generation_mode"],
            "answer_preview": ans_text[:200],
        })

    def avg(xs: list[float]) -> float:
        return round(sum(xs) / max(1, len(xs)), 4)

    en_rows = [r for r in rows if r["lang"] == "en"]
    ta_rows = [r for r in rows if r["lang"] == "ta"]
    reg_rows = [r for r in rows if r["regression"]]

    summary = {
        "total_questions": len(rows),
        "english_questions": len(en_rows),
        "tamil_questions": len(ta_rows),
        "regression_questions": len(reg_rows),
        "embedding_model": embedder.model_name,
        "vector_database": "FAISS IndexFlatIP + SQLite",
        "metrics": {
            "precision_at_1": avg([r["p_at_1"] for r in rows]),
            "precision_at_3": avg([r["p_at_3"] for r in rows]),
            "recall_at_3": avg([r["r_at_3"] for r in rows]),
            "mrr": avg([r["mrr"] for r in rows]),
            "intent_classification_accuracy": avg([1.0 if r["intent_ok"] else 0.0 for r in rows]),
            "entity_identification_accuracy": avg([1.0 if r["p_at_1"] == 1.0 else 0.0 for r in rows]),
            "groundedness_rate": avg([1.0 if r["grounded_ok"] else 0.0 for r in rows]),
            "source_correctness_rate": avg([1.0 if r["source_ok"] else 0.0 for r in rows]),
            "navigation_destination_accuracy": avg([1.0 if r["nav_ok"] else 0.0 for r in rows]),
            "english_p_at_1": avg([r["p_at_1"] for r in en_rows]),
            "tamil_p_at_1": avg([r["p_at_1"] for r in ta_rows]),
            "regression_pass_rate": avg([1.0 if (r["grounded_ok"] and r["nav_ok"] and r["p_at_1"] == 1.0) else 0.0 for r in reg_rows]),
            "mean_latency_ms": round(sum(r["latency_ms"] for r in rows) / len(rows), 2),
            "max_latency_ms": round(max(r["latency_ms"] for r in rows), 2),
        },
    }

    payload = {"summary": summary, "results": rows}
    for p in (WORKSPACE / "museum_rag_evaluation_results.json", EVAL_DIR / "museum_rag_evaluation_results.json"):
        p.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")

    # Write markdown evaluation report
    m = summary["metrics"]
    md = [
        "# Museum RAG Architecture — 54-Question Evaluation Report",
        "",
        f"- **Dataset Size**: `{summary['total_questions']}` questions (`{summary['english_questions']}` English, `{summary['tamil_questions']}` Tamil, `{summary['regression_questions']}` Critical Regression Tests)",
        f"- **Embedding Model**: `{summary['embedding_model']}` (`384`-dim multilingual E5 normalized cosine)",
        f"- **Vector Database**: `{summary['vector_database']}` (`{store.index.ntotal}` indexed chunks)",
        "",
        "## Aggregate Metrics",
        "",
        f"| Metric | Measured Score |",
        "|---|---:|",
        f"| Precision@1 | `{m['precision_at_1']}` |",
        f"| Precision@3 | `{m['precision_at_3']}` |",
        f"| Recall@3 | `{m['recall_at_3']}` |",
        f"| Mean Reciprocal Rank (MRR) | `{m['mrr']}` |",
        f"| Intent Classification Accuracy | `{m['intent_classification_accuracy']}` |",
        f"| Entity Identification Accuracy | `{m['entity_identification_accuracy']}` |",
        f"| Answer Groundedness | `{m['groundedness_rate']}` |",
        f"| Source Correctness | `{m['source_correctness_rate']}` |",
        f"| Navigation Destination Accuracy | `{m['navigation_destination_accuracy']}` |",
        f"| English Retrieval P@1 | `{m['english_p_at_1']}` |",
        f"| Tamil Retrieval P@1 | `{m['tamil_p_at_1']}` |",
        f"| Section 20 Critical Regression Pass Rate | `{m['regression_pass_rate']}` |",
        f"| Mean / Max Latency | `{m['mean_latency_ms']} ms` / `{m['max_latency_ms']} ms` |",
        "",
        "## Per-Query Evaluation Log",
        "",
        "| ID | Lang | Expected Intent | Actual Intent | Top Entity | Nav Dest | Latency | Status |",
        "|---|---|---|---|---|---|---:|---|",
    ]
    for r in rows:
        top_e = r["retrieved_entity_ids"][0] if r["retrieved_entity_ids"] else "none"
        st = "PASS" if (r["grounded_ok"] and r["nav_ok"] and r["intent_ok"] and r["p_at_1"] == 1.0) else "WARN"
        md.append(
            f"| {r['query_id']} | {r['lang']} | `{r['expected_intent']}` | `{r['actual_intent']}` | `{top_e}` | `{r['actual_dest_id']}` | {r['latency_ms']}ms | **{st}** |"
        )

    rep_txt = "\n".join(md) + "\n"
    (WORKSPACE / "museum_rag_evaluation_report.md").write_text(rep_txt, encoding="utf-8")
    (WORKSPACE / "museum-knowledge" / "reports" / "museum_rag_evaluation_report.md").write_text(rep_txt, encoding="utf-8")

    print(json.dumps(summary, indent=2, ensure_ascii=False))
    warns = [r for r in rows if not (r["grounded_ok"] and r["nav_ok"] and r["intent_ok"] and r["p_at_1"] == 1.0)]
    for w in warns:
        print("WARN:", w["query_id"], w["question"], "-> intent=", w["actual_intent"], "top=", w["retrieved_entity_ids"][:2], "nav=", w["actual_dest_id"], "grounded=", w["grounded_ok"])
    return summary


if __name__ == "__main__":
    evaluate_retrieval()

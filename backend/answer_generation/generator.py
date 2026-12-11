"""
Stage 7 & 8: Grounded LLM / Bilingual Curator Answer Generator + Citation Formatter.
Routes structured queries directly to the canonical knowledge base, uses hybrid RAG retrieval
for open questions, invokes optional local Ollama (when enabled & available), and never
invents dates, facts, prices, or unavailable facility coordinates.
"""
from __future__ import annotations

import json
import math
import os
import re
import time
import urllib.request
from pathlib import Path
from typing import Any

from backend.conversation.session_manager import (
    ConversationSessionStore,
    SessionContext,
    resolve_followup,
)
from backend.query_router.classifier import QueryRoute, classify_query, extract_explicit_gallery
from backend.retrieval.hybrid_retriever import GENERIC_DOMAIN_WORDS, HybridMuseumRetriever, tokenize

WORKSPACE = Path(__file__).resolve().parents[2]
KB_PATH = WORKSPACE / "museum-knowledge" / "processed-data" / "museum_knowledge_base.json"
SOURCES_PATH = WORKSPACE / "museum-knowledge" / "source-registry" / "sources.json"


class MuseumGuidePipeline:
    """Unified query router + structured DB + hybrid FAISS/BM25 RAG + grounded generator."""

    def __init__(self, retriever: HybridMuseumRetriever, kb_path: Path = KB_PATH) -> None:
        self.retriever = retriever
        self.kb = json.loads(kb_path.read_text(encoding="utf-8"))
        self.galleries_by_id = {g["gallery_id"]: g for g in self.kb["galleries"]}
        self.exhibits_by_id = {e["exhibit_id"]: e for e in self.kb["exhibits"]}
        self.facilities_by_id = {f["facility_id"]: f for f in self.kb["facilities"]}
        self.learning_by_id = {d["learning_id"]: d for d in self.kb["digital_learning"]}
        self.nav_by_id = {n["destination_id"]: n for n in self.kb["navigation"]}
        src_data = json.loads(SOURCES_PATH.read_text(encoding="utf-8")) if SOURCES_PATH.exists() else {"sources": []}
        self.sources_by_id = {s["source_id"]: s for s in src_data.get("sources", [])}
        self.sessions = ConversationSessionStore()

    def _has_explicit_subject(self, query: str) -> bool:
        if extract_explicit_gallery(query):
            return True
        toks = [t for t in tokenize(query) if t not in GENERIC_DOMAIN_WORDS]
        ql = query.lower()
        # Coreference-only words must NOT count as a new explicit subject
        coref_noise = {
            "it", "its", "there", "them", "this", "that", "one", "first", "second", "third",
            "period", "era", "dynasty", "material", "made", "creator", "who", "similar",
            "related", "difference", "different", "gallery", "galleries", "contain", "contains",
            "belongs", "belong", "interesting", "thing", "important", "list", "show", "menu",
            "அதன்", "அது", "அங்கே", "அழைத்துச்", "செல்", "வழி", "காட்டு", "முதல்", "ஒன்று", "இரண்டாவது", "காலம்", "பொருள்", "யார்", "வேறுபாடு",
        }
        named = [t for t in toks if t not in coref_noise and len(t) >= 3]
        if named:
            return True
        return bool(
            re.search(
                r"\b(nataraja|somaskanda|buddha|pottery|tiger|elephant|peacock|fossil|fossils|dinosaur|titanosaur|quartz|amethyst|ruby|coin|coins|lost-wax|tanjore|ravi varma|sher-gil|jamini|abanindranath|nandalal|meenakshi|gopuram|darasuram|mahabalipuram|yazhi|amaravati|harappa|chola|drinking water|restroom|toilet|ticket|reception|elevator|lift|wheelchair|bookshop)\b",
                ql,
            )
        )

    @staticmethod
    def _dist3d(a: dict[str, float] | None, b: list[float] | None) -> float | None:
        if not a or not b or len(b) < 3:
            return None
        return round(
            math.sqrt((a["x"] - b[0]) ** 2 + (a.get("y", 0.0) - b[1]) ** 2 + (a["z"] - b[2]) ** 2),
            1,
        )

    def _entity_record(self, entity_id: str) -> dict[str, Any] | None:
        if entity_id == self.kb["museum"].get("museum_id"):
            return self.kb["museum"]
        return (
            self.exhibits_by_id.get(entity_id)
            or self.facilities_by_id.get(entity_id)
            or self.learning_by_id.get(entity_id)
            or self.galleries_by_id.get(entity_id)
        )

    def _citations_for_entities(self, entity_ids: list[str]) -> list[dict[str, Any]]:
        seen: set[str] = set()
        cits: list[dict[str, Any]] = []
        for eid in entity_ids:
            rec = self._entity_record(eid)
            if not rec:
                continue
            title = rec.get("exhibit_name") or rec.get("facility_name") or rec.get("gallery_name") or rec.get("title") or eid
            title_ta = rec.get("exhibit_name_ta") or rec.get("facility_name_ta") or rec.get("gallery_name_ta") or rec.get("title_ta") or title
            gal_id = rec.get("gallery_id", "museum-exterior")
            gal_name = self.galleries_by_id.get(gal_id, {}).get("gallery_name", "Virtual Museum")
            lic = rec.get("licence") or rec.get("verification_status", "Verified")
            for s in rec.get("source_references", []):
                if isinstance(s, str):
                    key = f"{eid}:{s}"
                    if key in seen:
                        continue
                    seen.add(key)
                    cits.append({"entity_id": eid, "title": title, "title_ta": title_ta, "gallery": gal_name, "creator": "Museum Archive", "url": s, "licence": lic, "verification_status": rec.get("verification_status", "verified")})
                elif isinstance(s, dict):
                    url = s.get("url", "https://govtmuseumchennai.org/")
                    key = f"{eid}:{url}"
                    if key in seen:
                        continue
                    seen.add(key)
                    cits.append({
                        "entity_id": eid,
                        "title": s.get("title") or title,
                        "title_ta": title_ta,
                        "gallery": gal_name,
                        "creator": s.get("creator") or "Museum Collection",
                        "url": url,
                        "licence": lic,
                        "verification_status": rec.get("verification_status", "verified"),
                    })
        return cits

    def _maybe_ollama_polish(
        self,
        query: str,
        lang: str,
        grounded_context: str,
        fallback_answer: str,
    ) -> tuple[str, str]:
        """Optionally uses local Ollama (phi/llama2) ONLY if USE_MUSEUM_OLLAMA=1 and strictly bounded to context."""
        if os.environ.get("USE_MUSEUM_OLLAMA") != "1":
            return fallback_answer, "grounded-canonical-synthesizer"
        model = os.environ.get("MUSEUM_OLLAMA_MODEL", "phi")
        prompt = (
            f"You are an academic museum guide. Answer ONLY using the verified context below. "
            f"Do NOT invent any dates, prices, or facts. Reply concisely in {'Tamil' if lang == 'ta' else 'English'}.\n\n"
            f"Verified Context:\n{grounded_context}\n\nVisitor Question: {query}\nAnswer:"
        )
        try:
            req = urllib.request.Request(
                "http://127.0.0.1:11434/api/generate",
                data=json.dumps({"model": model, "prompt": prompt, "stream": False}).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            with urllib.request.urlopen(req, timeout=8) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                txt = (data.get("response") or "").strip()
                if txt:
                    return txt, f"ollama-{model}"
        except Exception:
            pass
        return fallback_answer, "grounded-canonical-synthesizer"

    def _nav_payload(
        self,
        dest_id: str | None,
        visitor_pose: dict[str, float] | None,
        target_coords: list[float] | None = None,
    ) -> dict[str, Any] | None:
        if not dest_id or dest_id not in self.nav_by_id:
            return None
        dest = self.nav_by_id[dest_id]
        coords = target_coords or dest["coordinates"]
        dist = self._dist3d(visitor_pose, coords)
        return {
            "destination_id": dest_id,
            "name": dest["name"],
            "zone": dest["zone"],
            "coordinates": coords,
            "approx_distance_m": dist,
            "already_nearby": dist is not None and dist <= 5.0,
        }

    def _find_related_exhibits(self, entity_id: str, limit: int = 3) -> list[dict[str, Any]]:
        anchor = self.exhibits_by_id.get(entity_id)
        if not anchor:
            return []
        same_cat = [
            e for e in self.kb["exhibits"]
            if e["exhibit_id"] != entity_id
            and (e["category"] == anchor["category"] or e["gallery_id"] == anchor["gallery_id"])
        ]
        same_cat.sort(
            key=lambda e: (
                0 if e["category"] == anchor["category"] and e["gallery_id"] == anchor["gallery_id"]
                else 1 if e["category"] == anchor["category"]
                else 2
            )
        )
        return same_cat[:limit]

    def _artifact_card(self, ex: dict[str, Any]) -> dict[str, Any]:
        g = self.galleries_by_id.get(ex["gallery_id"], {})
        return {
            "exhibit_id": ex["exhibit_id"],
            "title": ex["exhibit_name"],
            "title_ta": ex["exhibit_name_ta"],
            "gallery_id": ex["gallery_id"],
            "gallery_name": g.get("gallery_name", ex["gallery_id"]),
            "gallery_name_ta": g.get("gallery_name_ta", ex["gallery_id"]),
            "period": ex.get("historical_period", ""),
            "material": ex.get("material", ""),
            "origin": ex.get("origin", ""),
            "image_reference": ex.get("image_reference"),
            "has_3d_model": bool(ex.get("model_reference")),
        }

    def answer(
        self,
        query: str,
        preferred_lang: str = "en",
        current_gallery_id: str | None = None,
        visitor_pose: dict[str, float] | None = None,
        selected_exhibit_id: str | None = None,
        session_id: str | None = None,
    ) -> dict[str, Any]:
        t0 = time.perf_counter()
        lang: str = "ta" if preferred_lang == "ta" else "en"
        route: QueryRoute = classify_query(query, lang, selected_exhibit_id)
        eff_lang: str = route.language
        sess: SessionContext | None = (
            self.sessions.get_or_create(session_id, eff_lang) if session_id else None
        )

        # --- CONVERSATIONAL SESSION FOLLOW-UP RESOLUTION ---
        if sess and not route.is_deictic_current_exhibit and route.intent not in ("GALLERY_DIRECTORY", "MUSEUM_OVERVIEW"):
            has_subject = self._has_explicit_subject(query)
            fu = resolve_followup(query, sess, route.explicit_gallery_id, has_subject)

            if fu.kind == "COMPARE_RECENT" and fu.target_entity_id and fu.second_entity_id:
                ea = self.exhibits_by_id.get(fu.target_entity_id)
                eb = self.exhibits_by_id.get(fu.second_entity_id)
                if ea and eb:
                    ga = self.galleries_by_id.get(ea["gallery_id"], {}).get("gallery_name", ea["gallery_id"])
                    gb = self.galleries_by_id.get(eb["gallery_id"], {}).get("gallery_name", eb["gallery_id"])
                    ans_en = (
                        f"Comparing {ea['exhibit_name']} and {eb['exhibit_name']}:\n"
                        f"• {ea['exhibit_name']} ({ga}) — Period: {ea['historical_period']}, Material: {ea['material']}. {ea['description']}\n"
                        f"• {eb['exhibit_name']} ({gb}) — Period: {eb['historical_period']}, Material: {eb['material']}. {eb['description']}"
                    )
                    ans_ta = (
                        f"{ea['exhibit_name_ta']} மற்றும் {eb['exhibit_name_ta']} ஒப்பீடு:\n"
                        f"• {ea['exhibit_name_ta']} ({ea['historical_period']}, {ea['material']}): {ea['description_ta']}\n"
                        f"• {eb['exhibit_name_ta']} ({eb['historical_period']}, {eb['material']}): {eb['description_ta']}"
                    )
                    route.intent = "ARTIFACT_COMPARISON"
                    nav = self._nav_payload(eb["navigation_destination_id"], visitor_pose, eb.get("world_coordinates"))
                    return self._finish(
                        t0, query, route, eff_lang, ans_en, ans_ta,
                        [f"cmp_{ea['exhibit_id']}", f"cmp_{eb['exhibit_id']}"],
                        [ea["exhibit_id"], eb["exhibit_id"]], nav, "conversational-comparison",
                        sess=sess, primary_type="artifact", primary_gal=eb["gallery_id"],
                        card_type="comparison",
                        card_data={"comparison_pair": [self._artifact_card(ea), self._artifact_card(eb)]},
                    )

            if fu.kind == "SIMILAR_EXHIBITS" and fu.target_entity_id:
                rel = self._find_related_exhibits(fu.target_entity_id, limit=3)
                anchor = self.exhibits_by_id.get(fu.target_entity_id)
                if rel and anchor:
                    items_en = [f"{i+1}. {r['exhibit_name']} ({self.galleries_by_id[r['gallery_id']]['gallery_name']} — {r['historical_period']})" for i, r in enumerate(rel)]
                    items_ta = [f"{i+1}. {r['exhibit_name_ta']} ({self.galleries_by_id[r['gallery_id']]['gallery_name_ta']})" for i, r in enumerate(rel)]
                    ans_en = (
                        f"Yes! Related exhibits connected to {anchor['exhibit_name']} include:\n"
                        + "\n".join(items_en)
                        + "\nYou can ask me to explain any of them or say \"Take me to the first one.\""
                    )
                    ans_ta = (
                        f"ஆம்! {anchor['exhibit_name_ta']} உடன் தொடர்புடைய காட்சிகள்:\n"
                        + "\n".join(items_ta)
                        + "\n\"முதல் ஒன்றுக்கு அழைத்துச் செல்\" என்று கூறினால் வழிகாட்டுவேன்."
                    )
                    first_rel = rel[0]
                    nav = self._nav_payload(first_rel["navigation_destination_id"], visitor_pose, first_rel.get("world_coordinates"))
                    return self._finish(
                        t0, query, route, eff_lang, ans_en, ans_ta,
                        [f"sim_{r['exhibit_id']}" for r in rel],
                        [r["exhibit_id"] for r in rel], nav, "conversational-related",
                        sess=sess, primary_id=anchor["exhibit_id"], primary_type="artifact", primary_gal=anchor["gallery_id"],
                        suggested_ids=[r["exhibit_id"] for r in rel],
                        card_type="artifact",
                        card_data={"artifact": self._artifact_card(first_rel), "related_items": [self._artifact_card(r) for r in rel]},
                    )

            if fu.kind == "GALLERY_THERE_HIGHLIGHTS" and fu.target_entity_id in self.galleries_by_id:
                g = self.galleries_by_id[fu.target_entity_id]
                gal_ex = [self.exhibits_by_id[eid] for eid in g["exhibit_ids"] if eid in self.exhibits_by_id][:4]
                list_en = "\n".join(f"{i+1}. {e['exhibit_name']} ({e['historical_period']})" for i, e in enumerate(gal_ex))
                list_ta = "\n".join(f"{i+1}. {e['exhibit_name_ta']} ({e['historical_period']})" for i, e in enumerate(gal_ex))
                ans_en = f"Inside {g['gallery_name']}, you can explore:\n{list_en}\nWould you like details on any of these, or should I guide you there?"
                ans_ta = f"{g['gallery_name_ta']} கூடத்தில் நீங்கள் காணக்கூடியவை:\n{list_ta}\nஇவற்றில் எதைப் பற்றி அறிய விரும்புகிறீர்கள்?"
                route.intent = "GALLERY_INFORMATION"
                nav = self._nav_payload(g["navigation_destination_id"], visitor_pose)
                return self._finish(
                    t0, query, route, eff_lang, ans_en, ans_ta,
                    [f"gal_hi_{g['gallery_id']}"],
                    [g["gallery_id"]] + [e["exhibit_id"] for e in gal_ex[:3]],
                    nav, "conversational-gallery-highlights",
                    sess=sess, primary_id=g["gallery_id"], primary_type="gallery", primary_gal=g["gallery_id"],
                    suggested_ids=[e["exhibit_id"] for e in gal_ex],
                    card_type="gallery_list",
                    card_data={"items": [self._artifact_card(e) for e in gal_ex]},
                )

            if fu.kind in ("PRONOUN_NAV", "ORDINAL_SELECT", "PRONOUN_DETAIL") and fu.target_entity_id:
                tid = fu.target_entity_id
                rec = self._entity_record(tid)
                if tid in self.facilities_by_id and rec:
                    is_nav = bool(rec.get("navigable"))
                    if fu.kind == "PRONOUN_NAV" and not is_nav:
                        ans_en = (
                            f"{rec['facility_name']} is listed as visitor information only and is not physically modeled as a 3D destination I can route to. "
                            f"{rec['availability_status']} Let me know if you'd like directions to Visitor Reception or Restrooms instead."
                        )
                        ans_ta = (
                            f"{rec['facility_name_ta']} என்பது தகவல் மட்டுமே; 3D வளாகத்தில் இதற்கான நேரடி வழிசெலுத்தல் இடம் அமைக்கப்படவில்லை. "
                            f"{rec['availability_status_ta']}"
                        )
                        route.intent = "FACILITY_INFORMATION"
                        return self._finish(
                            t0, query, route, eff_lang, ans_en, ans_ta,
                            [f"fac_{tid}"], [tid], None, "conversational-facility-guard",
                            sess=sess, primary_id=tid, primary_type="facility", primary_gal="museum-facilities",
                            card_type="facility",
                            card_data={"facility_name": rec["facility_name"], "navigable": False, "status": rec["availability_status"]},
                        )
                elif tid in self.galleries_by_id and rec:
                    nav = self._nav_payload(rec.get("navigation_destination_id"), visitor_pose)
                    ans_en = f"Certainly! I've prepared the indoor route to {rec['gallery_name']} ({rec['building']}). Click Start 3D Navigation below to follow the glowing A* path."
                    ans_ta = f"நிச்சயமாக! {rec['gallery_name_ta']} பகுதிக்கான 3D வழித்தடம் தயாராக உள்ளது. கீழே உள்ள வழிகாட்டியைத் தொடங்கு பொத்தானை அழுத்தவும்."
                    route.intent = "NAVIGATION_REQUEST"
                    return self._finish(
                        t0, query, route, eff_lang, ans_en, ans_ta,
                        [f"nav_{tid}"], [tid], nav, "conversational-navigation",
                        sess=sess, primary_id=tid, primary_type="gallery", primary_gal=tid,
                        card_type="navigation",
                    )
                elif tid in self.exhibits_by_id and rec:
                    gal_meta = self.galleries_by_id.get(rec["gallery_id"], {})
                    nav = self._nav_payload(rec.get("navigation_destination_id"), visitor_pose, rec.get("world_coordinates"))
                    if fu.kind == "PRONOUN_NAV" or fu.detail_aspect == "location":
                        route.intent = "NAVIGATION_REQUEST" if fu.kind == "PRONOUN_NAV" else "ARTIFACT_INFORMATION"
                        ans_en = f"{rec['exhibit_name']} is displayed in the {gal_meta.get('gallery_name', rec['gallery_id'])}. I've prepared the indoor route so you can walk straight there!"
                        ans_ta = f"{rec['exhibit_name_ta']} என்பது {gal_meta.get('gallery_name_ta', rec['gallery_id'])} கூடத்தில் உள்ளது. அங்கே செல்லும் A* வழித்தடம் தயாராக உள்ளது."
                    elif fu.detail_aspect == "creator":
                        src_creator = (rec.get("source_references") or [{}])[0].get("creator") or rec.get("origin") or "documented workshop tradition"
                        ans_en = f"{rec['exhibit_name']} is attributed to {rec.get('origin', 'verified museum provenance')} (documented source: {src_creator}). No undocumented individual maker name is recorded beyond this verified source."
                        ans_ta = f"{rec['exhibit_name_ta']} ({rec.get('historical_period', '')}) — ஆதாரம்/மரபு: {src_creator}."
                    elif fu.detail_aspect == "period":
                        ans_en = f"{rec['exhibit_name']} belongs to the period: {rec.get('historical_period', 'Unverified period')}."
                        ans_ta = f"{rec['exhibit_name_ta']} சேர்ந்த காலம்: {rec.get('historical_period', '')}."
                    elif fu.detail_aspect == "material":
                        ans_en = f"{rec['exhibit_name']} is crafted in {rec.get('material', 'verified material')} using {rec.get('technique', 'traditional craft')}."
                        ans_ta = f"{rec['exhibit_name_ta']} செய்யப்பட்ட பொருள்: {rec.get('material', '')} ({rec.get('technique', '')})."
                    else:
                        ans_en = f"{rec['exhibit_name']} ({gal_meta.get('gallery_name', rec['gallery_id'])} • {rec.get('historical_period', '')}): {rec.get('description', '')}"
                        ans_ta = f"{rec['exhibit_name_ta']} ({gal_meta.get('gallery_name_ta', rec['gallery_id'])}): {rec.get('description_ta', '')}"
                    return self._finish(
                        t0, query, route, eff_lang, ans_en, ans_ta,
                        [f"ctx_{tid}"], [tid], nav, "conversational-context",
                        sess=sess, primary_id=tid, primary_type="artifact", primary_gal=rec["gallery_id"],
                        card_type="navigation" if fu.kind == "PRONOUN_NAV" else "artifact",
                        card_data={"artifact": self._artifact_card(rec)},
                    )

        # --- STRUCTURED ROUTE 1: GENERAL GREETING ---
        if route.intent == "GENERAL_CONVERSATION":
            ans_en = (
                "Welcome to the Government Museum virtual experience!\n\n"
                "I'm your virtual museum guide. I can help you discover galleries, learn about historical artifacts, "
                "explore cultural heritage, find visitor facilities and navigate through the museum.\n\n"
                "What would you like to explore today?"
            )
            ans_ta = (
                "அரசு அருங்காட்சியக மெய்நிகர் அனுபவத்திற்கு நல்வரவு!\n\n"
                "நான் உங்கள் மெய்நிகர் அருங்காட்சியக வழிகாட்டி. காட்சியகங்களைக் கண்டறியவும், வரலாற்றுக் கலைப்பொருட்களைப் பற்றி அறியவும், "
                "பண்பாட்டு மரபை ஆராயவும், வசதிகளைக் கண்டறிந்து வழிசெலுத்தவும் உதவுவேன்.\n\n"
                "இன்று நீங்கள் எதை ஆராய விரும்புகிறீர்கள்?"
            )
            return self._finish(t0, query, route, eff_lang, ans_en, ans_ta, [], [], None, "conversational-greeting", sess=sess)

        # --- STRUCTURED ROUTE 2: GALLERY DIRECTORY ---
        if route.intent == "GALLERY_DIRECTORY":
            exhib_gals = [g for g in self.kb["galleries"] if g["gallery_category"] == "exhibition"]
            other_secs = [g for g in self.kb["galleries"] if g["gallery_category"] != "exhibition"]
            lines_en = [
                f"{i+1}. {g['gallery_name']} ({g['building']} — {len(g['exhibit_ids'])} items)"
                for i, g in enumerate(exhib_gals + other_secs)
            ]
            lines_ta = [
                f"{i+1}. {g['gallery_name_ta']} ({g['gallery_name']} — {len(g['exhibit_ids'])} காட்சிகள்)"
                for i, g in enumerate(exhib_gals + other_secs)
            ]
            ans_en = (
                f"The museum has {len(exhib_gals)} exhibition galleries plus 2 visitor/campus sections:\n"
                + "\n".join(lines_en)
                + "\nWhich gallery would you like to explore or navigate to?"
            )
            ans_ta = (
                f"இந்த அருங்காட்சியகத்தில் {len(exhib_gals)} கண்காட்சிக் கூடங்களும் 2 வளாகப் பிரிவுகளும் உள்ளன:\n"
                + "\n".join(lines_ta)
                + "\nஇவற்றில் எந்தக் கூடத்தை நீங்கள் பார்க்க விரும்புகிறீர்கள்?"
            )
            doc_ids = [f"chk_gal_{g['gallery_id']}_{eff_lang}" for g in self.kb["galleries"]]
            ent_ids = ["dir_museum_sections"] + [g["gallery_id"] for g in exhib_gals]
            gal_items = [
                {
                    "gallery_id": g["gallery_id"],
                    "name": g["gallery_name"],
                    "name_ta": g["gallery_name_ta"],
                    "count": len(g["exhibit_ids"]),
                    "nav_dest_id": g["navigation_destination_id"],
                }
                for g in exhib_gals
            ]
            return self._finish(
                t0, query, route, eff_lang, ans_en, ans_ta, doc_ids, ent_ids,
                self._nav_payload("dest-main-gallery", visitor_pose), "structured-directory",
                sess=sess, primary_id="dir_museum_sections", primary_type="gallery", primary_gal="main-gallery",
                card_type="gallery_list", card_data={"galleries": gal_items},
            )

        # --- STRUCTURED ROUTE 3: MUSEUM OVERVIEW ---
        if route.intent == "MUSEUM_OVERVIEW":
            m = self.kb["museum"]
            ans_en = f"{m['name']}: {m['overview']} {m['historical_background']} {m['general_visitor_info']}"
            ans_ta = f"{m['name_ta']}: {m['overview_ta']}"
            return self._finish(
                t0, query, route, eff_lang, ans_en, ans_ta, [f"chk_museum_overview_{eff_lang}"],
                [m["museum_id"]], self._nav_payload("dest-main-gallery", visitor_pose), "structured-overview",
                sess=sess, primary_id=m["museum_id"], primary_type="museum_overview", primary_gal="main-gallery",
            )

        # --- STRUCTURED ROUTE 4: SPECIFIC GALLERY INFORMATION (WITH OPTIONAL COMPOUND NAV!) ---
        if route.intent == "GALLERY_INFORMATION" and route.explicit_gallery_id in self.galleries_by_id:
            g = self.galleries_by_id[route.explicit_gallery_id]
            gal_ex = [self.exhibits_by_id[eid] for eid in g["exhibit_ids"] if eid in self.exhibits_by_id]
            sample = ", ".join(e["exhibit_name"] for e in gal_ex[:5])
            sample_ta = ", ".join(e["exhibit_name_ta"] for e in gal_ex[:5])
            count = len(g["exhibit_ids"])
            nav_pl = self._nav_payload(g["navigation_destination_id"], visitor_pose)
            ent_ids = [g["gallery_id"]] + [e["exhibit_id"] for e in gal_ex[:3]]
            extra_en = ""
            extra_ta = ""
            card_items = [self._artifact_card(e) for e in gal_ex[:4]]

            if route.compound_nav_query:
                sub_route = classify_query(route.compound_nav_query, eff_lang, selected_exhibit_id)
                sub_route.explicit_gallery_id = g["gallery_id"]
                sub_hits = self.retriever.retrieve(route.compound_nav_query, sub_route, g["gallery_id"], selected_exhibit_id, top_k=2)
                if sub_hits:
                    ex = self.exhibits_by_id.get(sub_hits[0]["entity_id"])
                    if ex:
                        nav_pl = self._nav_payload(ex.get("navigation_destination_id"), visitor_pose, ex.get("world_coordinates"))
                        ent_ids = [g["gallery_id"], ex["exhibit_id"]]
                        extra_en = f"\n\nI also found {ex['exhibit_name']} inside {g['gallery_name']} and prepared your indoor route there."
                        extra_ta = f"\n\nமேலும் {ex['exhibit_name_ta']} காட்சிக்கான A* வழித்தடமும் தயாராக உள்ளது."
                        card_items = [self._artifact_card(ex)] + [c for c in card_items if c["exhibit_id"] != ex["exhibit_id"]][:3]

            ans_en = (
                f"{g['gallery_name']} ({g['building']}) has {count} documented entries. {g['description']}"
                + (f" Highlights include {sample}." if sample else "")
                + extra_en
            )
            ans_ta = (
                f"{g['gallery_name_ta']} பகுதியில் {count} பதிவுகள் உள்ளன. {g['description_ta']}"
                + (f" முக்கியக் காட்சிகள்: {sample_ta}." if sample_ta else "")
                + extra_ta
            )
            doc_ids = [f"chk_gal_{g['gallery_id']}_{eff_lang}"]
            return self._finish(
                t0, query, route, eff_lang, ans_en, ans_ta, doc_ids, ent_ids, nav_pl, "structured-gallery",
                sess=sess, primary_id=g["gallery_id"], primary_type="gallery", primary_gal=g["gallery_id"],
                suggested_ids=[e["exhibit_id"] for e in gal_ex[:4]],
                card_type="gallery_list", card_data={"items": card_items},
            )

        # --- STRUCTURED ROUTE 5: CURRENT LOCATION / NEARBY EXHIBITS ---
        if route.intent == "CURRENT_LOCATION_QUERY":
            cur_gid = current_gallery_id or "main-gallery"
            g = self.galleries_by_id.get(cur_gid, self.galleries_by_id["main-gallery"])
            in_gal = [self.exhibits_by_id[eid] for eid in g["exhibit_ids"] if eid in self.exhibits_by_id]
            if visitor_pose:
                in_gal.sort(key=lambda e: self._dist3d(visitor_pose, e.get("world_coordinates")) or 999.0)
            if in_gal:
                top_near = in_gal[:4]
                list_en = "; ".join(
                    f"{e['exhibit_name']} ({self._dist3d(visitor_pose, e.get('world_coordinates'))}m)"
                    if visitor_pose and e.get("world_coordinates")
                    else e["exhibit_name"]
                    for e in top_near
                )
                list_ta = "; ".join(e["exhibit_name_ta"] for e in top_near)
                ans_en = f"You are currently in {g['gallery_name']} ({g['building']}). Nearby exhibits include: {list_en}."
                ans_ta = f"நீங்கள் தற்போது {g['gallery_name_ta']} பகுதியில் உள்ளீர்கள். அருகிலுள்ள காட்சிகள்: {list_ta}."
                ent_ids = [g["gallery_id"]] + [e["exhibit_id"] for e in top_near]
                first_nav = self._nav_payload(top_near[0]["navigation_destination_id"], visitor_pose, top_near[0].get("world_coordinates"))
            else:
                ans_en = f"You are currently in {g['gallery_name']}. {g['description']}"
                ans_ta = f"நீங்கள் தற்போது {g['gallery_name_ta']} பகுதியில் உள்ளீர்கள். {g['description_ta']}"
                ent_ids = [g["gallery_id"]]
                first_nav = self._nav_payload(g["navigation_destination_id"], visitor_pose)
            return self._finish(
                t0, query, route, eff_lang, ans_en, ans_ta, [f"chk_gal_{g['gallery_id']}_{eff_lang}"],
                ent_ids, first_nav, "spatial-proximity",
                sess=sess, primary_id=g["gallery_id"], primary_type="gallery", primary_gal=g["gallery_id"],
                suggested_ids=[e["exhibit_id"] for e in in_gal[:4]],
                card_type="gallery_list",
                card_data={"items": [self._artifact_card(e) for e in in_gal[:4]]},
            )

        # --- STRUCTURED ROUTE 6: COMPARISON OF TWO ARTIFACTS ---
        if route.intent == "ARTIFACT_COMPARISON" and route.comparison_parts:
            p1, p2 = route.comparison_parts
            r1 = classify_query(p1, eff_lang, selected_exhibit_id)
            r2 = classify_query(p2, eff_lang, selected_exhibit_id)
            r1.allowed_entity_types = {"artifact"}
            r2.allowed_entity_types = {"artifact"}
            h1 = self.retriever.retrieve(p1, r1, current_gallery_id, selected_exhibit_id, top_k=2)
            h2 = self.retriever.retrieve(p2, r2, current_gallery_id, selected_exhibit_id, top_k=3)
            hit_a = h1[0] if h1 else None
            hit_b = next((x for x in h2 if not hit_a or x["entity_id"] != hit_a["entity_id"]), None)
            if hit_a and hit_b:
                ea = self.exhibits_by_id.get(hit_a["entity_id"])
                eb = self.exhibits_by_id.get(hit_b["entity_id"])
                if ea and eb:
                    ans_en = (
                        f"Comparison of {ea['exhibit_name']} vs. {eb['exhibit_name']}:\n"
                        f"• {ea['exhibit_name']} ({self.galleries_by_id[ea['gallery_id']]['gallery_name']}, Period: {ea['historical_period']}, Material: {ea['material']}): {ea['description']}\n"
                        f"• {eb['exhibit_name']} ({self.galleries_by_id[eb['gallery_id']]['gallery_name']}, Period: {eb['historical_period']}, Material: {eb['material']}): {eb['description']}"
                    )
                    ans_ta = (
                        f"{ea['exhibit_name_ta']} மற்றும் {eb['exhibit_name_ta']} ஒப்பீடு:\n"
                        f"• {ea['exhibit_name_ta']}: {ea['description_ta']}\n"
                        f"• {eb['exhibit_name_ta']}: {eb['description_ta']}"
                    )
                    return self._finish(
                        t0, query, route, eff_lang, ans_en, ans_ta,
                        [hit_a["chunk_id"], hit_b["chunk_id"]],
                        [ea["exhibit_id"], eb["exhibit_id"]],
                        self._nav_payload(ea["navigation_destination_id"], visitor_pose, ea.get("world_coordinates")),
                        "hybrid-comparison",
                        sess=sess, primary_id=ea["exhibit_id"], primary_type="artifact", primary_gal=ea["gallery_id"],
                        card_type="comparison",
                        card_data={"comparison_pair": [self._artifact_card(ea), self._artifact_card(eb)]},
                    )

        # --- GENERAL HYBRID RAG RETRIEVAL (FAISS + BM25 + METADATA FILTER + SPATIAL RERANK) ---
        hits = self.retriever.retrieve(
            query, route, current_gallery_id=current_gallery_id, selected_exhibit_id=selected_exhibit_id, top_k=4
        )
        if not hits:
            # Explicit gallery fallback safeguard if user requested gallery navigation directly
            if route.explicit_gallery_id and route.explicit_gallery_id in self.galleries_by_id:
                g = self.galleries_by_id[route.explicit_gallery_id]
                nav_pl = self._nav_payload(g["navigation_destination_id"], visitor_pose)
                ans_en = f"Certainly! {g['gallery_name']} ({g['building']}) is ready to visit. Click Start 3D Navigation below to follow the A* indoor route."
                ans_ta = f"நிச்சயமாக! {g['gallery_name_ta']} பகுதிக்கான 3D வழித்தடம் தயாராக உள்ளது."
                return self._finish(
                    t0, query, route, eff_lang, ans_en, ans_ta,
                    [f"chk_gal_{g['gallery_id']}_{eff_lang}"], [g["gallery_id"]],
                    nav_pl, "explicit-gallery-route",
                    sess=sess, primary_id=g["gallery_id"], primary_type="gallery", primary_gal=g["gallery_id"],
                    card_type="navigation",
                )
            ans_en = (
                "I could not find verified information about that particular detail in our museum collection. "
                "Would you like me to show our six exhibition galleries or introduce highlights like the Chola Nataraja bronze?"
            )
            ans_ta = (
                "அருங்காட்சியகத் தொகுப்பில் இதற்கான சரிபார்க்கப்பட்ட விவரம் இல்லை. "
                "எங்கள் 6 காட்சியகங்கள் அல்லது சோழர் நடராஜர் போன்ற முக்கியக் காட்சிகளைப் பற்றி நான் விளக்கட்டுமா?"
            )
            route.intent = "UNKNOWN_QUERY"
            return self._finish(
                t0, query, route, eff_lang, ans_en, ans_ta, [], [], None, "conversational-clarification",
                sess=sess,
            )

        primary = hits[0]
        ent_id = primary["entity_id"]
        rec = self._entity_record(ent_id) or {}
        gal_id = primary["gallery_id"]
        gal_meta = self.galleries_by_id.get(gal_id, {})
        card_type = "text"
        card_data: dict[str, Any] = {}
        suggested_ids: list[str] | None = None

        # Build verified bilingual English + Tamil answer cleanly from canonical record
        if primary["entity_type"] == "facility":
            if "facilities" in query.lower() and not any(w in query.lower() for w in ("water", "ticket", "price", "hours", "reception", "restroom", "toilet", "lift", "parking", "first aid")):
                nav_names = ", ".join(f["facility_name"] for f in self.kb["facilities"] if f["navigable"])
                info_names = ", ".join(f["facility_name"] for f in self.kb["facilities"] if not f["navigable"])
                ans_en = (
                    f"Verified 3D Navigable Facilities: {nav_names}.\n"
                    f"Information-Only (Not Modeled in 3D GLB): {info_names}.\n"
                    f"You can also check https://govtmuseumchennai.org for live ticket rates and visiting hours."
                )
                ans_ta = (
                    "3D வளாகத்தில் உள்ள வசதிகள்: வரவேற்பு மையம், நுழைவுச் சீட்டு வளாகம், கழிவறைகள், சிற்றுண்டி மற்றும் புத்தக நிலையம், தொடு உணர்வு நடைபாதை, வெளியேறும் வழிகள். குடிநீர், பொருள் பாதுகாப்பு அறை, மின்தூக்கி மற்றும் முதலுதவி அறை ஆகியவை 'தகவல் மட்டும்' எனக் குறிக்கப்பட்டுள்ளன."
                )
                ent_ids = [f["facility_id"] for f in self.kb["facilities"][:4]]
                return self._finish(
                    t0, query, route, eff_lang, ans_en, ans_ta, [h["chunk_id"] for h in hits], ent_ids,
                    self._nav_payload("dest-visitor-reception", visitor_pose), "hybrid-facility-overview",
                    sess=sess, primary_id="fac_reception_hub", primary_type="facility", primary_gal="museum-facilities",
                    card_type="facility", card_data={"facility_name": "Museum Facilities Overview", "navigable": True, "status": nav_names},
                )

            f_status = "Available in 3D Scene (Navigable)" if rec.get("navigable") else "Unavailable in 3D Model (Information-Only)"
            ans_en = f"{rec.get('facility_name', primary['title'])} — {f_status}. {rec.get('description', primary['content'])} {rec.get('availability_status', '')}"
            ans_ta = f"{rec.get('facility_name_ta', primary['title'])}: {rec.get('description_ta', '')} {rec.get('availability_status_ta', '')}"
            nav_pl = self._nav_payload(rec.get("navigation_destination_id"), visitor_pose, rec.get("coordinates")) if rec.get("navigable") else None
            card_type = "facility"
            card_data = {
                "facility_name": rec.get("facility_name", primary["title"]),
                "navigable": bool(rec.get("navigable")),
                "status": rec.get("availability_status", ""),
            }
        elif primary["entity_type"] == "artifact":
            facts = rec.get("interesting_facts", [])
            fact_note = f" Verified highlight: {facts[0]}" if facts else ""
            ans_en = (
                f"{rec.get('exhibit_name', primary['title'])} ({gal_meta.get('gallery_name', gal_id)} • Period: {rec.get('historical_period', 'Unverified')} • Material: {rec.get('material', 'Verified medium')}). "
                f"{rec.get('description', '')}{fact_note}"
            )
            ans_ta = (
                f"{rec.get('exhibit_name_ta', primary['title'])} ({gal_meta.get('gallery_name_ta', gal_id)} • காலம்: {rec.get('historical_period', '')}). "
                f"{rec.get('description_ta', rec.get('description', ''))}"
            )
            nav_pl = self._nav_payload(rec.get("navigation_destination_id"), visitor_pose, rec.get("world_coordinates"))
            card_type = "artifact"
            card_data = {"artifact": self._artifact_card(rec)}
        elif primary["entity_type"] in ("heritage_site", "historical_timeline", "educational_quiz"):
            ans_en = f"{rec.get('title', primary['title'])} ({rec.get('period_or_region', '')}): {rec.get('description', primary['content'])}"
            ans_ta = f"{rec.get('title_ta', primary['title'])}: {rec.get('description_ta', rec.get('description', ''))}"
            nav_pl = self._nav_payload(rec.get("navigation_destination_id"), visitor_pose)
            card_type = "heritage"
        else:
            if route.intent == "NAVIGATION_REQUEST":
                ans_en = f"Certainly! I'll guide you to {gal_meta.get('gallery_name', primary['title'])} ({gal_meta.get('building', '')}). Click Start 3D Navigation below to follow the A* indoor path."
                ans_ta = f"நிச்சயமாக! {gal_meta.get('gallery_name_ta', primary['title'])} பகுதிக்கான 3D வழித்தடம் தயாராக உள்ளது."
                card_type = "navigation"
            else:
                ans_en = f"{gal_meta.get('gallery_name', primary['title'])}: {gal_meta.get('description', primary['content'])}"
                ans_ta = f"{gal_meta.get('gallery_name_ta', primary['title'])}: {gal_meta.get('description_ta', '')}"
                card_type = "gallery_list"
            nav_pl = self._nav_payload(gal_meta.get("navigation_destination_id"), visitor_pose)
            gal_ex_ids = gal_meta.get("exhibit_ids", [])[:4]
            suggested_ids = gal_ex_ids
            card_data = {"items": [self._artifact_card(self.exhibits_by_id[eid]) for eid in gal_ex_ids if eid in self.exhibits_by_id]}

        # Optional Ollama LLM polish if explicitly enabled on verified context
        grounded_ctx = "\n".join(f"[{h['entity_id']}] {h['content']}" for h in hits[:3])
        if eff_lang == "en":
            ans_en, mode = self._maybe_ollama_polish(query, "en", grounded_ctx, ans_en)
        else:
            ans_ta, mode = self._maybe_ollama_polish(query, "ta", grounded_ctx, ans_ta)

        return self._finish(
            t0, query, route, eff_lang, ans_en, ans_ta,
            [h["chunk_id"] for h in hits],
            [h["entity_id"] for h in hits],
            nav_pl,
            mode,
            hits=hits,
            sess=sess,
            primary_id=ent_id,
            primary_type=primary["entity_type"],
            primary_gal=gal_id,
            suggested_ids=suggested_ids,
            card_type=card_type,
            card_data=card_data,
        )

    def _finish(
        self,
        t0: float,
        query: str,
        route: QueryRoute,
        eff_lang: str,
        ans_en: str,
        ans_ta: str,
        doc_ids: list[str],
        entity_ids: list[str],
        nav_payload: dict[str, Any] | None,
        mode: str,
        hits: list[dict[str, Any]] | None = None,
        sess: SessionContext | None = None,
        primary_id: str | None = None,
        primary_type: str | None = None,
        primary_gal: str | None = None,
        suggested_ids: list[str] | None = None,
        card_type: str = "text",
        card_data: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        latency_ms = round((time.perf_counter() - t0) * 1000.0, 2)
        citations = self._citations_for_entities(entity_ids)
        if sess is not None:
            pid = primary_id or (entity_ids[0] if entity_ids else None)
            self.sessions.record_turn(
                sess=sess,
                user_query=query,
                assistant_text=ans_ta if eff_lang == "ta" else ans_en,
                primary_entity_id=pid,
                primary_entity_type=primary_type,
                gallery_id=primary_gal,
                suggested_ids=suggested_ids,
                nav_dest_id=(nav_payload or {}).get("destination_id"),
                source_ids=[c["url"] for c in citations],
                language="ta" if eff_lang == "ta" else "en",
            )
        return {
            "query": query,
            "session_id": sess.session_id if sess else None,
            "intent": route.intent,
            "language": eff_lang,
            "answer_en": ans_en,
            "answer_ta": ans_ta,
            "card_type": card_type,
            "card_data": card_data or {},
            "retrieved_chunk_ids": doc_ids,
            "retrieved_entity_ids": entity_ids,
            "retrieved_chunks": [
                {
                    "chunk_id": h["chunk_id"],
                    "entity_id": h["entity_id"],
                    "entity_type": h["entity_type"],
                    "gallery_id": h["gallery_id"],
                    "title": h["title"],
                    "hybrid_score": h["hybrid_score"],
                    "vector_similarity": h["vector_similarity"],
                    "bm25_score": h["bm25_score"],
                }
                for h in (hits or [])
            ],
            "citations": citations,
            "navigation": nav_payload,
            "generation_mode": mode,
            "latency_ms": latency_ms,
        }

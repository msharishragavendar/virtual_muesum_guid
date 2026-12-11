"""
Stage 6: True Hybrid Retriever combining:
1. Dense Multilingual Semantic Vector Search (FAISS + intfloat/multilingual-e5-small)
2. Bilingual BM25Okapi Keyword Search
3. Exact Entity-Name & ID Matching
4. Intent-Driven Metadata Filtering (entity_type, gallery_id) & Spatial Boosting
"""
from __future__ import annotations

import math
import re
from collections import Counter
from typing import Any

from backend.embeddings.embedder import MultilingualMuseumEmbedder
from backend.query_router.classifier import QueryRoute
from backend.vector_store.faiss_store import FaissMuseumVectorStore

STOPWORDS = {
    "the", "a", "an", "is", "are", "was", "were", "in", "on", "at", "to", "for", "of", "and",
    "or", "what", "which", "where", "who", "why", "how", "can", "i", "me", "my", "you", "please",
    "tell", "about", "show", "find", "give", "explain", "describe", "this", "that", "these",
    "it", "its", "does", "do", "did", "be", "by", "with", "from", "as", "into", "near", "museum",
    "exhibit", "exhibits", "artifact", "artifacts", "take", "guide", "reach", "get", "go", "walk",
    "see", "view", "some", "any", "available", "short", "students", "student", "difference",
    "between", "compare", "versus", "inside", "outside", "modeled", "represented", "happened",
    "during", "located", "provenance", "technique", "u", "ur", "pls", "plz", "please", "want",
    "wanna", "visit", "lets", "let", "navigate", "navigating", "way", "bring", "there", "here",
    "important", "interesting", "things", "anything", "something", "could", "would",
    "பற்றி", "கூறுங்கள்", "விளக்குங்கள்", "எங்கே", "எங்கு", "எப்படி", "செல்வது", "போவது", "உள்ளது", "உள்ளன", "என்ன", "என்றால்", "பார்க்கலாம்", "காட்சியகத்திற்கு",
    "அங்கே", "அழைத்துச்", "செல்", "வழி", "காட்டு",
}

GENERIC_DOMAIN_WORDS = {
    "painting", "paintings", "sculpture", "sculptures", "statue", "statues",
    "gallery", "galleries", "information",
}

GALLERY_NAME_WORDS = {
    "national", "art", "natural", "history", "main", "cultural", "heritage",
    "archaeology", "bronze", "gallery", "galleries", "digital", "experience",
    "தேசிய", "கலை",
}

TAMIL_BRIDGE: list[tuple[str, list[str]]] = [
    (r"நடராஜர்|ஆனந்த\s*தாண்டவ", ["nataraja", "chola", "bronze", "shiva"]),
    (r"சோமாஸ்கந்தர்", ["somaskanda", "shiva", "uma", "bronze"]),
    (r"புத்தர்", ["buddha", "bhumisparsha", "thai", "bodhisattva"]),
    (r"நாணய", ["coin", "coins", "numismatics", "kushan", "huvishka", "dinar"]),
    (r"மெழுகு|வார்ப்பு", ["lost-wax", "casting", "madhuchishta", "swamimalai", "panchaloha"]),
    (r"மட்பாண்ட|பாண்ட", ["pottery", "terracotta", "earthenware", "jar"]),
    (r"கோபுரம்|மீனாட்சி", ["gopuram", "meenakshi", "madurai", "temple", "architecture", "dravida"]),
    (r"தாராசுரம்|ஐராவதேஸ்வரர்|கற்சிற்ப", ["airavatesvara", "darasuram", "pillar", "stone", "carving"]),
    (r"மாமல்லபுரம்|மகாபலிபுரம்", ["mahabalipuram", "pallava", "wall", "relief"]),
    (r"யாழி|சிம்ம", ["simma", "yazhi", "mahabalipuram"]),
    (r"தஞ்சாவூர்", ["tanjore", "thanjavur", "brihadishvara"]),
    (r"ரவி\s*வர்மா", ["ravi", "varma", "damayanti", "lakshmi"]),
    (r"புலி", ["tiger", "bengal", "wildlife"]),
    (r"யானை", ["elephant", "indian", "asian", "wildlife"]),
    (r"மயில்", ["peacock", "peafowl", "wildlife"]),
    (r"டைனோசர்", ["dinosaur", "titanosaur", "giraffatitan", "fossil"]),
    (r"புதைபடிவ|படிவ", ["fossil", "fossils", "ammonite", "trilobite"]),
    (r"கனிம|மாணிக்க|குவார்ட்ஸ்", ["mineral", "minerals", "quartz", "ruby", "amethyst"]),
    (r"வரவேற்பு", ["reception", "orientation", "directory"]),
    (r"கழிவறை", ["restroom", "restrooms", "washroom"]),
    (r"குடிநீர்|தண்ணீர்", ["drinking", "water", "fountain"]),
    (r"நுழைவுச்?\s*சீட்டு|கட்டணம்", ["ticket", "tickets", "rates", "hours"]),
    (r"காட்சியக", ["gallery", "galleries"]),
    (r"தேசிய\s*கலை", ["national", "art", "gallery"]),
    (r"பண்பாட்டு", ["cultural", "heritage"]),
    (r"தொல்லியல்", ["archaeology", "bronze"]),
    (r"இயற்கை\s*வரலா", ["natural", "history"]),
    (r"அமராவதி", ["amaravati", "stupa", "limestone"]),
]


def tokenize(text: str) -> list[str]:
    lower = text.lower()
    raw = [t for t in re.findall(r"[\w\u0B80-\u0BFF-]+", lower) if len(t) >= 2 and t not in STOPWORDS]
    stemmed: list[str] = []
    seen: set[str] = set()
    for t in raw:
        s = t[:-1] if (t.endswith("s") and len(t) > 3 and not t.endswith("ss")) else t
        if s not in seen:
            seen.add(s)
            stemmed.append(s)
    for pattern, syms in TAMIL_BRIDGE:
        if re.search(pattern, lower):
            for s in syms:
                if s not in seen:
                    seen.add(s)
                    stemmed.append(s)
    return stemmed


class BM25Index:
    """Lightweight BM25Okapi index over chunk texts + titles + keywords."""

    def __init__(self, chunks: list[dict[str, Any]], k1: float = 1.5, b: float = 0.75) -> None:
        self.chunks = chunks
        self.k1 = k1
        self.b = b
        self.doc_tokens: list[list[str]] = []
        self.tf: list[Counter[str]] = []
        self.df: Counter[str] = Counter()
        total_len = 0

        for ch in chunks:
            full_text = f"{ch['title']} {' '.join(ch.get('keywords', []))} {ch['content']}"
            toks = tokenize(full_text)
            self.doc_tokens.append(toks)
            c = Counter(toks)
            self.tf.append(c)
            for term in c:
                self.df[term] += 1
            total_len += len(toks)

        self.N = max(1, len(chunks))
        self.avgdl = total_len / self.N

    def score(self, query_tokens: list[str], idx: int) -> float:
        if not query_tokens:
            return 0.0
        tf_map = self.tf[idx]
        dl = len(self.doc_tokens[idx]) or 1
        s = 0.0
        for q in set(query_tokens):
            f = tf_map.get(q, 0)
            if f == 0:
                continue
            df = self.df.get(q, 0)
            idf = math.log(1.0 + (self.N - df + 0.5) / (df + 0.5))
            denom = f + self.k1 * (1.0 - self.b + self.b * dl / self.avgdl)
            s += idf * (f * (self.k1 + 1.0)) / denom
        return s


class HybridMuseumRetriever:
    """Combines FAISS dense search + BM25 + exact entity match + metadata filtering + spatial boost."""

    def __init__(self, store: FaissMuseumVectorStore, embedder: MultilingualMuseumEmbedder) -> None:
        self.store = store
        self.embedder = embedder
        if self.store.index is None:
            self.store.load()
        self.bm25 = BM25Index(self.store.rows)

    def retrieve(
        self,
        query: str,
        route: QueryRoute,
        current_gallery_id: str | None = None,
        selected_exhibit_id: str | None = None,
        top_k: int = 5,
    ) -> list[dict[str, Any]]:
        q_lower = query.lower().strip()
        q_tokens = tokenize(query)
        distinctive_tokens = [t for t in q_tokens if t not in GENERIC_DOMAIN_WORDS]

        # 1. Dense semantic search via FAISS (prefiltered by allowed entity_types & explicit gallery)
        q_vec = self.embedder.encode_query(query)
        gal_filter = {route.explicit_gallery_id} if route.explicit_gallery_id else None
        dense_hits = self.store.search(
            q_vec,
            top_k=30,
            entity_types=route.allowed_entity_types,
            gallery_ids=gal_filter,
        )

        # Fallback if explicit gallery filter yielded nothing (e.g. cross-gallery artifact)
        if not dense_hits and gal_filter:
            dense_hits = self.store.search(q_vec, top_k=30, entity_types=route.allowed_entity_types)

        dense_rank: dict[str, tuple[int, float]] = {}
        for r_idx, (row, sim) in enumerate(dense_hits):
            dense_rank[row["chunk_id"]] = (r_idx, sim)

        # 2. BM25 pass across metadata-matching chunks
        bm25_scores: list[tuple[int, float]] = []
        for idx, row in enumerate(self.store.rows):
            if route.allowed_entity_types and row["entity_type"] not in route.allowed_entity_types:
                continue
            if gal_filter and row["gallery_id"] not in gal_filter and route.intent == "GALLERY_INFORMATION":
                continue
            sc = self.bm25.score(q_tokens, idx)
            if sc > 0 or row["chunk_id"] in dense_rank:
                bm25_scores.append((idx, sc))

        bm25_scores.sort(key=lambda x: x[1], reverse=True)
        bm25_rank = {self.store.rows[idx]["chunk_id"]: (r_idx, sc) for r_idx, (idx, sc) in enumerate(bm25_scores)}

        # 3. Hybrid Reciprocal Rank Fusion + Exact Entity + Spatial Rerank + Entity Verification
        candidates_by_entity: dict[str, dict[str, Any]] = {}
        candidate_indices = {self.store.rows[idx]["chunk_id"]: idx for idx, _ in bm25_scores[:40]}
        for row, _ in dense_hits[:25]:
            candidate_indices[row["chunk_id"]] = row["row_id"]

        # Inject focused exhibit chunks directly when visitor asks deictic question about active exhibit
        if selected_exhibit_id and route.is_deictic_current_exhibit:
            for row in self.store.rows:
                if row["entity_id"] == selected_exhibit_id:
                    candidate_indices[row["chunk_id"]] = row["row_id"]

        for cid, row_idx in candidate_indices.items():
            row = self.store.rows[row_idx]
            eid = row["entity_id"]
            d_rank, d_sim = dense_rank.get(cid, (99, 0.0))
            b_rank, b_sc = bm25_rank.get(cid, (99, 0.0))

            rrf = (1.0 / (25 + d_rank)) + (1.0 / (25 + b_rank))
            score = rrf * 10.0 + d_sim * 1.2 + min(b_sc, 15.0) * 0.08

            title_low = row["title"].lower()
            content_low = row["content"].lower()
            kw_low = " ".join(row.get("keywords", [])).lower()

            has_non_gallery_subject = any(
                (t not in GALLERY_NAME_WORDS and not t.startswith("காட்சியக"))
                for t in distinctive_tokens
            )

            # Exact entity ID, exact full-title, or per-token Title Overlap bonus
            if eid.lower() in q_lower:
                score += 4.5
            if len(title_low) >= 4 and title_low in q_lower:
                if not (row["entity_type"] == "gallery" and has_non_gallery_subject):
                    score += 2.2
            title_token_hits = sum(1 for t in distinctive_tokens if len(t) >= 3 and t in title_low)
            if title_token_hits > 0 and not (row["entity_type"] == "gallery" and has_non_gallery_subject):
                score += title_token_hits * 1.6

            # Language alignment preference (+0.35 for matching visitor language chunk)
            if row["language"] == route.language:
                score += 0.35

            # Spatial context & selected exhibit bonuses
            if selected_exhibit_id and eid == selected_exhibit_id and route.is_deictic_current_exhibit:
                score += 8.0
            if current_gallery_id and not route.explicit_gallery_id and row["gallery_id"] == current_gallery_id:
                score += 1.05
            if route.explicit_gallery_id and row["gallery_id"] == route.explicit_gallery_id:
                score += 0.65 if row["entity_type"] == "artifact" else 0.35

            if route.intent == "HERITAGE_INFORMATION":
                if row["entity_type"] in ("heritage_site", "historical_timeline"):
                    score += 1.15
            elif row["entity_type"] == "artifact" and "quiz" not in q_lower:
                score += 0.75

            # If query names a distinctive non-gallery artifact term (e.g. "Tanjore", "Harappa", "ticket"), prefer specific entity match
            if row["entity_type"] == "gallery" and has_non_gallery_subject and route.intent in ("NAVIGATION_REQUEST", "ARTIFACT_INFORMATION"):
                score -= 1.6

            if row["entity_id"] == "fac_ticket_plaza" and re.search(r"ticket\s*price|opening\s*hour|கட்டணம்|பார்வை\s*நேரம்", q_lower):
                score += 1.2

            # Direct explicit gallery navigation guarantee (e.g. "can u navigate me to natural history gallery")
            if route.explicit_gallery_id and not has_non_gallery_subject and eid == route.explicit_gallery_id:
                score += 6.0

            # Entity-mismatch guard: reject out-of-scope entities where distinctive subject terms don't match
            if distinctive_tokens and not route.is_deictic_current_exhibit and route.intent not in ("GALLERY_DIRECTORY", "MUSEUM_OVERVIEW", "CURRENT_LOCATION_QUERY"):
                is_direct_explicit_gal = (route.explicit_gallery_id == eid and not has_non_gallery_subject)
                if not is_direct_explicit_gal:
                    hits_distinct = sum(
                        1
                        for t in distinctive_tokens
                        if (
                            (len(t) <= 2 and re.search(rf"\b{re.escape(t)}\b", f"{title_low} {kw_low} {content_low}"))
                            or (len(t) >= 3 and (t in title_low or t in kw_low or t in content_low))
                        )
                    )
                    coverage = hits_distinct / len(distinctive_tokens)
                    if coverage == 0.0:
                        continue
                    if len(distinctive_tokens) >= 2 and coverage < 0.34 and d_sim < 0.86:
                        continue
                    score += coverage * 1.4

            prev = candidates_by_entity.get(eid)
            if prev is None or score > prev["hybrid_score"]:
                candidates_by_entity[eid] = {
                    **row,
                    "hybrid_score": round(score, 4),
                    "vector_similarity": round(d_sim, 4),
                    "bm25_score": round(b_sc, 4),
                }

        ranked = sorted(candidates_by_entity.values(), key=lambda x: x["hybrid_score"], reverse=True)
        return ranked[:top_k]

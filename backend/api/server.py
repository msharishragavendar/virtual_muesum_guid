"""
Stage 8: FastAPI Backend Service exposing the Canonical Knowledge Base,
FAISS + Multilingual-E5-Small Hybrid RAG, Comparison, and Index Management API.
"""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from backend.answer_generation.generator import MuseumGuidePipeline
from backend.embeddings.embedder import MultilingualMuseumEmbedder
from backend.retrieval.hybrid_retriever import HybridMuseumRetriever
from backend.vector_store.faiss_store import FaissMuseumVectorStore

WORKSPACE = Path(__file__).resolve().parents[2]
KB_PATH = WORKSPACE / "museum-knowledge" / "processed-data" / "museum_knowledge_base.json"

app = FastAPI(title="AI-Powered Virtual Museum Guide API", version="2.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

_pipeline: MuseumGuidePipeline | None = None


def get_pipeline() -> MuseumGuidePipeline:
    global _pipeline
    if _pipeline is None:
        embedder = MultilingualMuseumEmbedder()
        store = FaissMuseumVectorStore()
        store.load()
        retriever = HybridMuseumRetriever(store, embedder)
        _pipeline = MuseumGuidePipeline(retriever)
    return _pipeline


class GuideQueryRequest(BaseModel):
    query: str = Field(..., min_length=1, max_length=600)
    language: str = Field(default="en")
    session_id: str | None = None
    current_gallery_id: str | None = None
    selected_exhibit_id: str | None = None
    visitor_pose: dict[str, float] | None = None


@app.get("/api/health")
def health() -> dict[str, Any]:
    p = get_pipeline()
    return {
        "status": "ok",
        "vector_db": "FAISS IndexFlatIP + SQLite",
        "embedding_model": p.retriever.embedder.model_name,
        "total_vectors": p.retriever.store.index.ntotal if p.retriever.store.index else 0,
        "galleries": len(p.kb["galleries"]),
        "exhibits": len(p.kb["exhibits"]),
        "facilities": len(p.kb["facilities"]),
    }


@app.get("/api/knowledge/overview")
def knowledge_overview() -> dict[str, Any]:
    return json.loads(KB_PATH.read_text(encoding="utf-8"))


@app.post("/api/guide/query")
def guide_query(req: GuideQueryRequest) -> dict[str, Any]:
    try:
        p = get_pipeline()
        return p.answer(
            query=req.query,
            preferred_lang=req.language,
            current_gallery_id=req.current_gallery_id,
            visitor_pose=req.visitor_pose,
            selected_exhibit_id=req.selected_exhibit_id,
            session_id=req.session_id,
        )
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc)) from exc

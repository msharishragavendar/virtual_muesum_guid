"""
Stage 5: Persistent FAISS Vector Database + SQLite Metadata Store.
Supports cosine similarity search, metadata/entity/gallery/language filtering,
duplicate prevention, incremental upsert/delete, and full index rebuilding.
"""
from __future__ import annotations

import json
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import faiss
import numpy as np

from backend.embeddings.embedder import EMBEDDING_DIM, MODEL_NAME

WORKSPACE = Path(__file__).resolve().parents[2]
VS_DIR = WORKSPACE / "museum-knowledge" / "vector_store"
FAISS_PATH = VS_DIR / "museum.faiss"
DB_PATH = VS_DIR / "museum_chunks.db"
META_PATH = VS_DIR / "vector_index_meta.json"


class FaissMuseumVectorStore:
    """FAISS IndexFlatIP + SQLite chunk store with strict metadata filtering."""

    def __init__(
        self,
        vs_dir: Path = VS_DIR,
        dim: int = EMBEDDING_DIM,
        model_name: str = MODEL_NAME,
    ) -> None:
        self.vs_dir = vs_dir
        self.faiss_path = vs_dir / "museum.faiss"
        self.db_path = vs_dir / "museum_chunks.db"
        self.meta_path = vs_dir / "vector_index_meta.json"
        self.dim = dim
        self.model_name = model_name
        self.index: faiss.IndexFlatIP | None = None
        self.rows: list[dict[str, Any]] = []

    def _init_db(self, conn: sqlite3.Connection) -> None:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS chunks (
                row_id INTEGER PRIMARY KEY,
                chunk_id TEXT UNIQUE NOT NULL,
                document_id TEXT NOT NULL,
                entity_type TEXT NOT NULL,
                entity_id TEXT NOT NULL,
                gallery_id TEXT NOT NULL,
                title TEXT NOT NULL,
                language TEXT NOT NULL,
                content TEXT NOT NULL,
                source_ids TEXT NOT NULL,
                verification_status TEXT NOT NULL,
                navigation_destination_id TEXT,
                world_coordinates TEXT,
                keywords TEXT NOT NULL
            )
            """
        )

    def rebuild(self, chunks: list[dict[str, Any]], vectors: np.ndarray) -> dict[str, Any]:
        if len(chunks) != vectors.shape[0]:
            raise ValueError(f"Chunk/vector count mismatch: {len(chunks)} vs {vectors.shape[0]}")
        if vectors.shape[1] != self.dim:
            raise ValueError(f"Embedding dim mismatch: expected {self.dim}, got {vectors.shape[1]}")

        # Deduplicate by chunk_id
        seen_ids: set[str] = set()
        dedup_chunks: list[dict[str, Any]] = []
        dedup_vecs: list[np.ndarray] = []
        for ch, vec in zip(chunks, vectors):
            cid = ch["chunk_id"]
            if cid in seen_ids:
                continue
            seen_ids.add(cid)
            dedup_chunks.append(ch)
            dedup_vecs.append(vec)

        mat = np.ascontiguousarray(np.vstack(dedup_vecs), dtype=np.float32)
        faiss.normalize_L2(mat)
        index = faiss.IndexFlatIP(self.dim)
        index.add(mat)

        self.vs_dir.mkdir(parents=True, exist_ok=True)
        faiss.write_index(index, str(self.faiss_path))

        if self.db_path.exists():
            self.db_path.unlink()
        conn = sqlite3.connect(str(self.db_path))
        try:
            self._init_db(conn)
            for row_id, ch in enumerate(dedup_chunks):
                conn.execute(
                    """
                    INSERT INTO chunks (
                        row_id, chunk_id, document_id, entity_type, entity_id,
                        gallery_id, title, language, content, source_ids,
                        verification_status, navigation_destination_id, world_coordinates, keywords
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        row_id,
                        ch["chunk_id"],
                        ch["document_id"],
                        ch["entity_type"],
                        ch["entity_id"],
                        ch["gallery_id"],
                        ch["title"],
                        ch["language"],
                        ch["content"],
                        json.dumps(ch.get("source_ids", []), ensure_ascii=False),
                        ch["verification_status"],
                        ch.get("navigation_destination_id"),
                        json.dumps(ch.get("world_coordinates")),
                        json.dumps(ch.get("keywords", []), ensure_ascii=False),
                    ),
                )
            conn.commit()
        finally:
            conn.close()

        meta = {
            "built_at": datetime.now(timezone.utc).isoformat(),
            "vector_db": "FAISS IndexFlatIP + SQLite",
            "embedding_model": self.model_name,
            "dimensions": self.dim,
            "total_vectors": len(dedup_chunks),
            "entity_types": self._count_by(dedup_chunks, "entity_type"),
            "languages": self._count_by(dedup_chunks, "language"),
        }
        self.meta_path.write_text(json.dumps(meta, indent=2, ensure_ascii=False), encoding="utf-8")
        self.load()
        return meta

    @staticmethod
    def _count_by(items: list[dict[str, Any]], key: str) -> dict[str, int]:
        out: dict[str, int] = {}
        for x in items:
            v = str(x.get(key, "unknown"))
            out[v] = out.get(v, 0) + 1
        return out

    def load(self) -> None:
        if not self.faiss_path.exists() or not self.db_path.exists():
            raise FileNotFoundError(
                f"Vector store not initialized at {self.vs_dir}. Run rebuild_vector_index first."
            )
        self.index = faiss.read_index(str(self.faiss_path))
        conn = sqlite3.connect(str(self.db_path))
        try:
            conn.row_factory = sqlite3.Row
            db_rows = conn.execute("SELECT * FROM chunks ORDER BY row_id ASC").fetchall()
            self.rows = [
                {
                    "row_id": r["row_id"],
                    "chunk_id": r["chunk_id"],
                    "document_id": r["document_id"],
                    "entity_type": r["entity_type"],
                    "entity_id": r["entity_id"],
                    "gallery_id": r["gallery_id"],
                    "title": r["title"],
                    "language": r["language"],
                    "content": r["content"],
                    "source_ids": json.loads(r["source_ids"]),
                    "verification_status": r["verification_status"],
                    "navigation_destination_id": r["navigation_destination_id"],
                    "world_coordinates": json.loads(r["world_coordinates"]) if r["world_coordinates"] else None,
                    "keywords": json.loads(r["keywords"]),
                }
                for r in db_rows
            ]
        finally:
            conn.close()

    def search(
        self,
        query_vec: np.ndarray,
        top_k: int = 12,
        entity_types: set[str] | None = None,
        gallery_ids: set[str] | None = None,
        language: str | None = None,
    ) -> list[tuple[dict[str, Any], float]]:
        if self.index is None:
            self.load()
        assert self.index is not None

        q = np.ascontiguousarray(query_vec.reshape(1, self.dim), dtype=np.float32)
        faiss.normalize_L2(q)
        total = self.index.ntotal
        scores, idxs = self.index.search(q, total)

        results: list[tuple[dict[str, Any], float]] = []
        for idx, score in zip(idxs[0], scores[0]):
            if idx < 0 or idx >= len(self.rows):
                continue
            row = self.rows[idx]
            if entity_types and row["entity_type"] not in entity_types:
                continue
            if gallery_ids and row["gallery_id"] not in gallery_ids:
                continue
            if language and row["language"] != language:
                continue
            results.append((row, float(score)))
            if len(results) >= top_k:
                break
        return results

    def upsert_chunk(self, chunk: dict[str, Any], vector: np.ndarray) -> None:
        """Incremental update/insert by chunk_id cleanly re-syncing FAISS + SQLite."""
        if self.index is None and self.faiss_path.exists():
            self.load()
        existing_vecs = (
            [self.index.reconstruct(i) for i in range(self.index.ntotal)]
            if self.index is not None
            else []
        )
        filtered = [
            (r, v)
            for r, v in zip(self.rows, existing_vecs)
            if r["chunk_id"] != chunk["chunk_id"]
        ]
        filtered.append((chunk, np.asarray(vector, dtype=np.float32)))
        self.rebuild([x[0] for x in filtered], np.vstack([x[1] for x in filtered]))

    def delete_by_entity_id(self, entity_id: str) -> int:
        if self.index is None:
            self.load()
        assert self.index is not None
        vecs = [self.index.reconstruct(i) for i in range(self.index.ntotal)]
        kept = [(r, v) for r, v in zip(self.rows, vecs) if r["entity_id"] != entity_id]
        removed = len(self.rows) - len(kept)
        if removed > 0 and kept:
            self.rebuild([x[0] for x in kept], np.vstack([x[1] for x in kept]))
        return removed

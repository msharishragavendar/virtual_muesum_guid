"""
Reproducible Museum Knowledge Base, Embedding, FAISS Indexing, Evaluation, and API CLI.
Commands:
  build_knowledge_base
  generate_embeddings
  index_museum_documents
  rebuild_vector_index
  evaluate_retrieval
  serve
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

from backend.chunking.semantic_chunker import CHUNKS_PATH, chunk_knowledge_base
from backend.embeddings.embedder import MultilingualMuseumEmbedder
from backend.ingestion.build_knowledge_base import build_and_validate
from backend.vector_store.faiss_store import FaissMuseumVectorStore

WORKSPACE = Path(__file__).resolve().parents[1]
EMB_NPY = WORKSPACE / "museum-knowledge" / "vector_store" / "chunk_embeddings.npy"


def cmd_build_knowledge_base() -> None:
    res = build_and_validate()
    print(json.dumps(res["counts"], indent=2))
    if not res["validation_passed"]:
        raise SystemExit(1)


def cmd_generate_embeddings() -> None:
    import numpy as np

    chunks = chunk_knowledge_base()
    embedder = MultilingualMuseumEmbedder()
    vectors = embedder.encode_passages([c["content"] for c in chunks], batch_size=32)
    EMB_NPY.parent.mkdir(parents=True, exist_ok=True)
    np.save(EMB_NPY, vectors)
    (EMB_NPY.parent / "embedding_model_info.json").write_text(
        json.dumps(embedder.metadata(), indent=2), encoding="utf-8"
    )
    print(f"Generated embeddings shape={vectors.shape} -> {EMB_NPY}")


def cmd_index_museum_documents() -> None:
    import numpy as np

    chunks = json.loads(CHUNKS_PATH.read_text(encoding="utf-8"))
    vectors = np.load(EMB_NPY)
    store = FaissMuseumVectorStore()
    meta = store.rebuild(chunks, vectors)
    print("Indexed FAISS + SQLite store:", json.dumps(meta, indent=2))


def cmd_rebuild_vector_index() -> None:
    cmd_build_knowledge_base()
    cmd_generate_embeddings()
    cmd_index_museum_documents()


def main() -> None:
    cmd = sys.argv[1] if len(sys.argv) > 1 else "rebuild_vector_index"
    if cmd == "build_knowledge_base":
        cmd_build_knowledge_base()
    elif cmd == "generate_embeddings":
        cmd_generate_embeddings()
    elif cmd == "index_museum_documents":
        cmd_index_museum_documents()
    elif cmd == "rebuild_vector_index":
        cmd_rebuild_vector_index()
    elif cmd == "evaluate_retrieval":
        from backend.evaluation.run_eval import evaluate_retrieval

        evaluate_retrieval()
    elif cmd == "serve":
        import uvicorn

        uvicorn.run("backend.api.server:app", host="127.0.0.1", port=8001, reload=False)
    else:
        print(f"Unknown command: {cmd}")
        raise SystemExit(2)


if __name__ == "__main__":
    main()

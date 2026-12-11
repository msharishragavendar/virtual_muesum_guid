"""
Stage 4: Reproducible Multilingual Embedding Generator (English + Tamil).
Model: intfloat/multilingual-e5-small (384-dim, XLM-RoBERTa multilingual backbone).
Uses official E5 'passage: ' and 'query: ' prefixes with mean pooling & L2 normalization.
"""
from __future__ import annotations

import threading
from typing import Sequence

import numpy as np
import torch
from transformers import AutoModel, AutoTokenizer

MODEL_NAME = "intfloat/multilingual-e5-small"
EMBEDDING_DIM = 384
MAX_LENGTH = 512


class MultilingualMuseumEmbedder:
    """Thread-safe offline-capable multilingual E5 encoder for English & Tamil museum RAG."""

    def __init__(self, model_name: str = MODEL_NAME) -> None:
        self.model_name = model_name
        self.dim = EMBEDDING_DIM
        self._lock = threading.Lock()
        self._tokenizer = AutoTokenizer.from_pretrained(model_name, local_files_only=True)
        self._model = AutoModel.from_pretrained(model_name, local_files_only=True)
        self._model.eval()

    @staticmethod
    def _mean_pool(last_hidden: torch.Tensor, attention_mask: torch.Tensor) -> torch.Tensor:
        masked = last_hidden.masked_fill(~attention_mask[..., None].bool(), 0.0)
        summed = masked.sum(dim=1)
        counts = attention_mask.sum(dim=1).clamp(min=1)[..., None]
        return summed / counts

    def _encode_prefixed(self, prefixed_texts: Sequence[str], batch_size: int = 32) -> np.ndarray:
        if not prefixed_texts:
            return np.zeros((0, self.dim), dtype=np.float32)

        vectors: list[np.ndarray] = []
        with self._lock, torch.no_grad():
            for i in range(0, len(prefixed_texts), batch_size):
                batch = list(prefixed_texts[i : i + batch_size])
                encoded = self._tokenizer(
                    batch,
                    padding=True,
                    truncation=True,
                    max_length=MAX_LENGTH,
                    return_tensors="pt",
                )
                outputs = self._model(**encoded)
                pooled = self._mean_pool(outputs.last_hidden_state, encoded["attention_mask"])
                normed = torch.nn.functional.normalize(pooled, p=2, dim=1)
                vectors.append(normed.cpu().numpy().astype(np.float32))
        return np.vstack(vectors)

    def encode_passages(self, texts: Sequence[str], batch_size: int = 32) -> np.ndarray:
        return self._encode_prefixed([f"passage: {t}" for t in texts], batch_size=batch_size)

    def encode_query(self, query: str) -> np.ndarray:
        return self._encode_prefixed([f"query: {query}"], batch_size=1)[0]

    def metadata(self) -> dict[str, object]:
        return {
            "model_name": self.model_name,
            "dimensions": self.dim,
            "max_length": MAX_LENGTH,
            "languages": ["en", "ta", "multilingual-100"],
            "normalization": "L2 (cosine similarity via IndexFlatIP)",
            "offline_local_files_only": True,
        }

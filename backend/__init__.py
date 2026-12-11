"""Modular Python RAG & Knowledge Base backend for AI-Powered Virtual Museum."""
import os

# Prevent Windows PyTorch + FAISS dual-OpenMP runtime initialization abort
os.environ.setdefault("KMP_DUPLICATE_LIB_OK", "TRUE")

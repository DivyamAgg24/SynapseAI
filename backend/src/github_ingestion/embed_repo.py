# github_ingestion/embed_repo.py
from transformers.models.auto.modeling_auto import AutoModel
import numpy as np
import re


model = AutoModel.from_pretrained('jinaai/jina-embeddings-v2-base-code', trust_remote_code=True)

def chunk_code(text, max_chars=1500):
    text = text.strip()
    return [
        text[i:i + max_chars]
        for i in range(0, len(text), max_chars)
    ]

def embed_code_files(files):
    all_chunks = []
    chunk_map = []

    for f in files:
        chunks = chunk_code(f["content"])
        all_chunks.extend(chunks)
        chunk_map.extend([{"path": f["path"], "chunk": c} for c in chunks])

    batch_embs = model.encode(all_chunks, batch_size=8, max_length=512)
    batch_embs = batch_embs.astype(np.float32)

    return batch_embs, chunk_map

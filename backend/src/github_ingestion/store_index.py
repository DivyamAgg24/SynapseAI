# github_ingestion/store_index.py
import faiss
import pickle
import os

def create_repo_faiss_index(repo_name, embeddings, chunk_map):
    faiss.normalize_L2(embeddings)
    index = faiss.IndexFlatIP(embeddings.shape[1])
    index.add(embeddings)

    os.makedirs("faiss_code_indexes", exist_ok=True)

    faiss.write_index(index, f"faiss_code_indexes/{repo_name}.index")

    with open(f"faiss_code_indexes/{repo_name}_chunks.pkl", "wb") as f:
        pickle.dump(chunk_map, f)

    print(f"Saved embeddings for repo {repo_name}")

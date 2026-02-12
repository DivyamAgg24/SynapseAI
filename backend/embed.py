from src.github_ingestion.fetch_repo import fetch_github_tree
from src.github_ingestion.embed_repo import embed_code_files
from src.github_ingestion.store_index import create_repo_faiss_index

repo = "chess"

files = fetch_github_tree(repo)
embeddings, chunk_map = embed_code_files(files)
create_repo_faiss_index(f"{repo}", embeddings, chunk_map)

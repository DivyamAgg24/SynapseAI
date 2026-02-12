import faiss
import os
import pickle
import re

def load_project_indexes(base_dir="faiss_indexes"):
    project_indexes = {}
    for fname in os.listdir(base_dir):
        if fname.endswith(".index"):
            project = re.sub(r'_', ' ', fname.replace(".index",""))  # optional: recover name
            project_indexes[project] = faiss.read_index(os.path.join(base_dir, fname))
    return project_indexes

with open("project_id_maps.pkl", "rb") as f:
    project_id_maps = pickle.load(f)

project_indexes = load_project_indexes()

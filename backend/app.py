import pickle
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from src.model import model
from index_prep import project_indexes, project_id_maps
import numpy as np
import faiss
import time
from pydantic import BaseModel
import uuid
from src.auth.auth_jira import router as auth_jira_router
from src.api.jira_api import router as jira_router
from src.auth.auth_github import router as auth_github_router
from src.api.github_api import router as github_router
# from transformers import AutoModel
from transformers.models.auto.modeling_auto import AutoModel

jina_model = AutoModel.from_pretrained('jinaai/jina-embeddings-v2-base-code', trust_remote_code=True)

class DuplicateRequest(BaseModel):
    project_name: str
    text: str

app = FastAPI()

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          # List of allowed origins
    allow_credentials=True,         # Allow cookies/authorization headers (requires specific origins, not "*")
    allow_methods=["*"],            # Allow all HTTP methods (GET, POST, PUT, etc.)
    allow_headers=["*"],            # Allow all headers
)


app.include_router(auth_jira_router)
app.include_router(jira_router)
app.include_router(auth_github_router)
app.include_router(github_router)

@app.get("/")
def hello():
    return {"message": "Hi"}

@app.post("/duplicate")
def check_duplicate(req: DuplicateRequest):
    k = 5
    threshold = 0.75
    
    if req.project_name not in project_indexes:
        print(f"No FAISS index found for project: {req.project_name}")
        add_ticket_to_project(req.project_name, uuid.uuid4(), req.text)
        return
        # return {"message": f"No FAISS index found for project: {req.project_name}", "results": []}
    
    start_time = time.time()

    # Embed & normalize
    new_emb = np.array(model.encode([req.text]), dtype=np.float32)
    faiss.normalize_L2(new_emb)
    
    # Search in that project's index
    D, I = project_indexes[req.project_name].search(new_emb, k)

    end_time = time.time()
    search_duration = end_time - start_time
    
    results = []
    for idx, score in zip(I[0], D[0]):
        if score >= threshold:
            ticket_id = project_id_maps[req.project_name][idx]
            results.append({"ticket_id": ticket_id, "score": float(score)})
    print("Results:", results)
    if not results:
        add_ticket_to_project(req.project_name, uuid.uuid4(), req.text)
    
    return {"results": results, "search_time_seconds": round(search_duration, 6)}

def add_ticket_to_project(project_name, ticket_id, ticket_text):
    """Add a new ticket embedding to the relevant project's FAISS index."""
    emb = model.encode([ticket_text])
    faiss.normalize_L2(emb)
    
    if project_name not in project_indexes:
        # Create new index for this project
        index = faiss.IndexFlatIP(emb.shape[1])
        index.add(emb) # type: ignore
        project_indexes[project_name] = index
        project_id_maps[project_name] = {0: ticket_id}
        print(f"Created new index for project '{project_name}' with ticket {ticket_id}")
    else:
        idx_map = project_id_maps[project_name]
        next_idx = len(idx_map)
        project_indexes[project_name].add(emb)
        idx_map[next_idx] = ticket_id
        print(f"Added ticket {ticket_id} to project '{project_name}' index")
    return


@app.post("/suggest-fix")
def suggest_fix(req: DuplicateRequest):
    ticket_emb = jina_model.encode([req.text]).astype(np.float32)
    faiss.normalize_L2(ticket_emb)

    # search code
    code_index = faiss.read_index(f"faiss_code_indexes/divyamagg24_{req.project_name}.index")
    D, I = code_index.search(ticket_emb, 5)

    with open(f"faiss_code_indexes/divyamagg24_{req.project_name}_chunks.pkl", "rb") as f:
        chunk_map = pickle.load(f)

    top_chunks = [chunk_map[i] for i in I[0]]

    # send ticket + chunks to LLM
    # prompt = f"""
    # Ticket: {req.text}

    # Relevant Code:
    # {top_chunks[0]["chunk"]}

    # Suggest a fix and code patch:
    # """

    # fix = call_llm(prompt)
    return {"code_context": top_chunks}
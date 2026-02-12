import httpx
from fastapi import APIRouter, HTTPException
from ..model.jira_model import DB

router = APIRouter()


@router.get("/github/repos")
async def get_repos(user_id):
    print(user_id, DB)
    if user_id not in DB:
        return {"status": 404}
    access_token = DB[user_id].github_access_token  # stored earlier
    
    async with httpx.AsyncClient() as client:
        res = await client.get(
            "https://api.github.com/user/repos?visibility=public",
            headers={"Authorization": f"Bearer {access_token}"}
        )
    return res.json()


@router.get("/github/files")
async def get_files(repo: str, user_id):
    if user_id not in DB:
        return {"status": 404}
    access_token = DB[user_id].github_access_token
    
    async with httpx.AsyncClient() as client:
        res = await client.get(
            f"https://api.github.com/repos/{user_id}/{repo}",
            headers={"Authorization": f"Bearer {access_token}"}
        )
    return res.json()

@router.get("/github/file")
async def get_file(repo: str, user_id, path: str = ""):
    if user_id not in DB:
        return {"status": 404}
    access_token = DB[user_id].github_access_token

    async with httpx.AsyncClient() as client:
        res = await client.get(
            f"https://api.github.com/repos/{user_id}/{repo}/contents/{path}",
            headers={"Authorization": f"Bearer {access_token}"}
        )
    print(res.json())
    data = res.json()
    import base64
    content = base64.b64decode(data["content"]).decode()

    return {"path": path, "text": content}

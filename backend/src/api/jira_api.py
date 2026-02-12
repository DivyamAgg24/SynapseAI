import httpx
from fastapi import APIRouter, HTTPException
from ..model.jira_model import DB

router = APIRouter()


def get_user_tokens(user_id: str):
    if user_id not in DB:
        raise HTTPException(403, "User not authenticated with Jira")
    return DB[user_id]


# FETCH PROJECTS
@router.get("/jira/projects")
async def get_projects(user_id: str = "user_123"):
    data = get_user_tokens(user_id)
    url = f"https://api.atlassian.com/ex/jira/{data.cloud_id}/rest/api/3/project"

    async with httpx.AsyncClient() as client:
        res = await client.get(url, headers={
            "Authorization": f"Bearer {data.access_token}",
            "Accept": "application/json"
        })

    return res.json()


# FETCH ISSUES FOR PROJECT
# FETCH ISSUES FOR PROJECT
@router.get("/jira/issues/{project_key}")
async def get_issues(project_key: str, user_id):
    print(project_key, user_id)
    data = get_user_tokens(user_id)
    # Updated endpoint
    url = f"https://api.atlassian.com/ex/jira/{data.cloud_id}/rest/api/3/search/jql"
    
    # Updated payload structure - now uses POST instead of GET
    payload = {
        "jql": f"project = {project_key} ORDER BY created DESC",
        "maxResults": 50,
        "fields": ["summary", "description", "status", "assignee", "created", "updated"]  # Optional: specify fields you need
    }

    async with httpx.AsyncClient() as client:
        res = await client.post(  # Changed from GET to POST
            url,
            json=payload,  # Changed from params to json
            headers={
                "Authorization": f"Bearer {data.access_token}",
                "Accept": "application/json",
                "Content-Type": "application/json"
            }
        )

    return res.json()
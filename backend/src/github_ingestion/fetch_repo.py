# github_ingestion/fetch_repo.py
import requests
import base64
from ..model.jira_model import DB

def fetch_github_tree(repo, path="", user_id: str = "user_123"):
    access_token = DB[user_id].github_access_token
    url = f"https://api.github.com/repos/{user_id}/{repo}/contents/{path}"
    headers={"Authorization": f"Bearer {access_token}"}

    res = requests.get(url, headers=headers)
    res.raise_for_status()

    files = []
    for item in res.json():
        if item["type"] == "file":
            content_res = requests.get(item["download_url"], headers=headers)
            files.append({
                "path": item["path"],
                "content": content_res.text
            })
        elif item["type"] == "dir":
            files.extend(fetch_github_tree(user_id, repo, item["path"]))

    return files

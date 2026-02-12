from pydantic import BaseModel

# Replace with DB model in real setup
class JiraToken(BaseModel):
    user_id: str
    access_token: str
    refresh_token: str
    cloud_id: str | None = None
class GithubToken(BaseModel):
    user_id: str
    github_access_token: str
    token_type: str

# Mock database
DB = {}

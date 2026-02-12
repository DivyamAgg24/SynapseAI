#auth_jira.py
import httpx
import os
from fastapi import APIRouter, Request, Cookie, HTTPException
from fastapi.responses import RedirectResponse
from dotenv import load_dotenv
from ..model.jira_model import DB, JiraToken
import jwt

load_dotenv()
router = APIRouter()

CLIENT_ID = os.getenv("JIRA_CLIENT_ID")
CLIENT_SECRET = os.getenv("JIRA_CLIENT_SECRET")
REDIRECT_URI = os.getenv("JIRA_REDIRECT_URI")

def create_session_token(payload):
    encoded_jwt = jwt.encode({"username": payload["username"], "email": payload["email"]}, os.getenv("JWT_SECRET"), algorithm="HS256")
    return encoded_jwt

def decode_session_token(encoded_jwt):
    decoded_jwt = jwt.decode(encoded_jwt, os.getenv("JWT_SECRET"), algorithms=["HS256"])
    return decoded_jwt

# STEP 1: Redirect user to Jira authorization screen
@router.get("/auth/jira")
def auth_jira():
    scopes = (
        "read:me read:jira-work read:jira-user write:jira-work write:issue:jira write:comment:jira write:comment.property:jira write:attachment:jira read:issue:jira read:issue:jira-software offline_access"
    )
    
    url = (
        "https://auth.atlassian.com/authorize?"
        f"audience=api.atlassian.com&client_id={CLIENT_ID}"
        f"&scope={scopes}"
        f"&redirect_uri={REDIRECT_URI}"
        f"&response_type=code&prompt=consent"
    )
    
    return RedirectResponse(url=url)


# STEP 2: OAuth callback → exchange code → get tokens
@router.get("/auth/jira/callback")
async def jira_callback(request: Request, code: str):
    async with httpx.AsyncClient() as client:
        token_res = await client.post(
            "https://auth.atlassian.com/oauth/token",
            json={
                "grant_type": "authorization_code",
                "client_id": CLIENT_ID,
                "client_secret": CLIENT_SECRET,
                "code": code,
                "redirect_uri": REDIRECT_URI,
            }
        )

    data = token_res.json()
    access_token = data["access_token"]
    refresh_token = data["refresh_token"]

    # ---- Fetch User Identity ----
    user_profile = await get_jira_user(access_token)
    if "account_id" not in user_profile:
        raise HTTPException(400, "Failed to fetch Jira user profile. Missing scope?")
    jira_account_id = user_profile["account_id"]
    jira_email = user_profile.get("email", None)
    jira_name = user_profile.get("name", None)

    # Use Jira account ID as your user_id (best)
    user_id = jira_name

    # Save tokens
    DB[user_id] = JiraToken(
        user_id=user_id,
        access_token=access_token,
        refresh_token=refresh_token,
        cloud_id=None
    )

    # Get Jira cloud ID
    cloud_id = await get_cloud_id(access_token)
    DB[user_id].cloud_id = cloud_id

    print("User:", jira_name, jira_email, jira_account_id)

    # Redirect user back to frontend
    FRONTEND_URL = "http://localhost:5173/dashboard"
    response = RedirectResponse(url=FRONTEND_URL, status_code=302)

    response.set_cookie(
        key="jira_session",
        value=create_session_token({"username": jira_name, "email": jira_email}),
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=86400
    )

    return response

@router.get("/jira/me")
def get_me(jira_session: str = Cookie(None)):
    if not jira_session:
        return {"logged_in": False}

    data = decode_session_token(jira_session)
    print('================== jira me data ===========================: ', data)
    if data['username'] not in DB:
        return {"logged_in" : False}
    return {
        "logged_in": True,
        "username": data["username"],
        "email": data['email']
    }

async def get_jira_user(access_token: str):
    async with httpx.AsyncClient() as client:
        res = await client.get(
            "https://api.atlassian.com/me",
            headers={"Authorization": f"Bearer {access_token}"}
        )
    return res.json()

# STEP 3: Fetch accessible resources → Cloud ID
async def get_cloud_id(access_token: str):
    async with httpx.AsyncClient() as client:
        res = await client.get(
            "https://api.atlassian.com/oauth/token/accessible-resources",
            headers={"Authorization": f"Bearer {access_token}"}
        )
    
    return res.json()[0]["id"]

# auth_github.py
import os
from fastapi import APIRouter, status, Cookie
from fastapi.responses import RedirectResponse
import httpx
from dotenv import load_dotenv
router = APIRouter()
from ..model.jira_model import DB, GithubToken
import jwt

load_dotenv()

CLIENT_ID = os.getenv("GITHUB_CLIENT_ID")
REDIRECT_URI = os.getenv("GITHUB_REDIRECT_URI")
CLIENT_SECRET = os.getenv("GITHUB_CLIENT_SECRET")
FRONTEND_URL = "http://localhost:5173/dashboard"
def create_session_token(payload):
    encoded_jwt = jwt.encode({"username": payload["username"]}, os.getenv("JWT_SECRET"), algorithm="HS256")
    return encoded_jwt

def decode_session_token(encoded_jwt):
    decoded_jwt = jwt.decode(encoded_jwt, os.getenv("JWT_SECRET"), algorithms=["HS256"])
    return decoded_jwt

@router.get("/auth/github")
def github_login():
    url = (
        "https://github.com/login/oauth/authorize"
        f"?client_id={CLIENT_ID}"
        f"&redirect_uri={REDIRECT_URI}"
        "&scope=repo user"
    )
    return RedirectResponse(url)


# @router.get("/auth/github/callback")
# async def github_callback(code: str):
#     async with httpx.AsyncClient() as client:
#         token_response = await client.post(
#             "https://github.com/login/oauth/access_token",
#             headers={"Accept": "application/json"},
#             json={
#                 "client_id": CLIENT_ID,
#                 "client_secret": CLIENT_SECRET,
#                 "code": code
#             }
#         )
#     print(token_response.json())
#     token = token_response.json()["access_token"]

#     # Store token in DB
#     # Example only
#     user_id = "user_123"
#     DB[user_id] = GithubToken(
#         user_id=user_id,
#         github_access_token=token,
#         token_type=token_response.json()["token_type"],
#     )
#     print("GitHub Token:", token)


#     return RedirectResponse(
#         url=f"{FRONTEND_URL}?github=success",
#         status_code=status.HTTP_302_FOUND
#     )

@router.get("/auth/github/callback")
async def github_callback(code: str):
    async with httpx.AsyncClient() as client:
        # Exchange code -> token
        token_response = await client.post(
            "https://github.com/login/oauth/access_token",
            headers={"Accept": "application/json"},
            json={
                "client_id": CLIENT_ID,
                "client_secret": CLIENT_SECRET,
                "code": code
            }
        )

    data = token_response.json()
    access_token = data["access_token"]

    # Fetch GitHub username
    async with httpx.AsyncClient() as client:
        user_response = await client.get(
            "https://api.github.com/user",
            headers={"Authorization": f"Bearer {access_token}"}
        )

    user_data = user_response.json()
    github_username = user_data["login"]  # e.g. "divyam-aggarwal"

    # Save token in DB using username as key
    DB[github_username] = GithubToken(
        user_id=github_username,
        github_access_token=access_token,
        token_type=data["token_type"],
    )

    print(f"Stored GitHub token for user: {github_username}")

    response = RedirectResponse(url=FRONTEND_URL, status_code=302)

    response.set_cookie(
        key="github_session",
        value=create_session_token({"username": github_username}),
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=86400
    )

    return response

@router.get("/github/me")
def get_me(github_session: str = Cookie(None)):
    print(github_session)
    if not github_session:
        return {"logged_in": False}

    data = decode_session_token(github_session)
    if data['username'] not in DB:
        return {"logged_in" : False}
    return {
        "logged_in": True,
        "username": data["username"],
    }
import datetime
import jwt
from fastapi import APIRouter, Depends, Header, HTTPException

from data import USERS
from schemas import LoginRequest, LoginResponse, UserOut

SECRET_KEY = "kuo_anime_secret"
ALGORITHM = "HS256"

router = APIRouter(prefix="/api", tags=["auth"])


def get_current_email(authorization: str | None = Header(default=None)) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing token")

    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload["sub"]
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid token")


@router.post("/login", response_model=LoginResponse)
def login(data: LoginRequest):
    user = USERS.get(data.email)
    if not user or user["password"] != data.password:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = jwt.encode(
        {
            "sub": data.email,
            "exp": datetime.datetime.now(datetime.timezone.utc)
            + datetime.timedelta(hours=2),
        },
        SECRET_KEY,
        algorithm=ALGORITHM,
    )
    return {"access_token": token, "token_type": "bearer"}


@router.get("/me", response_model=UserOut)
def me(email: str = Depends(get_current_email)):
    user = USERS[email]
    return {
        "id": user["id"],
        "email": email,
        "name": user["name"],
        "avatarId": user["avatarId"],
    }
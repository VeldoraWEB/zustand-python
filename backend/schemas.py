from pydantic import BaseModel


class LoginRequest(BaseModel):
    email: str
    password: str


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserOut(BaseModel):
    id: str
    email: str
    name: str
    avatarId: int


class Anime(BaseModel):
    id: int
    slug: str
    title: str
    description: str
    image: str
    genres: list[str]
    rating: float
    ratingCount: int
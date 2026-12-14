from fastapi import APIRouter, Depends, HTTPException

from auth import get_current_email
from data import ANIMES
from schemas import Anime

router = APIRouter(prefix="/api", tags=["anime"])


@router.get("/anime", response_model=list[Anime])
def list_anime():
    return ANIMES


@router.get("/anime/{slug}", response_model=Anime)
def anime_detail(slug: str):
    for item in ANIMES:
        if item["slug"] == slug:
            return item
    raise HTTPException(status_code=404, detail="Anime not found")


@router.get("/my-list", response_model=list[Anime])
def my_list(_: str = Depends(get_current_email)):
    return ANIMES[:2]
from typing import Annotated, Any

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field

from app.core.auth import get_current_user, require_role
from app.db.supabase import get_supabase_admin

router = APIRouter()
CurrentUser = Annotated[dict[str, Any], Depends(get_current_user)]


class ProfileUpdate(BaseModel):
    full_name: str = Field(min_length=1, max_length=120)
    phone: str | None = Field(default=None, max_length=32)
    role: str = Field(pattern="^(shopkeeper|customer)$")


@router.get("/me")
def get_me(user: CurrentUser) -> dict[str, Any]:
    result = get_supabase_admin().table("profiles").select("id,full_name,phone,role,created_at").eq("id", user["id"]).maybe_single().execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Profile not found; complete signup first")
    return result.data


@router.put("/me")
def update_me(body: ProfileUpdate, user: CurrentUser) -> dict[str, Any]:
    db = get_supabase_admin()
    existing = db.table("profiles").select("role").eq("id", user["id"]).maybe_single().execute()
    if existing.data and existing.data["role"] != body.role:
        raise HTTPException(status_code=403, detail="Account role cannot be changed")
    result = db.table("profiles").upsert({"id": user["id"], **body.model_dump()}).execute()
    return result.data[0]


class BusinessCreate(BaseModel):
    name: str = Field(min_length=1, max_length=160)
    category: str | None = Field(default=None, max_length=80)


@router.post("/businesses", status_code=201)
def create_business(body: BusinessCreate, user: CurrentUser) -> dict[str, Any]:
    require_role(user, "shopkeeper")
    db = get_supabase_admin()
    if db.table("businesses").select("id").eq("owner_id", user["id"]).maybe_single().execute().data:
        raise HTTPException(status_code=409, detail="This account already has a shop")
    result = db.table("businesses").insert({"owner_id": user["id"], **body.model_dump()}).execute()
    return result.data[0]


@router.get("/businesses/current")
def current_business(user: CurrentUser) -> dict[str, Any]:
    require_role(user, "shopkeeper")
    result = get_supabase_admin().table("businesses").select("*").eq("owner_id", user["id"]).maybe_single().execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Shop not found")
    return result.data

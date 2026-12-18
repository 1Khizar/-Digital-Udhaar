from typing import Annotated, Any

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from supabase import Client

from app.db.supabase import get_supabase_admin, get_supabase_auth

bearer = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
) -> dict[str, Any]:
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Bearer token required")
    try:
        user = get_supabase_auth().auth.get_user(credentials.credentials).user
    except Exception as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired access token") from exc
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired access token")
    return {"id": str(user.id), "email": user.email, "user_metadata": user.user_metadata or {}}


def require_role(user: dict[str, Any], role: str) -> None:
    profile = get_supabase_admin().table("profiles").select("role").eq("id", user["id"]).maybe_single().execute()
    if not profile.data or profile.data.get("role") != role:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail=f"{role} role required")


def require_business_owner(business_id: str, user: dict[str, Any], db: Client | None = None) -> dict[str, Any]:
    client = db or get_supabase_admin()
    result = client.table("businesses").select("*").eq("id", business_id).eq("owner_id", user["id"]).maybe_single().execute()
    if not result.data:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Shop not found")
    return result.data


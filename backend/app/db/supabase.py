from functools import lru_cache

from supabase import Client, create_client

from app.core.config import get_settings


@lru_cache
def get_supabase_admin() -> Client:
    """Server-only client. Never expose its service-role key to the browser."""
    settings = get_settings()
    return create_client(settings.supabase_url, settings.supabase_service_role_key)


def get_supabase_auth() -> Client:
    """Anon-key client used to validate a caller's Supabase access token."""
    settings = get_settings()
    return create_client(settings.supabase_url, settings.supabase_anon_key)


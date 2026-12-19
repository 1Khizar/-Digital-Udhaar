from fastapi import APIRouter, Depends
from app.core.auth import get_current_user

router = APIRouter(prefix="/api", tags=["Dashboards"])

@router.get("/businesses/{business_id}/dashboard-summary")
async def get_shopkeeper_dashboard(business_id: str, current_user: dict = Depends(get_current_user)):
    return {
        "active_customers_count": 5,
        "total_outstanding_balance": 12500.00,
        "recent_transactions": []
    }

@router.get("/customers/me/dashboard-summary")
async def get_customer_dashboard(current_user: dict = Depends(get_current_user)):
    return {
        "total_due_amount": 2500.00,
        "connected_shops": [{"business_id": "bus_123", "name": "Bismillah Kiryana"}]
    }
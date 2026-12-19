from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from app.schemas.business import BusinessCreate, BusinessResponse
from app.core.auth import get_current_user

router = APIRouter(prefix="/api/businesses", tags=["Businesses"])

@router.post("", response_model=BusinessResponse, status_code=status.HTTP_201_CREATED)
async def create_business(payload: BusinessCreate, current_user: dict = Depends(get_current_user)):
    # owner_id یوزر کے ٹوکن سے لیا جائے گا
    owner_id = current_user["id"]
    # service کے ذریعے DB میں سیو کریں
    return {"id": "bus_123", "owner_id": owner_id, "name": payload.name, "category": payload.category, "join_code": "UD1234"}

@router.get("/current", response_model=BusinessResponse)
async def get_current_business(current_user: dict = Depends(get_current_user)):
    # دکاندار کی دکان کی تفصیلات لوٹائیں
    return {"id": "bus_123", "owner_id": current_user["id"], "name": "Bismillah Kiryana", "category": "General Store", "join_code": "UD1234"}

@router.get("/{business_id}/customers", response_model=List[dict])
async def list_active_customers(business_id: str, current_user: dict = Depends(get_current_user)):
    # صرف active کسٹمرز لوٹائیں
    return [{"customer_id": "cust_1", "name": "Ali", "status": "active"}]
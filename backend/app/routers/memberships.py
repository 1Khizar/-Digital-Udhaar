from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from app.schemas.membership import JoinRequestCreate, JoinRequestUpdate, MembershipResponse
from app.core.auth import get_current_user

router = APIRouter(prefix="/api", tags=["Memberships"])

@router.post("/businesses/{business_id}/join-requests", response_model=MembershipResponse)
async def request_to_join(business_id: str, payload: JoinRequestCreate, current_user: dict = Depends(get_current_user)):
    return {"id": "mem_1", "business_id": business_id, "customer_id": current_user["id"], "status": "pending"}

@router.get("/businesses/{business_id}/join-requests", response_model=List[MembershipResponse])
async def get_pending_requests(business_id: str, current_user: dict = Depends(get_current_user)):
    return [{"id": "mem_1", "business_id": business_id, "customer_id": "cust_100", "status": "pending"}]

@router.patch("/join-requests/{request_id}", response_model=MembershipResponse)
async def update_request_status(request_id: str, payload: JoinRequestUpdate, current_user: dict = Depends(get_current_user)):
    return {"id": request_id, "business_id": "bus_123", "customer_id": "cust_100", "status": payload.status}
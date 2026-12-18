from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class JoinRequestCreate(BaseModel):
    join_code: str

class JoinRequestUpdate(BaseModel):
    status: str  # "active" یا "rejected"

class MembershipResponse(BaseModel):
    id: str
    business_id: str
    customer_id: str
    status: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
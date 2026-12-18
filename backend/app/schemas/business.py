from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class BusinessCreate(BaseModel):
    name: str
    category: str

class BusinessResponse(BaseModel):
    id: str
    owner_id: str
    name: str
    category: str
    join_code: str
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
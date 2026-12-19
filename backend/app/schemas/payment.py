 from decimal import Decimal
from datetime import datetime
from pydantic import BaseModel, ConfigDict, Field


class PaymentCreate(BaseModel):
    amount: Decimal = Field(gt=0, max_digits=12, decimal_places=2)
    note: str | None = None


class PaymentResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    transaction_id: str
    business_id: str
    customer_id: str
    amount: Decimal
    created_by: str
    created_at: datetime | None = None
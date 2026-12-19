 from datetime import date, datetime
from decimal import Decimal
from pydantic import BaseModel, ConfigDict, Field


class TransactionCreate(BaseModel):
    customer_id: str
    description: str = Field(min_length=1, max_length=500)
    amount: Decimal = Field(gt=0, max_digits=12, decimal_places=2)
    due_date: date | None = None


class TransactionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    business_id: str
    customer_id: str
    created_by: str
    description: str
    amount: Decimal
    paid_amount: Decimal
    remaining_amount: Decimal
    due_date: date | None = None
    created_at: datetime | None = None
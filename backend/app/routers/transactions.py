 
from decimal import Decimal
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Transaction
from app.schemas.transaction import TransactionCreate

router = APIRouter(tags=["Transactions"])


# 1. Create new Udhaar transaction
@router.post("/api/businesses/{business_id}/transactions")
def create_transaction(
    business_id: str,
    transaction: TransactionCreate,
    db: Session = Depends(get_db)
):
    if not business_id.strip():
        raise HTTPException(
            status_code=400,
            detail="Business ID is required"
        )

    new_transaction = Transaction(
        id=str(uuid4()),
        business_id=business_id,
        customer_id=transaction.customer_id,
        amount=transaction.amount,
        paid_amount=Decimal("0.00"),
        remaining_amount=transaction.amount,
        description=transaction.description,
        due_date=transaction.due_date
    )

    db.add(new_transaction)
    db.commit()
    db.refresh(new_transaction)

    return {
        "message": "Udhaar created successfully",
        "transaction": new_transaction
    }


# 2. Get business transactions
@router.get("/api/businesses/{business_id}/transactions")
def get_business_transactions(
    business_id: str,
    db: Session = Depends(get_db)
):
    transactions = (
        db.query(Transaction)
        .filter(Transaction.business_id == business_id)
        .all()
    )

    return [
        {
            "id": item.id,
            "business_id": item.business_id,
            "customer_id": item.customer_id,
            "amount": item.amount,
            "paid_amount": item.paid_amount,
            "remaining_amount": item.remaining_amount,
            "description": item.description,
            "due_date": item.due_date,
            "created_at": item.created_at
        }
        for item in transactions
    ]


# 3. Get customer transactions
@router.get("/api/customers/me/transactions")
def get_customer_transactions(
    customer_id: str,
    db: Session = Depends(get_db)
):
    transactions = (
        db.query(Transaction)
        .filter(Transaction.customer_id == customer_id)
        .all()
    )

    return transactions

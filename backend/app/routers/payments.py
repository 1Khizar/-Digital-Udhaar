 
from decimal import Decimal
from uuid import uuid4

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Transaction, Payment
from app.schemas.payment import PaymentCreate

router = APIRouter(tags=["Payments"])


# 1. Record a payment
@router.post("/api/transactions/{transaction_id}/payments")
def record_payment(
    transaction_id: str,
    payment: PaymentCreate,
    db: Session = Depends(get_db)
):
    transaction = (
        db.query(Transaction)
        .filter(Transaction.id == transaction_id)
        .with_for_update()
        .first()
    )

    if not transaction:
        raise HTTPException(
            status_code=404,
            detail="Transaction not found"
        )

    if payment.amount <= 0:
        raise HTTPException(
            status_code=400,
            detail="Payment must be greater than zero"
        )

    if payment.amount > transaction.remaining_amount:
        raise HTTPException(
            status_code=400,
            detail="Payment cannot exceed remaining balance"
        )

    new_payment = Payment(
        id=str(uuid4()),
        transaction_id=transaction_id,
        amount=payment.amount,
        note=payment.note
    )

    transaction.paid_amount = (
        transaction.paid_amount + payment.amount
    )

    transaction.remaining_amount = (
        transaction.amount - transaction.paid_amount
    )

    try:
        db.add(new_payment)
        db.commit()
        db.refresh(new_payment)
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Payment could not be recorded"
        )

    return {
        "message": "Payment recorded successfully",
        "transaction_id": transaction_id,
        "paid_amount": transaction.paid_amount,
        "remaining_amount": transaction.remaining_amount
    }


# 2. Get payment history
@router.get("/api/transactions/{transaction_id}/payments")
def get_payment_history(
    transaction_id: str,
    db: Session = Depends(get_db)
):
    transaction = (
        db.query(Transaction)
        .filter(Transaction.id == transaction_id)
        .first()
    )

    if not transaction:
        raise HTTPException(
            status_code=404,
            detail="Transaction not found"
        )

    payments = (
        db.query(Payment)
        .filter(Payment.transaction_id == transaction_id)
        .order_by(Payment.created_at.desc())
        .all()
    )

    return {
        "transaction_id": transaction_id,
        "payments": payments
    }

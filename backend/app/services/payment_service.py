
from decimal import Decimal


def validate_payment(
    payment_amount: Decimal,
    remaining_balance: Decimal
) -> Decimal:
    if payment_amount <= 0:
        raise ValueError("Payment must be greater than zero.")

    if remaining_balance <= 0:
        raise ValueError("No remaining balance is due.")

    if payment_amount > remaining_balance:
        raise ValueError("Payment cannot exceed remaining balance.")

    return remaining_balance - payment_amount

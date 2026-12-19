
from decimal import Decimal


def calculate_remaining_balance(
    original_amount: Decimal,
    total_paid: Decimal
) -> Decimal:
    if original_amount <= 0:
        raise ValueError("Udhaar amount must be greater than zero.")

    if total_paid < 0:
        raise ValueError("Total payment cannot be negative.")

    if total_paid > original_amount:
        raise ValueError("Payments cannot exceed the original Udhaar amount.")

    return original_amount - total_paid

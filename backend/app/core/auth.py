# backend/app/core/auth.py

async def get_current_user():
    """
    ٹیسٹنگ کے لیے عارضی یوزر (Mock User)۔
    جب خضر (Khizar) آتھ کا مکمل لاجک لکھ لے گا، تو یہ اصلی Supabase Token کو چیک کرے گا۔
    """
    return {
        "id": "user_mock_123",
        "email": "bashir@example.com",
        "role": "shopkeeper"
    }
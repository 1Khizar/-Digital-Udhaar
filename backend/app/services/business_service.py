import random
import string

def generate_join_code() -> str:
    """6 ہندسوں کا رینڈم جوائن کوڈ جنریٹ کرتا ہے"""
    return ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))

async def create_new_business(db, owner_id: str, name: str, category: str):
    join_code = generate_join_code()
    data = {
        "owner_id": owner_id,
        "name": name,
        "category": category,
        "join_code": join_code
    }
    response = db.table("businesses").insert(data).execute()
    return response.data
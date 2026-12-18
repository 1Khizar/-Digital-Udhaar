async def create_join_request(db, customer_id: str, join_code: str):
    # 1. Join Code سے دکان تلاش کریں
    bus_res = db.table("businesses").select("id").eq("join_code", join_code).execute()
    if not bus_res.data:
        return None
    
    business_id = bus_res.data["id"]
    
    # 2. Pending membership ریکارڈ بنائیں
    data = {
        "business_id": business_id,
        "customer_id": customer_id,
        "status": "pending"
    }
    res = db.table("business_memberships").insert(data).execute()
    return res.data
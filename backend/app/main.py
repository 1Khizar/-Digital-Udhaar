from fastapi import FastAPI
from app.routers import businesses, memberships, dashboards

app = FastAPI(title="Digital Udhaar API")

# روٹرز شامل کریں
app.include_router(businesses.router)
app.include_router(memberships.router)
app.include_router(dashboards.router)

@app.get("/")
def read_root():
    return {"message": "Digital Udhaar API is running successfully!"}
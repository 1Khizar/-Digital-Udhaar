from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.transactions import router as transactions_router
from app.routers.payments import router as payments_router

app = FastAPI(
    title="Digital Udhaar API",
    description="Udhaar and Payment Management System",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:3001",
    "http://127.0.0.1:3001"
],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(transactions_router)
app.include_router(payments_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to Digital Udhaar Backend!",
        "status": "Running Successfully"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}
 
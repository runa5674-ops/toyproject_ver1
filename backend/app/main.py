from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .models import User, Family, Transaction, Allowance
from .routes import (
    auth_router,
    transactions_router,
    allowances_router,
    balance_router,
    users_router
)
import os
from pathlib import Path

# Ensure database directory exists
db_url = os.getenv("DATABASE_URL", "sqlite:///./allowance.db")
if db_url.startswith("sqlite:///"):
    db_path = db_url.replace("sqlite:///", "")
    db_dir = Path(db_path).parent
    if db_dir != Path("."):
        db_dir.mkdir(parents=True, exist_ok=True)
        print(f"Database directory created/verified: {db_dir.absolute()}")

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="용돈 관리 API",
    description="자녀 용돈 관리 서비스 API",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(transactions_router)
app.include_router(allowances_router)
app.include_router(balance_router)
app.include_router(users_router)


@app.get("/")
def read_root():
    return {"message": "용돈 관리 API 서버"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.chatbot import router as chatbot_router
from app.config import get_settings
from app.database import init_db

app = FastAPI(
    title="CDAX Chatbot API",
    version="2.0.0",
    docs_url="/docs",
    redoc_url=None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=get_settings().allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

app.include_router(chatbot_router, prefix="/api/chatbot")

init_db()

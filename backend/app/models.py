from pydantic import BaseModel, Field
from typing import Literal


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    session_id: str = Field(..., min_length=1, max_length=128)
    message: str = Field(..., min_length=1, max_length=2000)


class SourceReference(BaseModel):
    title: str
    section: str


class ChatResponse(BaseModel):
    reply: str
    sources: list[SourceReference] = []
    session_id: str


class ClearRequest(BaseModel):
    session_id: str = Field(..., min_length=1, max_length=128)


class HealthResponse(BaseModel):
    status: str
    model: str

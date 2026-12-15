from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime


class ChatbotStartRequest(BaseModel):
    session_id: Optional[str] = None


class ChatbotMessageRequest(BaseModel):
    session_id: str = Field(..., min_length=1, max_length=128)
    message: Optional[str] = Field(None, max_length=2000)
    option: Optional[str] = Field(None, max_length=200)


class ChatbotResponse(BaseModel):
    session_id: str
    state: str
    message: str
    input_type: str
    options: List[str] = []
    completed: bool = False
    enquiry: Optional[Dict[str, Any]] = None
    error: Optional[str] = None


class EnquiryPublic(BaseModel):
    id: int
    session_id: str
    enquiry_category: str
    sub_category: Optional[str] = None
    selected_course: Optional[str] = None
    created_at: datetime

    model_config = {"from_attributes": True}


class EnquiryCreate(BaseModel):
    session_id: str


class EnquiryResult(BaseModel):
    success: bool
    enquiry_id: Optional[int] = None
    message: str

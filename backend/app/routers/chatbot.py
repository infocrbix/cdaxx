"""
CDAX Student Enquiry Chatbot — API router.

Endpoints:
  POST /api/chatbot/start      — begin a new session
  POST /api/chatbot/message    — send message / select option
  POST /api/chatbot/enquiry    — save completed enquiry
  GET  /api/chatbot/enquiries  — list enquiries
"""

import uuid
import logging
from typing import List

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db, init_db
from app.services.conversation import ConversationEngine, FallbackEngine
from app.db_models import StudentEnquiry, ChatSession
from app.schemas.enquiry import (
    ChatbotStartRequest, ChatbotMessageRequest,
    ChatbotResponse, EnquiryCreate, EnquiryResult, EnquiryPublic,
)

router = APIRouter()
log = logging.getLogger(__name__)


@router.on_event("startup")
def _startup():
    init_db()


@router.post("/start", response_model=ChatbotResponse)
def start_chatbot(request: ChatbotStartRequest, db: Session = Depends(get_db)):
    session_id = request.session_id or str(uuid.uuid4())
    try:
        return ConversationEngine(db, session_id).start()
    except Exception as exc:
        log.warning("DB unavailable, using fallback: %s", exc)
        return FallbackEngine(session_id).start()


@router.post("/message", response_model=ChatbotResponse)
def chatbot_message(request: ChatbotMessageRequest, db: Session = Depends(get_db)):
    try:
        return ConversationEngine(db, request.session_id).process(request.message, request.option)
    except Exception as exc:
        log.warning("DB unavailable, using fallback: %s", exc)
        return FallbackEngine(request.session_id).process(request.message, request.option)


@router.post("/enquiry", response_model=EnquiryResult)
def save_enquiry(request: EnquiryCreate, db: Session = Depends(get_db)):
    try:
        session = db.query(ChatSession).filter(ChatSession.id == request.session_id).first()
        if not session:
            raise HTTPException(status_code=404, detail="Session not found")
        if session.status == "completed":
            existing = db.query(StudentEnquiry).filter(
                StudentEnquiry.session_id == request.session_id
            ).first()
            return EnquiryResult(success=True, enquiry_id=existing.id if existing else None,
                                 message="Enquiry already recorded.")
        result = ConversationEngine(db, request.session_id)._confirm("✅ Confirm & Submit")
        existing = db.query(StudentEnquiry).filter(
            StudentEnquiry.session_id == request.session_id
        ).first()
        return EnquiryResult(success=True, enquiry_id=existing.id if existing else None,
                             message="Enquiry recorded successfully.")
    except HTTPException:
        raise
    except Exception as exc:
        log.error("save_enquiry failed: %s", exc)
        raise HTTPException(status_code=500, detail="Unable to save enquiry.")


@router.get("/enquiries", response_model=List[EnquiryPublic])
def list_enquiries(db: Session = Depends(get_db)):
    return db.query(StudentEnquiry).order_by(StudentEnquiry.created_at.desc()).all()

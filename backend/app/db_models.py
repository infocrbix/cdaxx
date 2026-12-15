"""
SQLAlchemy ORM models for the CDAX student enquiry chatbot.
"""

from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, JSON, func
from sqlalchemy.orm import relationship
from app.database import Base


class ChatSession(Base):
    __tablename__ = "chat_sessions"

    id = Column(String, primary_key=True, index=True)
    student_name = Column(String, nullable=True)
    student_email = Column(String, nullable=True)
    enquiry_category = Column(String, nullable=True)
    sub_category = Column(String, nullable=True)
    selected_course = Column(String, nullable=True)
    answers = Column(JSON, nullable=True)
    current_state = Column(String, default="welcome")
    status = Column(String, default="active")
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    messages = relationship("ChatMessage", back_populates="session", cascade="all, delete-orphan")
    enquiry = relationship("StudentEnquiry", back_populates="session", uselist=False, cascade="all, delete-orphan")


class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, ForeignKey("chat_sessions.id", ondelete="CASCADE"), index=True)
    role = Column(String)
    content = Column(String)
    options = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    session = relationship("ChatSession", back_populates="messages")


class StudentEnquiry(Base):
    __tablename__ = "student_enquiries"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, ForeignKey("chat_sessions.id", ondelete="CASCADE"), unique=True, index=True)
    student_name = Column(String, nullable=False)
    student_email = Column(String, nullable=False)
    enquiry_category = Column(String, nullable=False)
    sub_category = Column(String, nullable=True)
    selected_course = Column(String, nullable=True)
    answers = Column(JSON, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    session = relationship("ChatSession", back_populates="enquiry")

"""
Backend tests for the CDAX student enquiry chatbot.
Covers: conversation flow, email validation, category/sub-category/course selection,
        detailed questions, confirmation, DB persistence, duplicate prevention.
"""

import pytest
from unittest.mock import patch
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.main import app
from app.database import Base, get_db, engine as _default_engine
from app.db_models import ChatSession, StudentEnquiry


# ── Test database setup ──────────────────────────────────────────────

TEST_DB_URL = "sqlite:///./test_cdax_chatbot.db"
test_engine = create_engine(TEST_DB_URL, connect_args={"check_same_thread": False})
TestSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)


@pytest.fixture(autouse=True)
def test_db(monkeypatch):
    """Use a fresh test SQLite database for every test."""
    Base.metadata.create_all(bind=test_engine)

    def override_get_db():
        db = TestSessionLocal()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db
    yield
    Base.metadata.drop_all(bind=test_engine)
    app.dependency_overrides.clear()
    try:
        import os
        os.remove(TEST_DB_URL.replace("sqlite:///", ""))
    except OSError:
        pass


@pytest.fixture
def client(test_db):
    return TestClient(app)


# ── Helpers ──────────────────────────────────────────────────────────

def _start(client):
    resp = client.post("/api/chatbot/start", json={})
    assert resp.status_code == 200, resp.text
    return resp.json()


def _message(client, session_id, message=None, option=None):
    body = {"session_id": session_id}
    if message is not None:
        body["message"] = message
    if option is not None:
        body["option"] = option
    resp = client.post("/api/chatbot/message", json=body)
    return resp


# ── Tests ────────────────────────────────────────────────────────────

def test_start_returns_welcome_and_asks_name(client):
    data = _start(client)
    assert data["state"] == "collect_name"
    assert "name" in data["message"].lower() or "Welcome" in data["message"]
    assert data["input_type"] == "text"
    assert data["completed"] is False


def test_collect_name_then_email(client):
    data = _start(client)
    sid = data["session_id"]

    resp = _message(client, sid, message="Alice Smith")
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "collect_email"
    assert "email" in data["message"].lower()
    assert "Alice" in data["message"]


def test_empty_name_rejected(client):
    data = _start(client)
    sid = data["session_id"]

    resp = _message(client, sid, message="")
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "collect_name"
    assert data["error"] is not None


def test_invalid_email_rejected(client):
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Alice Smith")

    resp = _message(client, sid, message="not-an-email")
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "collect_email"
    assert data["error"] is not None


def test_valid_email_leads_to_category(client):
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Alice Smith")
    resp = _message(client, sid, message="alice@example.com")
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "category_selection"
    assert data["input_type"] == "options"
    assert set(data["options"]) == {"Courses", "Certifications", "General Enquiry"}


def test_category_selection_leads_to_sub_category(client):
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Alice Smith")
    _message(client, sid, message="alice@example.com")

    resp = _message(client, sid, option="Courses")
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "sub_category"
    assert "Programming" in data["options"]
    assert "Artificial Intelligence" in data["options"]


def test_invalid_category_option_rejected(client):
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Alice Smith")
    _message(client, sid, message="alice@example.com")

    resp = _message(client, sid, option="Not a Category")
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "category_selection"
    assert data["error"] is not None


def test_courses_ai_ml_flow(client):
    """Test 1: Courses -> Artificial Intelligence -> Machine Learning."""
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Alice Smith")
    _message(client, sid, message="alice@example.com")
    _message(client, sid, option="Courses")
    _message(client, sid, option="Artificial Intelligence")

    resp = _message(client, sid, option="Machine Learning")
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "detailed_questions"
    assert data["input_type"] == "text"
    assert "education" in data["message"].lower()

    # Answer all detailed questions
    resp = _message(client, sid, message="Bachelor's")
    assert resp.status_code == 200
    data = resp.json()
    assert data["input_type"] == "options"
    assert set(data["options"]) == {"Beginner", "Experienced"}

    resp = _message(client, sid, option="Beginner")
    data = resp.json()
    assert set(data["options"]) == {"Online", "Offline"}

    resp = _message(client, sid, option="Online")
    data = resp.json()
    assert data["input_type"] == "text"
    assert "start" in data["message"].lower()

    resp = _message(client, sid, message="Next month")
    data = resp.json()
    assert data["state"] == "confirmation"
    assert data["input_type"] == "options"
    assert set(data["options"]) == {"Confirm", "Restart"}


def test_courses_programming_python_flow(client):
    """Test 2: Courses -> Programming -> Python."""
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Bob")
    _message(client, sid, message="bob@example.com")
    _message(client, sid, option="Courses")
    _message(client, sid, option="Programming")

    resp = _message(client, sid, option="Python")
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "detailed_questions"


def test_certifications_technical_flow(client):
    """Test 3: Certifications -> Technical Certifications."""
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Carol")
    _message(client, sid, message="carol@example.com")
    _message(client, sid, option="Certifications")
    _message(client, sid, option="Technical Certifications")

    resp = _message(client, sid, option="AWS Certified")  # any text input goes to detailed
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "detailed_questions"


def test_general_enquiry_fees_flow(client):
    """Test 4: General Enquiry -> Course Fees."""
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Dave")
    _message(client, sid, message="dave@example.com")
    _message(client, sid, option="General Enquiry")
    _message(client, sid, option="Course Fees")

    resp = _message(client, sid)
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "detailed_questions"


def test_confirmation_and_save(client):
    """Test 9: Enquiry successfully saved in the database."""
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Eve")
    _message(client, sid, message="eve@example.com")
    _message(client, sid, option="Courses")
    _message(client, sid, option="Programming")
    _message(client, sid, option="Python")
    _message(client, sid, message="High School")
    _message(client, sid, option="Beginner")
    _message(client, sid, option="Online")
    _message(client, sid, message="Soon")

    # Confirm
    resp = _message(client, sid, option="Confirm")
    assert resp.status_code == 200
    data = resp.json()
    assert data["completed"] is True
    assert data["enquiry"] is not None
    assert data["enquiry"]["student_name"] == "Eve"
    assert data["enquiry"]["student_email"] == "eve@example.com"
    assert data["enquiry"]["enquiry_category"] == "Courses"

    # Verify persisted in DB
    db = TestSessionLocal()
    try:
        enquiry = db.query(StudentEnquiry).filter(StudentEnquiry.session_id == sid).first()
        assert enquiry is not None
        assert enquiry.student_name == "Eve"
        assert enquiry.student_email == "eve@example.com"
    finally:
        db.close()


def test_duplicate_enquiry_prevention(client):
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Frank")
    _message(client, sid, message="frank@example.com")
    _message(client, sid, option="Courses")
    _message(client, sid, option="Programming")
    _message(client, sid, option="Java")
    _message(client, sid, message="B.Tech")
    _message(client, sid, option="Experienced")
    _message(client, sid, option="Offline")
    _message(client, sid, message="Now")

    # Confirm and save
    resp = _message(client, sid, option="Confirm")
    assert resp.status_code == 200
    assert resp.json()["completed"] is True

    # Duplicate prevention via the /enquiry endpoint
    resp = client.post(
        "/api/chatbot/enquiry", json={"session_id": sid}
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["success"] is True
    assert "already" in data["message"].lower() or data["enquiry_id"] is not None

    # Verify only one enquiry row exists for this session
    db = TestSessionLocal()
    try:
        count = (
            db.query(StudentEnquiry)
            .filter(StudentEnquiry.session_id == sid)
            .count()
        )
        assert count == 1
    finally:
        db.close()


def test_restart_conversation(client):
    """Test 8: Student restarts the conversation."""
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Grace")
    _message(client, sid, message="grace@example.com")
    _message(client, sid, option="Courses")
    _message(client, sid, option="Programming")
    _message(client, sid, option="Python")
    _message(client, sid, message="High School")
    _message(client, sid, option="Beginner")
    _message(client, sid, option="Online")
    _message(client, sid, message="Soon")

    # Now at confirmation - restart
    resp = _message(client, sid, option="Restart")
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "collect_name"
    assert "name" in data["message"].lower()


def test_unexpected_input_handled_gracefully(client):
    """Handle unexpected text inputs gracefully."""
    data = _start(client)
    sid = data["session_id"]
    _message(client, sid, message="Alice Smith")
    _message(client, sid, message="alice@example.com")
    _message(client, sid, option="Courses")
    _message(client, sid, option="Programming")

    # Send random text instead of selecting a course option
    resp = _message(client, sid, message="blah blah random")
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "course_selection"  # still asking for course
    assert data["error"] is not None

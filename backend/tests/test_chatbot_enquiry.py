"""
Backend tests for the CDAX student enquiry chatbot.
Covers: full conversation flow, validation, category/course selection,
        experience/mode/schedule, confirmation, DB persistence, duplicate prevention.
"""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.main import app
from app.database import Base, get_db
from app.db_models import ChatSession, StudentEnquiry


# ── Test database setup ──────────────────────────────────────────────

TEST_DB_URL = "sqlite:///./test_cdax_chatbot.db"
test_engine = create_engine(TEST_DB_URL, connect_args={"check_same_thread": False})
TestSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)


@pytest.fixture(autouse=True)
def test_db():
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
        os.remove("./test_cdax_chatbot.db")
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


def _msg(client, sid, message=None, option=None):
    body = {"session_id": sid}
    if message is not None:
        body["message"] = message
    if option is not None:
        body["option"] = option
    resp = client.post("/api/chatbot/message", json=body)
    assert resp.status_code == 200, resp.text
    return resp.json()


def _full_flow(client, name="Alice", email="alice@example.com", phone="9876543210",
               category="Courses & Training", sub="Programming", course="Python",
               experience="Fresher / Student", mode="Online",
               schedule="Weekdays (Mon–Fri)"):
    """Drive a complete conversation to confirmation step."""
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message=name)
    _msg(client, sid, message=email)
    _msg(client, sid, message=phone)
    _msg(client, sid, option=category)
    _msg(client, sid, option=sub)
    if category == "Courses & Training":
        _msg(client, sid, option=course)
    _msg(client, sid, option=experience)
    _msg(client, sid, option=mode)
    _msg(client, sid, option=schedule)
    return sid


# ── Tests ────────────────────────────────────────────────────────────

def test_start_returns_welcome_and_asks_name(client):
    data = _start(client)
    assert data["state"] == "collect_name"
    assert "name" in data["message"].lower() or "welcome" in data["message"].lower()
    assert data["input_type"] == "text"
    assert data["completed"] is False


def test_collect_name_then_asks_email(client):
    data = _start(client)
    sid = data["session_id"]
    data = _msg(client, sid, message="Alice Smith")
    assert data["state"] == "collect_email"
    assert "email" in data["message"].lower()
    assert "Alice" in data["message"]


def test_empty_name_rejected(client):
    data = _start(client)
    sid = data["session_id"]
    data = _msg(client, sid, message="")
    assert data["state"] == "collect_name"
    assert data["error"] is not None


def test_invalid_email_rejected(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Alice Smith")
    data = _msg(client, sid, message="not-an-email")
    assert data["state"] == "collect_email"
    assert data["error"] is not None


def test_valid_email_leads_to_phone(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Alice Smith")
    data = _msg(client, sid, message="alice@example.com")
    assert data["state"] == "collect_phone"
    assert data["input_type"] == "text"


def test_invalid_phone_rejected(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Alice Smith")
    _msg(client, sid, message="alice@example.com")
    data = _msg(client, sid, message="abc")
    assert data["state"] == "collect_phone"
    assert data["error"] is not None


def test_valid_phone_leads_to_category(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Alice Smith")
    _msg(client, sid, message="alice@example.com")
    data = _msg(client, sid, message="9876543210")
    assert data["state"] == "category_selection"
    assert data["input_type"] == "options"
    assert "Courses & Training" in data["options"]
    assert "Certifications" in data["options"]
    assert "Placement Assistance" in data["options"]
    assert "Fees & Scholarships" in data["options"]


def test_invalid_category_rejected(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Alice Smith")
    _msg(client, sid, message="alice@example.com")
    _msg(client, sid, message="9876543210")
    data = _msg(client, sid, option="Not a Category")
    assert data["state"] == "category_selection"
    assert data["error"] is not None


def test_courses_training_leads_to_sub_category(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Alice Smith")
    _msg(client, sid, message="alice@example.com")
    _msg(client, sid, message="9876543210")
    data = _msg(client, sid, option="Courses & Training")
    assert data["state"] == "sub_category"
    assert "Programming" in data["options"]
    assert "Artificial Intelligence" in data["options"]


def test_courses_programming_python_flow(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Bob")
    _msg(client, sid, message="bob@example.com")
    _msg(client, sid, message="9000000000")
    _msg(client, sid, option="Courses & Training")
    _msg(client, sid, option="Programming")
    data = _msg(client, sid, option="Python")
    assert data["state"] == "experience"
    assert data["input_type"] == "options"
    assert "Fresher / Student" in data["options"]


def test_courses_ai_ml_flow(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Alice")
    _msg(client, sid, message="alice@example.com")
    _msg(client, sid, message="9876543210")
    _msg(client, sid, option="Courses & Training")
    _msg(client, sid, option="Artificial Intelligence")
    data = _msg(client, sid, option="Machine Learning")
    assert data["state"] == "experience"
    assert "Fresher / Student" in data["options"]


def test_certifications_flow(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Carol")
    _msg(client, sid, message="carol@example.com")
    _msg(client, sid, message="9111111111")
    _msg(client, sid, option="Certifications")
    data = _msg(client, sid, option="Technical Certifications")
    # No course step for certifications — goes straight to experience
    assert data["state"] == "experience"


def test_placement_assistance_flow(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Dave")
    _msg(client, sid, message="dave@example.com")
    _msg(client, sid, message="9222222222")
    _msg(client, sid, option="Placement Assistance")
    data = _msg(client, sid, option="Resume Building")
    assert data["state"] == "experience"


def test_fees_scholarships_flow(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Eve")
    _msg(client, sid, message="eve@example.com")
    _msg(client, sid, message="9333333333")
    _msg(client, sid, option="Fees & Scholarships")
    data = _msg(client, sid, option="Course Fees")
    assert data["state"] == "experience"


def test_experience_mode_schedule_flow(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Frank")
    _msg(client, sid, message="frank@example.com")
    _msg(client, sid, message="9444444444")
    _msg(client, sid, option="Courses & Training")
    _msg(client, sid, option="Programming")
    _msg(client, sid, option="Python")

    data = _msg(client, sid, option="Fresher / Student")
    assert data["state"] == "mode"
    assert "Online" in data["options"]
    assert "Offline" in data["options"]
    assert "Hybrid" in data["options"]

    data = _msg(client, sid, option="Online")
    assert data["state"] == "schedule"
    assert "Weekdays (Mon–Fri)" in data["options"]

    data = _msg(client, sid, option="Weekdays (Mon–Fri)")
    assert data["state"] == "confirmation"
    assert "✅ Confirm & Submit" in data["options"]
    assert "🔄 Start Over" in data["options"]


def test_confirmation_message_contains_all_details(client):
    sid = _full_flow(client)
    data = _msg(client, sid, option="✅ Confirm & Submit")
    # Verify confirmation message had all fields before submit
    # (we check the completed response)
    assert data["completed"] is True
    assert data["enquiry"]["student_name"] == "Alice"
    assert data["enquiry"]["student_email"] == "alice@example.com"
    assert data["enquiry"]["student_phone"] == "9876543210"
    assert data["enquiry"]["enquiry_category"] == "Courses & Training"
    assert data["enquiry"]["sub_category"] == "Programming"
    assert data["enquiry"]["selected_course"] == "Python"
    assert data["enquiry"]["experience"] == "Fresher / Student"
    assert data["enquiry"]["mode"] == "Online"
    assert data["enquiry"]["schedule"] == "Weekdays (Mon–Fri)"


def test_enquiry_saved_in_db(client):
    sid = _full_flow(client)
    _msg(client, sid, option="✅ Confirm & Submit")

    db = TestSessionLocal()
    try:
        enquiry = db.query(StudentEnquiry).filter(StudentEnquiry.session_id == sid).first()
        assert enquiry is not None
        assert enquiry.student_name == "Alice"
        assert enquiry.student_email == "alice@example.com"
        assert enquiry.enquiry_category == "Courses & Training"
        assert enquiry.selected_course == "Python"
        answers = enquiry.answers or {}
        assert answers.get("phone") == "9876543210"
        assert answers.get("experience") == "Fresher / Student"
        assert answers.get("mode") == "Online"
        assert answers.get("schedule") == "Weekdays (Mon–Fri)"
    finally:
        db.close()


def test_duplicate_enquiry_prevention(client):
    sid = _full_flow(client)
    _msg(client, sid, option="✅ Confirm & Submit")

    # Call /enquiry endpoint again — should return already recorded
    resp = client.post("/api/chatbot/enquiry", json={"session_id": sid})
    assert resp.status_code == 200
    data = resp.json()
    assert data["success"] is True
    assert "already" in data["message"].lower()

    # Only one row in DB
    db = TestSessionLocal()
    try:
        count = db.query(StudentEnquiry).filter(StudentEnquiry.session_id == sid).count()
        assert count == 1
    finally:
        db.close()


def test_restart_from_confirmation(client):
    sid = _full_flow(client)
    data = _msg(client, sid, option="🔄 Start Over")
    assert data["state"] == "collect_name"
    assert "name" in data["message"].lower() or "welcome" in data["message"].lower()


def test_invalid_option_at_course_step(client):
    data = _start(client)
    sid = data["session_id"]
    _msg(client, sid, message="Alice Smith")
    _msg(client, sid, message="alice@example.com")
    _msg(client, sid, message="9876543210")
    _msg(client, sid, option="Courses & Training")
    _msg(client, sid, option="Programming")
    data = _msg(client, sid, option="InvalidCourse")
    assert data["state"] == "course_selection"
    assert data["error"] is not None


def test_list_enquiries_endpoint(client):
    sid = _full_flow(client)
    _msg(client, sid, option="✅ Confirm & Submit")
    resp = client.get("/api/chatbot/enquiries")
    assert resp.status_code == 200
    items = resp.json()
    assert len(items) >= 1
    assert items[0]["enquiry_category"] == "Courses & Training"


def test_session_not_found_returns_404(client):
    resp = client.post("/api/chatbot/enquiry", json={"session_id": "nonexistent-session-id"})
    assert resp.status_code == 404

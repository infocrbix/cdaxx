"""
Backend Tests — CDAX AI Chatbot
Covers: health, chat, clear, conversation memory, RAG retrieval,
        API failures, unauthorized access, session isolation.
"""

import pytest
from unittest.mock import patch
from app.services import memory as mem_service
from app.services.retriever import retrieve


# ══════════════════════════════════════════════════════════════════
# 1. Health endpoint
# ══════════════════════════════════════════════════════════════════

async def test_health_returns_ok(client):
    resp = await client.get("/api/v1/health")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "ok"
    assert "model" in data


# ══════════════════════════════════════════════════════════════════
# 2. Basic chat — greeting (no Gemini call needed)
# ══════════════════════════════════════════════════════════════════

async def test_greeting_returns_welcome(client):
    resp = await client.post(
        "/api/v1/chat",
        json={"session_id": "sess_greet", "message": "hi"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert "cdax" in data["reply"].lower() or "welcome" in data["reply"].lower()
    assert data["session_id"] == "sess_greet"


async def test_greeting_hello(client):
    resp = await client.post(
        "/api/v1/chat",
        json={"session_id": "sess_hello", "message": "hello"},
    )
    assert resp.status_code == 200
    assert resp.json()["reply"] != ""


# ══════════════════════════════════════════════════════════════════
# 3. RAG retrieval — knowledge-based questions
# ══════════════════════════════════════════════════════════════════

async def test_course_question_uses_rag(client, mock_gemini):
    resp = await client.post(
        "/api/v1/chat",
        json={"session_id": "sess_rag", "message": "What courses do you offer?"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["reply"] != ""
    # RAG should have found course chunks → sources populated
    assert len(data["sources"]) > 0


async def test_fees_question_returns_sources(client, mock_gemini):
    resp = await client.post(
        "/api/v1/chat",
        json={"session_id": "sess_fees", "message": "What are the course fees?"},
    )
    assert resp.status_code == 200
    assert len(resp.json()["sources"]) > 0


async def test_certificate_question(client, mock_gemini):
    resp = await client.post(
        "/api/v1/chat",
        json={"session_id": "sess_cert", "message": "Do I get a certificate?"},
    )
    assert resp.status_code == 200
    assert resp.json()["reply"] != ""


# ══════════════════════════════════════════════════════════════════
# 4. RAG retriever unit tests
# ══════════════════════════════════════════════════════════════════

def test_retriever_finds_course_chunks():
    context, sources = retrieve("What courses are available?")
    assert context != ""
    assert len(sources) > 0


def test_retriever_finds_fees():
    context, sources = retrieve("how much does it cost")
    assert "1999" in context or "fees" in context.lower()


def test_retriever_returns_empty_for_unrelated():
    context, sources = retrieve("xyzzy foobar nonsense query 12345")
    assert context == ""
    assert sources == []


def test_retriever_top_k_limit():
    context, sources = retrieve("courses fees certificate placement support")
    assert len(sources) <= 3  # TOP_K = 3


# ══════════════════════════════════════════════════════════════════
# 5. Conversation memory — context and isolation
# ══════════════════════════════════════════════════════════════════

def test_memory_stores_turns():
    mem_service.clear_session("test_mem_1")
    mem_service.add_turn("test_mem_1", "Hello", "Hi there!")
    history = mem_service.get_history("test_mem_1")
    assert len(history) == 2
    assert history[0].role == "user"
    assert history[1].role == "assistant"


def test_memory_session_isolation():
    mem_service.clear_session("iso_a")
    mem_service.clear_session("iso_b")
    mem_service.add_turn("iso_a", "Question A", "Answer A")
    history_b = mem_service.get_history("iso_b")
    assert len(history_b) == 0


def test_memory_history_limit():
    mem_service.clear_session("limit_sess")
    for i in range(15):
        mem_service.add_turn("limit_sess", f"Q{i}", f"A{i}")
    history = mem_service.get_history("limit_sess")
    # MAX_HISTORY_TURNS=10 → max 20 messages
    assert len(history) <= 20


def test_memory_clear_session():
    mem_service.add_turn("clear_sess", "msg", "reply")
    mem_service.clear_session("clear_sess")
    assert mem_service.get_history("clear_sess") == []


# ══════════════════════════════════════════════════════════════════
# 6. Follow-up / conversation context
# ══════════════════════════════════════════════════════════════════

async def test_followup_question_uses_history(client, mock_gemini):
    sid = "sess_followup"
    # First turn
    await client.post(
        "/api/v1/chat",
        json={"session_id": sid, "message": "What courses do you offer?"},
    )
    # Follow-up
    resp = await client.post(
        "/api/v1/chat",
        json={"session_id": sid, "message": "Which one is best for beginners?"},
    )
    assert resp.status_code == 200
    # History should now have 4 messages (2 turns)
    history = mem_service.get_history(sid)
    assert len(history) == 4


# ══════════════════════════════════════════════════════════════════
# 7. Clear chat endpoint
# ══════════════════════════════════════════════════════════════════

async def test_clear_chat_endpoint(client, mock_gemini):
    sid = "sess_clear_api"
    await client.post(
        "/api/v1/chat",
        json={"session_id": sid, "message": "hello"},
    )
    resp = await client.post(
        "/api/v1/clear",
        json={"session_id": sid},
    )
    assert resp.status_code == 200
    assert resp.json()["status"] == "cleared"
    assert mem_service.get_history(sid) == []


# ══════════════════════════════════════════════════════════════════
# 8. API / LLM failure handling
# ══════════════════════════════════════════════════════════════════

async def test_gemini_failure_returns_503(client):
    with patch(
        "app.services.gemini_service.generate_reply",
        side_effect=RuntimeError("Gemini API failed after 3 attempts: timeout"),
    ):
        resp = await client.post(
            "/api/v1/chat",
            json={"session_id": "sess_fail", "message": "What courses do you have?"},
        )
    assert resp.status_code == 503
    assert "failed" in resp.json()["detail"].lower()


async def test_unexpected_error_returns_500(client):
    with patch(
        "app.services.router.route",
        side_effect=Exception("Unexpected internal error"),
    ):
        resp = await client.post(
            "/api/v1/chat",
            json={"session_id": "sess_500", "message": "test"},
        )
    assert resp.status_code == 500


# ══════════════════════════════════════════════════════════════════
# 9. Input validation — unauthorized / invalid input
# ══════════════════════════════════════════════════════════════════

async def test_empty_message_rejected(client):
    resp = await client.post(
        "/api/v1/chat",
        json={"session_id": "sess_empty", "message": ""},
    )
    assert resp.status_code == 422


async def test_missing_session_id_rejected(client):
    resp = await client.post(
        "/api/v1/chat",
        json={"message": "hello"},
    )
    assert resp.status_code == 422


async def test_message_too_long_rejected(client):
    resp = await client.post(
        "/api/v1/chat",
        json={"session_id": "sess_long", "message": "x" * 2001},
    )
    assert resp.status_code == 422


async def test_escalation_trigger_returns_support_message(client):
    resp = await client.post(
        "/api/v1/chat",
        json={"session_id": "sess_esc", "message": "I want a refund dispute resolved"},
    )
    assert resp.status_code == 200
    assert "info@crbix.in" in resp.json()["reply"]


# ══════════════════════════════════════════════════════════════════
# 10. CORS — disallowed origin
# ══════════════════════════════════════════════════════════════════

async def test_cors_disallowed_origin(client):
    resp = await client.get(
        "/api/v1/health",
        headers={"Origin": "http://evil.com"},
    )
    # FastAPI returns 200 but without Access-Control-Allow-Origin header
    assert "access-control-allow-origin" not in resp.headers

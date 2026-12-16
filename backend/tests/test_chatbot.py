"""
Backend Tests — CDAX Chatbot
Covers: chatbot endpoints, input validation, session isolation,
        RAG retriever unit tests, memory unit tests, CORS.
"""

import pytest
from httpx import AsyncClient, ASGITransport
from app.services import memory as mem_service
from app.services.retriever import retrieve


# ══════════════════════════════════════════════════════════════════
# 1. Chatbot start endpoint
# ══════════════════════════════════════════════════════════════════

async def test_start_returns_200(client):
    resp = await client.post("/api/chatbot/start", json={})
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "collect_name"
    assert data["input_type"] == "text"
    assert "session_id" in data


async def test_start_with_existing_session_id(client):
    resp = await client.post("/api/chatbot/start", json={"session_id": "test-fixed-id"})
    assert resp.status_code == 200
    assert resp.json()["session_id"] == "test-fixed-id"


# ══════════════════════════════════════════════════════════════════
# 2. Message endpoint — basic flow
# ══════════════════════════════════════════════════════════════════

async def test_send_name_advances_to_email(client):
    start = (await client.post("/api/chatbot/start", json={})).json()
    sid = start["session_id"]
    resp = await client.post("/api/chatbot/message",
                             json={"session_id": sid, "message": "John Doe"})
    assert resp.status_code == 200
    assert resp.json()["state"] == "collect_email"


async def test_send_email_advances_to_phone(client):
    start = (await client.post("/api/chatbot/start", json={})).json()
    sid = start["session_id"]
    await client.post("/api/chatbot/message", json={"session_id": sid, "message": "John"})
    resp = await client.post("/api/chatbot/message",
                             json={"session_id": sid, "message": "john@example.com"})
    assert resp.status_code == 200
    assert resp.json()["state"] == "collect_phone"


async def test_send_phone_advances_to_category(client):
    start = (await client.post("/api/chatbot/start", json={})).json()
    sid = start["session_id"]
    await client.post("/api/chatbot/message", json={"session_id": sid, "message": "John"})
    await client.post("/api/chatbot/message", json={"session_id": sid, "message": "john@example.com"})
    resp = await client.post("/api/chatbot/message",
                             json={"session_id": sid, "message": "9876543210"})
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "category_selection"
    assert "Courses & Training" in data["options"]


# ══════════════════════════════════════════════════════════════════
# 3. Input validation
# ══════════════════════════════════════════════════════════════════

async def test_empty_name_returns_error(client):
    start = (await client.post("/api/chatbot/start", json={})).json()
    sid = start["session_id"]
    resp = await client.post("/api/chatbot/message",
                             json={"session_id": sid, "message": ""})
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "collect_name"
    assert data["error"] is not None


async def test_invalid_email_returns_error(client):
    start = (await client.post("/api/chatbot/start", json={})).json()
    sid = start["session_id"]
    await client.post("/api/chatbot/message", json={"session_id": sid, "message": "John"})
    resp = await client.post("/api/chatbot/message",
                             json={"session_id": sid, "message": "not-valid"})
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "collect_email"
    assert data["error"] is not None


async def test_invalid_phone_returns_error(client):
    start = (await client.post("/api/chatbot/start", json={})).json()
    sid = start["session_id"]
    await client.post("/api/chatbot/message", json={"session_id": sid, "message": "John"})
    await client.post("/api/chatbot/message", json={"session_id": sid, "message": "john@example.com"})
    resp = await client.post("/api/chatbot/message",
                             json={"session_id": sid, "message": "abc"})
    assert resp.status_code == 200
    data = resp.json()
    assert data["state"] == "collect_phone"
    assert data["error"] is not None


async def test_missing_session_id_rejected(client):
    resp = await client.post("/api/chatbot/message", json={"message": "hello"})
    assert resp.status_code == 422


async def test_message_too_long_rejected(client):
    resp = await client.post("/api/chatbot/message",
                             json={"session_id": "sess-long", "message": "x" * 2001})
    assert resp.status_code == 422


# ══════════════════════════════════════════════════════════════════
# 4. Session isolation
# ══════════════════════════════════════════════════════════════════

async def test_two_sessions_are_independent(client):
    s1 = (await client.post("/api/chatbot/start", json={})).json()["session_id"]
    s2 = (await client.post("/api/chatbot/start", json={})).json()["session_id"]
    assert s1 != s2

    await client.post("/api/chatbot/message", json={"session_id": s1, "message": "Alice"})
    # s2 should still be at collect_name
    resp = await client.post("/api/chatbot/message",
                             json={"session_id": s2, "message": ""})
    assert resp.json()["state"] == "collect_name"


# ══════════════════════════════════════════════════════════════════
# 5. RAG retriever unit tests (unchanged — still valid)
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
    assert len(sources) <= 3


# ══════════════════════════════════════════════════════════════════
# 6. Memory unit tests (unchanged — still valid)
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
    assert len(mem_service.get_history("iso_b")) == 0


def test_memory_history_limit():
    mem_service.clear_session("limit_sess")
    for i in range(15):
        mem_service.add_turn("limit_sess", f"Q{i}", f"A{i}")
    history = mem_service.get_history("limit_sess")
    assert len(history) <= 20


def test_memory_clear_session():
    mem_service.add_turn("clear_sess", "msg", "reply")
    mem_service.clear_session("clear_sess")
    assert mem_service.get_history("clear_sess") == []


# ══════════════════════════════════════════════════════════════════
# 7. CORS — disallowed origin
# ══════════════════════════════════════════════════════════════════

async def test_cors_disallowed_origin(client):
    resp = await client.get(
        "/api/chatbot/enquiries",
        headers={"Origin": "http://evil.com"},
    )
    assert "access-control-allow-origin" not in resp.headers

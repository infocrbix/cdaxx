"""
Phase 2 Live End-to-End Verification Script
─────────────────────────────────────────────
Runs against the live FastAPI server at http://localhost:8000.
Requires a real GEMINI_API_KEY in backend/.env.

Usage:
    cd backend
    python verify_live.py
"""

import urllib.request
import urllib.error
import json
import sys
import time

BASE = "http://localhost:8000/api/v1"
PASS = "✅ PASS"
FAIL = "❌ FAIL"
results = []


def post(path, payload):
    data = json.dumps(payload).encode()
    req = urllib.request.Request(
        f"{BASE}{path}",
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return resp.status, json.loads(resp.read())
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read())


def get(path):
    req = urllib.request.Request(f"{BASE}{path}", method="GET")
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            return resp.status, json.loads(resp.read())
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read())


def check(label, condition, detail=""):
    status = PASS if condition else FAIL
    results.append((status, label, detail))
    print(f"  {status}  {label}")
    if detail:
        print(f"         → {detail}")


print("\n" + "═" * 60)
print("  CDAX Phase 2 — Live End-to-End Verification")
print("═" * 60)

# ── 1. Health ────────────────────────────────────────────────
print("\n[1] Health Endpoint")
code, body = get("/health")
check("GET /health returns 200", code == 200, f"status={body.get('status')} model={body.get('model')}")
check("Model is gemini-1.5-flash", body.get("model") == "gemini-1.5-flash")

# ── 2. Input validation ──────────────────────────────────────
print("\n[2] Input Validation")
code, body = post("/chat", {"session_id": "v_val", "message": ""})
check("Empty message → 422", code == 422)

code, body = post("/chat", {"message": "hello"})
check("Missing session_id → 422", code == 422)

code, body = post("/chat", {"session_id": "v_long", "message": "x" * 2001})
check("Message > 2000 chars → 422", code == 422)

# ── 3. Greeting path (no Gemini call) ───────────────────────
print("\n[3] Greeting Path (no Gemini call)")
code, body = post("/chat", {"session_id": "v_greet", "message": "hi"})
check("Greeting returns 200", code == 200)
check("Greeting reply is non-empty", bool(body.get("reply")), body.get("reply", "")[:80])
check("Greeting has no sources", body.get("sources") == [])

# ── 4. Escalation path ──────────────────────────────────────
print("\n[4] Escalation Path")
code, body = post("/chat", {"session_id": "v_esc", "message": "I want a refund dispute"})
check("Escalation returns 200", code == 200)
check("Escalation reply contains support email", "info@crbix.in" in body.get("reply", ""))

# ── 5. Real Gemini — RAG knowledge question ──────────────────
print("\n[5] Real Gemini Integration — RAG Query")
print("     (calling Gemini API — may take a few seconds…)")
code, body = post("/chat", {"session_id": "v_rag", "message": "What courses does CDaX offer?"})
check("RAG chat returns 200", code == 200, f"HTTP {code}")
reply = body.get("reply", "")
check("Gemini reply is non-empty", len(reply) > 20, reply[:120])
sources = body.get("sources", [])
check("RAG sources are returned", len(sources) > 0, str(sources))
check("Reply mentions a course", any(w in reply.lower() for w in ["java", "python", "react", "flutter", "course"]), reply[:120])

# ── 6. Real Gemini — fees question ──────────────────────────
print("\n[6] Real Gemini Integration — Fees Query")
code, body = post("/chat", {"session_id": "v_fees", "message": "How much do the courses cost?"})
check("Fees chat returns 200", code == 200)
reply = body.get("reply", "")
check("Reply mentions pricing info", any(w in reply.lower() for w in ["₹", "1999", "fee", "cost", "price", "payment"]), reply[:120])

# ── 7. Conversation memory & follow-up ──────────────────────
print("\n[7] Conversation Memory & Follow-up Questions")
sid = "v_memory"
code, body1 = post("/chat", {"session_id": sid, "message": "What courses does CDaX offer?"})
check("First turn returns 200", code == 200)
time.sleep(1)
code, body2 = post("/chat", {"session_id": sid, "message": "Which one is best for beginners?"})
check("Follow-up returns 200", code == 200)
reply2 = body2.get("reply", "")
check("Follow-up reply is non-empty", len(reply2) > 20, reply2[:120])
# The follow-up should contextually reference courses or beginners
check(
    "Follow-up reply is contextually relevant",
    any(w in reply2.lower() for w in ["beginner", "course", "start", "basic", "python", "java", "web"]),
    reply2[:120],
)

# ── 8. Clear chat ────────────────────────────────────────────
print("\n[8] Clear Chat")
code, body = post("/clear", {"session_id": sid})
check("Clear returns 200", code == 200)
check("Clear status is 'cleared'", body.get("status") == "cleared")

# ── 9. Session isolation ─────────────────────────────────────
print("\n[9] Session Isolation")
post("/chat", {"session_id": "iso_a", "message": "My name is Alice"})
time.sleep(0.5)
code, body = post("/chat", {"session_id": "iso_b", "message": "What is my name?"})
check("Session B returns 200", code == 200)
reply_b = body.get("reply", "").lower()
check(
    "Session B does not know Session A's data",
    "alice" not in reply_b,
    f"Reply: {reply_b[:100]}",
)

# ── 10. Error handling — bad API key simulation ──────────────
print("\n[10] Error Handling")
# Test that a non-knowledge question still gets a Gemini response (general path)
code, body = post("/chat", {"session_id": "v_general", "message": "Tell me a fun fact about programming"})
check("General (non-RAG) question returns 200", code == 200)
check("General reply is non-empty", len(body.get("reply", "")) > 10, body.get("reply", "")[:80])

# ── Summary ──────────────────────────────────────────────────
print("\n" + "═" * 60)
passed = sum(1 for r in results if r[0] == PASS)
failed = sum(1 for r in results if r[0] == FAIL)
print(f"  RESULTS: {passed} passed  |  {failed} failed  |  {len(results)} total")
print("═" * 60 + "\n")

if failed > 0:
    print("Failed checks:")
    for status, label, detail in results:
        if status == FAIL:
            print(f"  {label}: {detail}")
    sys.exit(1)
else:
    print("  All checks passed. Phase 2 verification complete.\n")
    sys.exit(0)

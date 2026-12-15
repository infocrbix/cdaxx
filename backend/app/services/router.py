"""
Query Router
─────────────
Determines the processing path for each user message:
  1. GREETING  → short friendly response, no LLM call needed
  2. RAG       → knowledge retrieval + Gemini with context
  3. GENERAL   → Gemini without RAG context
  4. ESCALATE  → direct to human support (detected keywords)
"""

from app.services import retriever, gemini_service, memory
from app.models import ChatResponse, SourceReference

_GREETING_TRIGGERS = {"hi", "hello", "hey", "good morning", "good evening", "good afternoon", "howdy"}

_ESCALATION_TRIGGERS = {
    "refund dispute", "account banned", "legal", "lawsuit",
    "fraud", "scam", "stolen", "hacked",
}

_GREETING_REPLY = (
    "Hello! 👋 Welcome to CDaX. I'm your AI assistant. "
    "You can ask me about courses, fees, certificates, placement, or anything else about CDaX!"
)

_ESCALATION_REPLY = (
    "I understand this is an important concern. For issues like this, please contact "
    "our support team directly at info@crbix.in so a human agent can assist you properly."
)


def _is_greeting(message: str) -> bool:
    lower = message.lower().strip()
    return any(lower == g or lower.startswith(g + " ") or lower.startswith(g + ",") for g in _GREETING_TRIGGERS)


def _needs_escalation(message: str) -> bool:
    lower = message.lower()
    return any(trigger in lower for trigger in _ESCALATION_TRIGGERS)


async def route(session_id: str, message: str) -> ChatResponse:
    """
    Route the message through the appropriate processing path
    and return a ChatResponse.
    """

    # ── Path 1: Escalation ───────────────────────────────────────
    if _needs_escalation(message):
        memory.add_turn(session_id, message, _ESCALATION_REPLY)
        return ChatResponse(
            reply=_ESCALATION_REPLY,
            sources=[],
            session_id=session_id,
        )

    # ── Path 2: Greeting ─────────────────────────────────────────
    if _is_greeting(message):
        memory.add_turn(session_id, message, _GREETING_REPLY)
        return ChatResponse(
            reply=_GREETING_REPLY,
            sources=[],
            session_id=session_id,
        )

    # ── Path 3: RAG + Gemini ─────────────────────────────────────
    history = memory.get_history(session_id)
    rag_context, sources = retriever.retrieve(message)

    reply = await gemini_service.generate_reply(
        user_message=message,
        history=history,
        rag_context=rag_context,
    )

    memory.add_turn(session_id, message, reply)

    return ChatResponse(
        reply=reply,
        sources=sources,
        session_id=session_id,
    )

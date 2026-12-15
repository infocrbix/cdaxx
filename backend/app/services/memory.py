"""
Conversation Memory Service
────────────────────────────
In-memory, session-isolated conversation history.
Each session stores up to MAX_HISTORY_TURNS turn-pairs (user + assistant).
Sessions expire after SESSION_TIMEOUT_SECONDS of inactivity.
"""

import time
from app.models import ChatMessage
from app.config import get_settings

# { session_id: {"history": [ChatMessage, ...], "last_active": float} }
_sessions: dict[str, dict] = {}


def _now() -> float:
    return time.monotonic()


def _evict_expired() -> None:
    """Remove sessions that have been inactive beyond the timeout."""
    cutoff = _now() - get_settings().session_timeout_seconds
    expired = [sid for sid, data in _sessions.items() if data["last_active"] < cutoff]
    for sid in expired:
        del _sessions[sid]


def get_history(session_id: str) -> list[ChatMessage]:
    _evict_expired()
    session = _sessions.get(session_id)
    if not session:
        return []
    session["last_active"] = _now()
    return list(session["history"])


def add_turn(session_id: str, user_message: str, assistant_reply: str) -> None:
    _evict_expired()
    if session_id not in _sessions:
        _sessions[session_id] = {"history": [], "last_active": _now()}

    session = _sessions[session_id]
    session["history"].append(ChatMessage(role="user", content=user_message))
    session["history"].append(ChatMessage(role="assistant", content=assistant_reply))

    # Keep only the most recent MAX_HISTORY_TURNS turn-pairs (2 messages per turn)
    max_messages = get_settings().max_history_turns * 2
    if len(session["history"]) > max_messages:
        session["history"] = session["history"][-max_messages:]

    session["last_active"] = _now()


def clear_session(session_id: str) -> None:
    _sessions.pop(session_id, None)


def session_exists(session_id: str) -> bool:
    return session_id in _sessions

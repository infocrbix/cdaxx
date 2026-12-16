import pytest
from unittest.mock import patch, MagicMock
from httpx import AsyncClient, ASGITransport


MOCK_GEMINI_REPLY = "This is a mocked Gemini response for testing."


@pytest.fixture(autouse=True)
def mock_settings(monkeypatch):
    """Inject safe test settings so no real .env is needed during tests."""
    monkeypatch.setenv("GEMINI_API_KEY", "test-key-not-real")
    monkeypatch.setenv("GEMINI_MODEL", "gemini-1.5-flash")
    monkeypatch.setenv("FRONTEND_ORIGIN", "http://localhost:3000")
    monkeypatch.setenv("MAX_HISTORY_TURNS", "10")
    monkeypatch.setenv("SESSION_TIMEOUT_SECONDS", "3600")

    # Clear lru_cache so settings reload with test env vars
    from app.config import get_settings
    get_settings.cache_clear()


@pytest.fixture
def mock_gemini():
    """Patch Gemini generate_reply to return a fixed string."""
    with patch(
        "app.services.gemini_service.generate_reply",
        return_value=MOCK_GEMINI_REPLY,
    ) as mock:
        yield mock


@pytest.fixture
async def client(mock_settings):
    from app.main import app
    async with AsyncClient(
        transport=ASGITransport(app=app), base_url="http://test"
    ) as ac:
        yield ac

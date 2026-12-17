from pydantic_settings import BaseSettings
from pydantic import ConfigDict
from functools import lru_cache


class Settings(BaseSettings):
    model_config = ConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    # CORS — accepts either FRONTEND_ORIGINS (comma-separated) or the legacy FRONTEND_ORIGIN
    frontend_origins: str = "http://localhost:3000,http://localhost:3001"
    frontend_origin: str = ""  # legacy single-value alias used in .env
    gemini_api_key: str = ""
    gemini_model: str = "gemini-1.5-flash"
    gemini_fallback_model: str = "gemini-1.0-pro"
    max_history_turns: int = 10
    session_timeout_seconds: int = 3600

    @property
    def allowed_origins(self) -> list[str]:
        # Merge both env vars so either naming convention works
        combined = self.frontend_origins + ("," + self.frontend_origin if self.frontend_origin else "")
        return [o.strip() for o in combined.split(",") if o.strip()]


@lru_cache()
def get_settings() -> Settings:
    return Settings()

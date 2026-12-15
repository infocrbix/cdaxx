from pydantic_settings import BaseSettings
from pydantic import ConfigDict
from functools import lru_cache


class Settings(BaseSettings):
    model_config = ConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    frontend_origins: str = "http://localhost:3000,http://localhost:3001"
    max_history_turns: int = 10
    session_timeout_seconds: int = 3600

    @property
    def allowed_origins(self) -> list[str]:
        return [o.strip() for o in self.frontend_origins.split(",") if o.strip()]


@lru_cache()
def get_settings() -> Settings:
    return Settings()

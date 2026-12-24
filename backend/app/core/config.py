from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    app_name: str = "Unix.kz Digital Agency API"
    database_url: str = "sqlite:///./data/unix_agency.db"
    cors_origins: str = "http://localhost:3000,http://127.0.0.1:3000"

    # Hybrid AI configuration
    llm_provider: str = "auto"  # auto | openai | gemini | fallback
    llm_api_key: str = ""
    llm_base_url: str = "https://api.openai.com/v1"
    llm_model: str = "gpt-4o-mini"

    # Optional Telegram notifications
    telegram_bot_token: str = ""
    telegram_chat_id: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


settings = Settings()

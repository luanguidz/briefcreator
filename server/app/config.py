from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "BriefCreator AI"
    secret_key: str = "change-me"
    access_token_expire_minutes: int = 60 * 24
    database_url: str = "sqlite:///./briefcreator.db"
    openai_api_key: str | None = None

    class Config:
        env_prefix = "BRIEF_"
        env_file = ".env"
        env_file_encoding = "utf-8"


def get_settings() -> Settings:
    return Settings()

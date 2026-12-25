from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    app_name: str = "MediConnect API"
    database_url: str = "sqlite:///./mediconnect.db"
    jwt_secret: str = "development-only-change-me"
    access_token_minutes: int = 30
    cors_origins: list[str] = ["http://localhost:5173"]
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()

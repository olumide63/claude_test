from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    """Application settings loaded from environment variables"""

    # Database
    database_url: str = "postgresql://postgres:postgres@localhost:5432/sre_portfolio"

    # JWT
    jwt_secret: str = "your-secret-key-change-in-production"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 30

    # GitHub
    github_token: Optional[str] = None
    github_username: str = "your-username"

    # Email
    admin_email: str = "admin@example.com"
    smtp_password: Optional[str] = None
    smtp_server: str = "email-smtp.us-east-1.amazonaws.com"
    smtp_port: int = 587

    # CORS
    cors_origins: list = ["http://localhost:3000", "http://localhost:8000"]

    # Environment
    environment: str = "development"
    debug: bool = True

    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()

import os

# Reads allowed frontend origins from environment variable (comma-separated).
# Defaults to Vite's local dev server so React can call FastAPI locally.
_raw_origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
)

CORS_ORIGINS = [origin.strip() for origin in _raw_origins.split(",") if origin.strip()]
APP_NAME = "Tanvi Singla Portfolio API"
APP_VERSION = "0.3.0"

# Optional SMTP settings for real email delivery (configured via environment / .env).
# Never hardcode passwords or commit a real .env file.
SMTP_HOST = os.getenv("SMTP_HOST", "").strip()
SMTP_PORT = int(os.getenv("SMTP_PORT", "587"))
SMTP_USER = os.getenv("SMTP_USER", "").strip()
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "").strip()
CONTACT_TO_EMAIL = os.getenv("CONTACT_TO_EMAIL", "").strip()


def is_smtp_configured() -> bool:
    return bool(SMTP_HOST and SMTP_USER and SMTP_PASSWORD and CONTACT_TO_EMAIL)

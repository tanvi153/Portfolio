import os

# Reads allowed frontend origins from environment variable (comma-separated).
# Defaults to Vite's local dev server so React can call FastAPI locally.
_raw_origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
)

CORS_ORIGINS = [origin.strip() for origin in _raw_origins.split(",") if origin.strip()]
APP_NAME = "Tanvi Singla Portfolio API"
APP_VERSION = "0.2.0"

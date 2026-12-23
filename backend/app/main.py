from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.contact import router as contact_router
from app.core.config import APP_NAME, APP_VERSION, CORS_ORIGINS

app = FastAPI(
    title=APP_NAME,
    description="Backend API for Tanvi Singla's personal portfolio website.",
    version=APP_VERSION,
)

# Allows the React + Vite frontend to call this API from allowed origins only.
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type"],
)

app.include_router(contact_router)


@app.get("/health", tags=["System"])
def health_check():
    """Simple endpoint to verify the API server is running."""
    return {
        "status": "ok",
        "service": "portfolio-api",
    }

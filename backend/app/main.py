from fastapi import FastAPI

app = FastAPI(
    title="Tanvi Singla Portfolio API",
    description="Backend API for Tanvi Singla's personal portfolio website.",
    version="0.1.0",
)


@app.get("/health", tags=["System"])
def health_check():
    """Simple endpoint to verify the API server is running."""
    return {
        "status": "ok",
        "service": "portfolio-api",
    }

import logging
import smtplib

from fastapi import APIRouter, HTTPException

from app.schemas.contact import ContactRequest, ContactResponse
from app.services.contact_service import process_contact_message

logger = logging.getLogger("portfolio.contact")
router = APIRouter(prefix="/api/v1", tags=["Contact"])


@router.post("/contact", response_model=ContactResponse, status_code=201)
def submit_contact_message(payload: ContactRequest):
    """Validates and delivers (or records in dev mode) a portfolio contact submission."""
    try:
        return process_contact_message(payload)
    except (smtplib.SMTPException, OSError):
        logger.exception("Failed to send contact email via SMTP")
        raise HTTPException(
            status_code=502,
            detail="Email delivery failed right now. Please try again or use your email app.",
        )

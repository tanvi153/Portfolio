from fastapi import APIRouter

from app.schemas.contact import ContactRequest, ContactResponse
from app.services.contact_service import process_contact_message

router = APIRouter(prefix="/api/v1", tags=["Contact"])


@router.post("/contact", response_model=ContactResponse, status_code=201)
def submit_contact_message(payload: ContactRequest):
    """Validates and accepts a portfolio contact form submission."""
    return process_contact_message(payload)

from datetime import datetime, timezone
import logging

from app.schemas.contact import ContactRequest, ContactResponse

logger = logging.getLogger("portfolio.contact")


def process_contact_message(payload: ContactRequest) -> ContactResponse:
    """Handles a validated contact message.

    Currently logs the inquiry metadata cleanly without pretending to send
    an email until an SMTP/email provider is configured via environment vars.
    """
    timestamp = datetime.now(timezone.utc).isoformat()
    logger.info(
        "Contact message received | from=%s | subject=%s | length=%d | at=%s",
        payload.email,
        payload.subject,
        len(payload.message),
        timestamp,
    )
    return ContactResponse(
        status="received",
        message="Thank you! Your message has been validated and received by the API.",
        received_at=timestamp,
    )

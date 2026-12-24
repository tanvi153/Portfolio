from datetime import datetime, timezone
from email.message import EmailMessage
import logging
import smtplib

from app.core import config
from app.schemas.contact import ContactRequest, ContactResponse

logger = logging.getLogger("portfolio.contact")


def send_contact_email(payload: ContactRequest) -> None:
    """Sends the contact inquiry via SMTP with STARTTLS.

    Sets Reply-To to the visitor's email so replying in Gmail goes straight to them.
    """
    msg = EmailMessage()
    msg["From"] = config.SMTP_USER
    msg["To"] = config.CONTACT_TO_EMAIL
    msg["Reply-To"] = payload.email
    msg["Subject"] = f"[Portfolio] {payload.subject}"
    msg.set_content(
        f"New message from your portfolio contact form:\n\n"
        f"Name:    {payload.name}\n"
        f"Email:   {payload.email}\n"
        f"Subject: {payload.subject}\n\n"
        f"Message:\n{payload.message}\n"
    )

    with smtplib.SMTP(config.SMTP_HOST, config.SMTP_PORT, timeout=10) as server:
        server.starttls()
        server.login(config.SMTP_USER, config.SMTP_PASSWORD)
        server.send_message(msg)


def process_contact_message(payload: ContactRequest) -> ContactResponse:
    """Handles a validated contact message.

    Sends via SMTP when configured; otherwise logs metadata honestly so local
    development works without credentials.
    """
    timestamp = datetime.now(timezone.utc).isoformat()

    if config.is_smtp_configured():
        send_contact_email(payload)
        logger.info(
            "Contact email sent | from=%s | subject=%s | at=%s",
            payload.email,
            payload.subject,
            timestamp,
        )
        return ContactResponse(
            status="sent",
            message="Thank you! Your message has been sent to Tanvi Singla.",
            received_at=timestamp,
        )

    logger.info(
        "Contact message received (SMTP not configured) | from=%s | subject=%s | length=%d | at=%s",
        payload.email,
        payload.subject,
        len(payload.message),
        timestamp,
    )
    return ContactResponse(
        status="received",
        message="Thank you! Your message was received by the API (email delivery is not configured yet).",
        received_at=timestamp,
    )

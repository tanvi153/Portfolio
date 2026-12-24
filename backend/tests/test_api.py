import smtplib
from unittest.mock import MagicMock, patch

from fastapi.testclient import TestClient

from app.core import config
from app.main import app

client = TestClient(app)


def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok", "service": "portfolio-api"}


def test_contact_valid_submission():
    response = client.post(
        "/api/v1/contact",
        json={
            "name": "  Asha  ",
            "email": "asha@example.com",
            "subject": "Internship Inquiry",
            "message": "Hi Tanvi, I saw your portfolio and would love to connect.",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert data["status"] == "received"
    assert "received_at" in data


def test_contact_invalid_email_rejected():
    response = client.post(
        "/api/v1/contact",
        json={
            "name": "Asha",
            "email": "not-an-email",
            "subject": "Hello",
            "message": "Testing invalid email validation on the backend API.",
        },
    )
    assert response.status_code == 422


def test_contact_short_message_rejected():
    response = client.post(
        "/api/v1/contact",
        json={
            "name": "Asha",
            "email": "asha@example.com",
            "subject": "Hello",
            "message": "Too short",
        },
    )
    assert response.status_code == 422


def test_cors_header_allows_vite_dev_origin():
    response = client.options(
        "/api/v1/contact",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "Content-Type",
        },
    )
    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "http://localhost:5173"


def test_contact_sends_smtp_when_configured():
    mock_server = MagicMock()
    mock_smtp_cls = MagicMock()
    mock_smtp_cls.return_value.__enter__.return_value = mock_server

    with (
        patch.object(config, "SMTP_HOST", "smtp.example.com"),
        patch.object(config, "SMTP_PORT", 587),
        patch.object(config, "SMTP_USER", "bot@example.com"),
        patch.object(config, "SMTP_PASSWORD", "app-password"),
        patch.object(config, "CONTACT_TO_EMAIL", "owner@example.com"),
        patch("app.services.contact_service.smtplib.SMTP", mock_smtp_cls),
    ):
        response = client.post(
            "/api/v1/contact",
            json={
                "name": "Riya",
                "email": "riya@company.com",
                "subject": "Role Inquiry",
                "message": "Would love to schedule a quick chat about an internship.",
            },
        )

    assert response.status_code == 201
    assert response.json()["status"] == "sent"
    mock_server.starttls.assert_called_once()
    mock_server.login.assert_called_once_with("bot@example.com", "app-password")
    sent_msg = mock_server.send_message.call_args.args[0]
    assert sent_msg["Reply-To"] == "riya@company.com"
    assert sent_msg["To"] == "owner@example.com"


def test_contact_returns_502_when_smtp_fails():
    mock_smtp_cls = MagicMock()
    mock_smtp_cls.return_value.__enter__.side_effect = smtplib.SMTPAuthenticationError(
        535, b"Auth failed"
    )

    with (
        patch.object(config, "SMTP_HOST", "smtp.example.com"),
        patch.object(config, "SMTP_PORT", 587),
        patch.object(config, "SMTP_USER", "bot@example.com"),
        patch.object(config, "SMTP_PASSWORD", "wrong-password"),
        patch.object(config, "CONTACT_TO_EMAIL", "owner@example.com"),
        patch("app.services.contact_service.smtplib.SMTP", mock_smtp_cls),
    ):
        response = client.post(
            "/api/v1/contact",
            json={
                "name": "Riya",
                "email": "riya@company.com",
                "subject": "Role Inquiry",
                "message": "Testing error handling when SMTP authentication fails.",
            },
        )

    assert response.status_code == 502
    assert "detail" in response.json()

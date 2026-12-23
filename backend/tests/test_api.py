from fastapi.testclient import TestClient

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

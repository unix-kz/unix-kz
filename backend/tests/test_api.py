import os
from pathlib import Path

# Configure isolated test database before importing app
TEST_DB = Path("/tmp/unix_kz_test.db")
if TEST_DB.exists():
    TEST_DB.unlink()

os.environ["DATABASE_URL"] = f"sqlite:///{TEST_DB}"
os.environ["LLM_PROVIDER"] = "fallback"

from fastapi.testclient import TestClient

from app.main import app


def test_health():
    with TestClient(app) as client:
        resp = client.get("/health")
        assert resp.status_code == 200
        assert resp.json()["status"] == "ok"


def test_services_seeded():
    with TestClient(app) as client:
        resp = client.get("/api/services")
        assert resp.status_code == 200
        data = resp.json()
        assert len(data) == 3
        assert data[0]["slug"] == "ai"

        detail = client.get("/api/services/websites")
        assert detail.status_code == 200
        assert detail.json()["slug"] == "websites"

        missing = client.get("/api/services/unknown")
        assert missing.status_code == 404


def test_projects_and_detail():
    with TestClient(app) as client:
        resp = client.get("/api/projects")
        assert resp.status_code == 200
        projects = resp.json()
        assert len(projects) == 3

        detail = client.get("/api/projects/ai-agents-document-processing")
        assert detail.status_code == 200
        assert "LLM" in " ".join(detail.json()["tech_stack"]) or "LLM Agents" in detail.json()["tech_stack"]

        missing = client.get("/api/projects/non-existent")
        assert missing.status_code == 404


def test_estimate_calculator():
    with TestClient(app) as client:
        resp = client.post(
            "/api/estimate",
            json={
                "project_type": "fullstack_ai",
                "complexity": "standard",
                "ai_modules": ["rag", "doc_ocr"],
                "integrations_count": 2,
                "urgency": "normal",
                "lang": "ru",
            },
        )
        assert resp.status_code == 200
        data = resp.json()
        assert data["min_budget_usd"] > 0
        assert data["max_budget_usd"] >= data["min_budget_usd"]
        assert "FastAPI" in data["recommended_stack"]


def test_create_lead():
    with TestClient(app) as client:
        resp = client.post(
            "/api/leads",
            json={
                "name": "Алибек",
                "email": "alibek@example.kz",
                "company": "FinTech KZ",
                "service_type": "AI и Автоматизация",
                "budget_estimate": "$5,000 - $8,000",
                "message": "Нужен AI-агент для разбора договоров.",
            },
        )
        assert resp.status_code == 201
        data = resp.json()
        assert data["id"] >= 1
        assert data["name"] == "Алибек"
        assert data["telegram_notified"] is False


def test_chat_fallback():
    with TestClient(app) as client:
        resp_ru = client.post(
            "/api/chat",
            json={"message": "Сколько стоит разработка веб-приложения?", "lang": "ru"},
        )
        assert resp_ru.status_code == 200
        assert resp_ru.json()["mode"] == "fallback"
        assert len(resp_ru.json()["suggested_actions"]) > 0

        resp_en = client.post(
            "/api/chat",
            json={"message": "Tell me about AI agents", "lang": "en"},
        )
        assert resp_en.status_code == 200
        assert resp_en.json()["mode"] == "fallback"

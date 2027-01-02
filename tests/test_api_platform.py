"""Platform API surface: status, gate, commerce catalog. Offline."""
from apps.api.main import commerce_catalog, gate_evaluate, platform_status


def test_platform_status_paper_only():
    status = platform_status()
    assert status["mode"] == "paper"
    assert status["live_money"] is False
    assert status["signing"] is False
    assert set(status["pillars"]) == {
        "website", "saas_api", "agents", "gates", "commerce",
    }
    assert status["pillars"]["agents"] == ["GHOST", "SNAKE", "ORION", "AUDITOR"]


def test_gate_evaluate_safe_and_danger():
    safe = gate_evaluate("SAFE_MINT_1", 0.1)
    assert safe["decision"] == "approve"
    danger = gate_evaluate("DANGER_MINT_1", 0.1)
    assert danger["decision"] == "veto"


def test_commerce_catalog_paper():
    catalog = commerce_catalog()
    assert catalog["mode"] == "paper"
    assert isinstance(catalog["services"], list)

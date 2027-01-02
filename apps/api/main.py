"""FastAPI skeleton.

Importable with or without FastAPI installed: without it, ``app`` is
``None`` and the plain ``health()`` / ``run_task()`` functions still
work (that is what the tests exercise). With it::

    pip install -e ".[api]"
    uvicorn apps.api.main:app --reload
"""
from __future__ import annotations

from typing import Any

from packages.core import Agent, Orchestrator
from packages.memory import EpisodicMemory
from packages.sdk import SuperIntelligenceLab
from packages.tools import build_default_registry

_memory = EpisodicMemory(":memory:")
_orchestrator = Orchestrator()
_orchestrator.register(
    Agent(name="agent-1", registry=build_default_registry(), memory=_memory)
)


def health() -> dict[str, Any]:
    return {"status": "ok", "agents": _orchestrator.list_agents()}


def run_task(task: str, agent: str = "agent-1") -> dict[str, Any]:
    result = _orchestrator.run(agent, task)
    return {
        "agent": result.agent,
        "task": result.task,
        "output": result.output,
        "success": result.success,
        "phases": result.phases(),
    }


_lab: SuperIntelligenceLab | None = None


def _get_lab() -> SuperIntelligenceLab:
    global _lab
    if _lab is None:
        import tempfile
        _lab = SuperIntelligenceLab(base_dir=tempfile.mkdtemp(prefix="sil-api-"))
    return _lab


def platform_status() -> dict[str, Any]:
    """Five-pillar platform status. Paper-only, honest by design."""
    return {
        "platform": "Superintelligence Labs",
        "tagline": "Agents propose. Gates dispose.",
        "mode": "paper",
        "pillars": {
            "website": "live",
            "saas_api": "gate + commerce endpoints, paper credits",
            "agents": ["GHOST", "SNAKE", "ORION", "AUDITOR"],
            "gates": "18 fail-closed evidence checks + kill switch",
            "commerce": "identity, catalog, escrow, evidence, reputation",
        },
        "live_money": False,
        "signing": False,
    }


def gate_evaluate(mint: str, size: float = 0.1) -> dict[str, Any]:
    """Run GHOST/SNAKE/ORION/AUDITOR on a mint. Paper only."""
    return _get_lab().trading_evaluate(mint, size)


def commerce_catalog() -> dict[str, Any]:
    return {"services": _get_lab().commerce_catalog(), "mode": "paper"}


try:  # pragma: no cover - exercised only when fastapi is installed
    from fastapi import FastAPI
    from pydantic import BaseModel

    class RunRequest(BaseModel):
        task: str
        agent: str = "agent-1"

    app = FastAPI(title="Superintelligence Labs API", version="0.1.0")

    @app.get("/health")
    def _health() -> dict[str, Any]:
        return health()

    @app.get("/platform/status")
    def _platform_status() -> dict[str, Any]:
        return platform_status()

    @app.post("/gate/evaluate")
    def _gate_evaluate(request: RunRequest) -> dict[str, Any]:
        return gate_evaluate(request.task)

    @app.get("/commerce/catalog")
    def _commerce_catalog() -> dict[str, Any]:
        return commerce_catalog()

    @app.post("/agents/run")
    def _run(request: RunRequest) -> dict[str, Any]:
        return run_task(request.task, agent=request.agent)

except ImportError:  # fastapi not installed: skeleton stays importable
    app = None

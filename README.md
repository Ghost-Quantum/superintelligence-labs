# Superintelligence Labs

Modular AI agent framework monorepo built around one idea:
**agents propose, deterministic gates dispose.** A ReAct core with
an LLM planner (strict JSON plan validation, automatic rule-based
fallback), SQLite-backed semantic memory, a pluggable tool
registry, a minimal SDK, and vertical risk gates that veto by
default when evidence is missing. Stdlib-only at runtime; FastAPI
and pytest are optional extras. Without `LLM_API_KEY` (see
`.env.example`) the agent plans rule-based and everything runs
offline. 177 tests pass fully offline.

## Layout

```text
packages/core/       orchestrator, agent (ReAct), planner, llm, safety
packages/memory/     episodic (SQLite + embeddings), profile, context
packages/tools/      registry (@tool decorator), sandboxed shell, echo
packages/sdk/        SuperIntelligenceLab client + result types
packages/commerce/   agent marketplace: identity, catalog, paper escrow
packages/verticals/  trading vertical (paper-only, fail-closed gate)
apps/api/            FastAPI skeleton
scripts/smoke_llm.py real LLM smoke test (skips cleanly without env)
docs/                ARCHITECTURE.md, ROADMAP.md
tests/               pytest suite (offline, MockProvider)
examples/demo.py     two sessions: cross-session profile + recall
examples/sdk_demo.py same, through the SDK
examples/trading_demo.py buy -> mark-to-market -> sell -> PnL, then veto
examples/commerce_demo.py two agents transact in paper credits
```

Live site: https://superintelligence-labs-sooty.vercel.app · Early Access Kit ($49, instant ZIP): https://buy.polar.sh/polar_cl_toVb3rOFhOOxA5KEvcpVAnn0jOQv889QEbjG73x1Ru7

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the diagram,
[docs/ROADMAP.md](docs/ROADMAP.md) for what is next,
[docs/FOUNDER_THESIS.md](docs/FOUNDER_THESIS.md) and
[docs/ONE_PAGER.md](docs/ONE_PAGER.md) for the pitch.

## Quick start

```bash
python3 -m venv .venv
.venv/bin/pip install -e ".[dev]"

# demo: two sessions, cross-session profile + memory recall
.venv/bin/python -m examples.demo
.venv/bin/python -m examples.sdk_demo

# tests (offline)
.venv/bin/python -m pytest

# real LLM smoke test (skips cleanly unless LLM_* env is set)
.venv/bin/python -m scripts.smoke_llm

# live read-only DexScreener smoke (skips cleanly offline)
.venv/bin/python -m scripts.smoke_dexscreener SOL

# secret scan (tree + history) and clean commercial export
bash scripts/secret-scan.sh
bash scripts/export-commercial.sh
```

## SDK

```python
from packages.sdk import SuperIntelligenceLab
lab = SuperIntelligenceLab(base_dir="~/.superintelligence-labs")
lab.remember("goal", "build an agent framework", section="goals")
print(lab.run("echo hello labs"))   # plan + tools + synthesized answer
print(lab.recall("hello"))          # semantic recall, across sessions
```

## Trading vertical (paper-only)

```python
from packages.sdk import SuperIntelligenceLab
lab = SuperIntelligenceLab(base_dir="~/.superintelligence-labs")
print(lab.trading_scan("SAFE"))                 # candidates + risk pre-score
print(lab.trading_evaluate("SAFE_MINT_1"))      # Ghost->Snake->Orion->Auditor
print(lab.trading_paper_trade("SAFE_MINT_1", 0.1))  # fill only on approve
print(lab.trading_mark_to_market())             # equity, unrealized PnL
print(lab.trading_paper_sell("SAFE_MINT_1"))    # paper exit, realized PnL
print(lab.trading_evaluate("DANGER_MINT_1"))    # fail-closed veto + reasons
```

The Auditor runs 18 structured evidence checks (honeypot, token
age, holder concentration, quote freshness, snapshots, slippage,
open positions, kill switch, ...). Missing evidence is a veto.
WARNING is vetoed unless `RiskPolicy(allow_warning=True)`; DANGER
is a hard veto always. Ghost can read DexScreener live
(`GhostScanner(adapter="http")`, read-only, mock fallback marked
`source="fallback"`); those candidates stay vetoed until security
evidence is proven by an enrichment source.

## API (optional)

```bash
.venv/bin/pip install -e ".[api]"
.venv/bin/uvicorn apps.api.main:app --reload
# GET  /health
# POST /agents/run  {"task": "echo hello labs"}
```

## Safety, scope, and risk disclaimer

- **Paper-only.** Trading code simulates fills in a local SQLite
  ledger. There is no live execution, no signing, no wallet, and
  no key handling anywhere in this repo.
- **Fail-closed.** Unknown mints, missing evidence, stale quotes,
  engaged kill switch, or corrupt data all veto. Approval is
  earned per decision and recorded with structured reasons.
- **Not financial advice.** Mock scores/edges are deterministic
  fixtures, not market signals. Nothing here promises profit.
  Anyone enabling live execution elsewhere does so at their own
  risk under their own controls.
- **License.** Proprietary/commercial — see [LICENSE](LICENSE).

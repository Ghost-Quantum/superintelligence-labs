# Superintelligence Labs — One Pager

**Problem.** Autonomous AI agents can plan and act, but they lack
deterministic brakes. Near money, one action on incomplete
evidence — honeypot, stale quote, concentrated holders, missing
authority checks — destroys capital and trust. Frameworks sell
capability; nobody sells refusal.

**Solution.** A fail-closed agent framework: ReAct core with LLM
planner and deterministic fallback, semantic memory, pluggable
tools, a minimal SDK — and vertical risk gates that veto by
default. The trading vertical (Ghost scan → Snake net-edge →
Orion paper execution → Auditor) runs 18 structured evidence
checks per decision, with a kill switch, evidence digests, and a
paper ledger that marks positions to market and proves realized
PnL. Missing evidence is a veto, never a benefit of the doubt.

**Proof.**

- **177 tests passing**, fully offline (MockProvider/fake
  transport, zero network), 0 failed
- Risk gate verified fail-closed: DANGER mint fails 12/18 checks,
  unknown mint vetoed, kill switch vetoes buys while exits stay open
- Mark-to-market demo: buy 0.1 SOL paper → unrealized +0.00408 SOL
  → sell → realized +0.00367 SOL, balance reconciles exactly
- Live DexScreener read-only smoke verified (23 candidates);
  candidates correctly vetoed until security fields are proven
- Secret-scanned working tree + history; clean commercial export

**Business model.** SDK/framework licensing for teams shipping
agents near money; hosted risk-gate API (per-seat + usage) as the
managed tier; paid vertical packs (trading first) and design-
partner pilots. Paper-only by default — live execution is a
customer-controlled, explicitly gated upgrade, never a default.

**Ask.** 3–5 design partners for paid pilots. We integrate the
gate into your agent workflow; you get auditable vetoes instead of
incidents. First retained revenue before infrastructure spend —
that discipline is part of the product.

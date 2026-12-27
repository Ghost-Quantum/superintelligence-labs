# Agentic Dollar Lab — review & what we adopted (Phase 4.1)

Reviewed 27 Dec 2026 from `agentic-dollar-lab-clean_4_2ljj.zip`
(uploaded by the founder; the repo was not on the VM during Phase 4,
so the vertical was first built fresh from spec, then upgraded from
this review). Read-only inspection; none of its code was copied and
none of it was executed.

## What the old repo actually is

- 328 files, 158 Python modules, 72 test files, **1,256 test
  functions** — the "1000+ tests" claim checks out.
- Much broader than trading: `bot/` (Telegram trader, Jupiter swap,
  wallet export), dashboard, sales/order workflows, office sims.
  The trading desk core is `agents/` (Ghost 3,559 lines, Snake
  1,243, Auditor 1,328, Orion 540) plus `core/risk/`,
  `core/execution/`, `core/ledger/`.
- No `.env`, no private-key files, no secret-pattern hits in
  py/md/json. One artifact to sanitize before any publication:
  `data/users.db-wal` (user data; contents not inspected).
- It contains live-trading surfaces (swap/wallet code). Those were
  **not** ported and will not be without a separate explicit scope:
  this monorepo stays paper-only, no signing, no keys.

## Where it was stronger than our Phase 4 vertical

1. **Kill switch** — env + file, unreadable state fails closed.
2. **Structured risk checks** — every gate recorded name/ok/detail,
   missing data is a failed check (honeypot must be exactly False,
   quote freshness, token age, top-10 concentration, slippage cap,
   snapshot count, open-position cap, drawdown, loss cooldown).
3. **Snake recomputes** — gross spread from buy/sell prices, fees on
   both legs, price-impact estimate, sanity ceiling on raw spread,
   reported-vs-recomputed mismatch rejection, scan evidence digest
   verification before trusting candidates.
4. **Paper round-trip PnL** — two-leg simulation with half-slippage
   per leg; daily-loss gate reads realized PnL, not a constant.

## Adopted in Phase 4.1 (original implementation)

- Kill switch: `TRADING_KILL_SWITCH` env or `KILL_SWITCH` file in
  the SDK `base_dir`; buys veto, paper sells (risk-reducing) allowed.
- Auditor: 18 structured checks incl. honeypot/age/top10/quote-age/
  snapshots/slippage/open-positions; unknown evidence vetoes.
- Snake: both-leg fees, gross recomputed from buy/sell prices when
  present, raw-edge sanity ceiling, `verify_digest()` for scan
  evidence; evaluate output carries `evidence_digest` + `checks`.
- Paper ledger: sell leg with average-cost realized PnL, balance
  includes proceeds, `daily_loss_sol()` reads real paper losses;
  buy amount is net of the buy-leg fee.
- SDK: `trading_paper_sell()` added; old signatures unchanged.
- Result: 121 passed + 1 skipped, fully offline.

## Deliberately not adopted (yet)

- Live execution, Jupiter/GMGN clients, wallet/signing code, Telegram
  bot, dashboards, sales workflows — out of scope for this monorepo.
- Drawdown + loss-cooldown gates: need mark-to-market equity and a
  realized-PnL history longer than one session to mean anything;
  revisit when paper sells accumulate real history.
- Decimal money math: old desk uses `Decimal` throughout. Our floats
  are fine at paper scale; switch before any real-money surface.

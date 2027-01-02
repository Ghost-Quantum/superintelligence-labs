# Nebius AI Builder Hackathon — Preparation Plan (local only)

Status: preparation. Nothing submitted or published for the
hackathon yet. Facts verified by Orion on Devpost + Official
Rules, 29 Dec 2026.

- Deadline: 11 Mar 2027, 12:00 Pacific. Winners ~27 Apr 2027.
  Indonesia eligible.
- Project must use Nebius AI Cloud and/or Token Factory. Hosted
  inference must call the Token Factory API **directly** — no
  third-party router.
- Pre-existing projects allowed if significantly updated during
  18 Dec 2026 – 11 Mar 2027. This lab was born 27 Dec 2026 and
  the Nebius adapter is a significant in-period update; document
  the update in the submission.
- Submission repo must be public with an OSI license (MIT/Apache)
  in the root. The main lab repo stays proprietary — see the
  open-source edition plan below. Do not relicense the main repo.
- Submission needs: public repo + README setup, demo video
  (YouTube, ≤3 min, audio explaining Nebius usage), description,
  feedback questions.
- Builder Program credits ($25 Token Factory + $25 AI Cloud +
  $25 Tavily) being registered from main chat. No API key yet —
  env only, never hardcode.

## Token Factory integration (done, offline-tested)

Official docs (docs.tokenfactory.nebius.com): OpenAI-compatible,
base `https://api.tokenfactory.nebius.com/v1/`, auth
`Authorization: Bearer $NEBIUS_API_KEY`, `POST /v1/chat/completions`,
model IDs carry publisher prefix (e.g. `moonshotai/Kimi-K2.5`,
`meta-llama/Meta-Llama-3.1-70B-Instruct`).

- `packages/core/nebius.py` — `NebiusTokenFactoryProvider`
  (direct endpoint, env key/model) + `nebius_provider_from_env()`
- `scripts/smoke_nebius.py` — SKIP exit 0 without key; with key,
  plan + synthesis via direct calls, sources reported
- `tests/test_nebius.py` — 6 offline tests (endpoint, auth header,
  model override, no-key fallback, key never in errors, dotenv)

## Open-source edition plan (separate repo, founder decision)

Proposed `superintelligence-labs-oss` (MIT), created only after
founder approves the split:

- **In**: agent core, memory, tools, SDK, Nebius provider, trading
  risk gate + paper ledger (mock data), commerce paper layer,
  tests, demos, architecture docs
- **Stays proprietary**: Early Access Kit packaging, launch/promo
  docs, competitive teardown, pitch docs, website commercial copy,
  any customer/design-partner material
- README in the OSS edition: setup, Nebius env, how Token Factory
  is used (direct calls), demo commands, honest paper-only scope

## Submission checklist

- [ ] Builder Program credits + `NEBIUS_API_KEY` received (founder)
- [ ] Live smoke PASS on Token Factory (plan_source=llm)
- [ ] Founder decision: OSS edition split + MIT license
- [ ] OSS repo public, README setup verified from clean clone
- [ ] Demo video ≤3 min, YouTube, audio explains Nebius usage
- [ ] Devpost description + feedback questions drafted
- [ ] Final rules re-read right before submit (submission gate)
- [ ] Founder GAS naming the exact submission artifact

## Risks / honest notes

- Default model ID comes from docs examples; verify against the
  live catalog for the account region once the key lands.
- Credits are small ($25): smoke + demo runs only, no load tests.
- Do not claim live trading/earnings; the gate story is the pitch.

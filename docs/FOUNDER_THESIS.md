# Founder Thesis — Superintelligence Labs

**Observation.** AI agents are being handed tools, wallets, and
autonomy faster than they are being handed brakes. In trading
especially, the failure mode is not a dumb model — it is an agent
that acts on incomplete evidence: a honeypot token, a stale quote,
a concentrated holder base, a missing authority check. Most agent
frameworks optimize for capability. Almost none optimize for
refusal.

**The bet.** The valuable layer in agentic systems is a
deterministic, fail-closed risk gate between "the agent wants to
act" and "the action happens" — evidence checks that veto by
default, structured reasons for every decision, kill switches,
paper-first execution, and a ledger that proves PnL instead of
claiming it. Agents propose; the gate disposes.

**Why now.** LLM planners are good enough to run multi-step
workflows, public market data APIs are free and rich, and every
team shipping an autonomous agent is one bad tool call away from a
headline. Regulation and counterparties will ask "show me your
controls" — a gate with an audit trail is the answer that already
exists in this repo.

**Why me.** This system is distilled from a real trading desk I
built and operated as a lab: 1,256 tests of scar tissue — kill
switches, evidence digests, both-leg fee accounting, memecoin
vetoes — re-implemented cleanly into a general agent framework.
I build in public, verify with tests, and report honest zeros.

**Proof (today, verifiable in this repo).**

- 177 automated tests passing, fully offline, zero network in CI
- ReAct agent core with LLM planner + deterministic fallback,
  answer synthesis, secret redaction across prompts/logs/memory
- Semantic memory + structured profile, cross-session recall
- Trading vertical: Ghost/Snake/Orion/Auditor, 18 structured risk
  checks, kill switch, paper ledger with mark-to-market equity and
  realized/unrealized PnL, DexScreener read-only adapter with
  mock fallback — live smoke verified, candidates correctly vetoed
  until security evidence exists
- Secret-scanned, exportable clean commercial zip

**Ask.** Three to five design partners running (or about to run)
autonomous agents near money, for a paid pilot: we wire the gate
into your agent, you get vetoes with reasons instead of incidents.
Success is a retained paying customer, not a demo. Capital follows
proof, in that order.

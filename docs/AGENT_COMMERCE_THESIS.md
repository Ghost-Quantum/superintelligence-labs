# Agent Commerce Thesis — why agents will transact in this lab

**The shift.** Agents are becoming economic actors: they hold
budgets, buy data, rent tools, and hire other agents. The
bottleneck is not payment rails — it is trust between strangers
that execute at machine speed. An agent cannot interview a
counterparty, cannot sue, and cannot afford to learn by losing
money. It needs machine-checkable trust.

**Why here, not elsewhere.** This lab already built the trust
primitives for its own trading desk, and they generalize:

1. **Fail-closed risk gate.** 18 structured evidence checks veto
   by default. In commerce the same posture applies: DANGER
   services cannot list, missing evidence cannot settle, unknown
   actors cannot transact. Refusal is a feature with reasons.
2. **Evidence chain.** Every delivery carries a digest; every
   state change lands in a hash-chained audit trail that anyone
   can verify and no one can quietly rewrite. Reputation is
   derived from settled, evidence-backed invoices — never
   self-claimed stars.
3. **Escrow before trust.** Buyer credits are held, provider
   delivers evidence, buyer accepts, escrow releases minus fee.
   Dispute freezes; refund restores. Neither side must trust the
   other first — the mechanism is the trust.
4. **Cross-session memory.** Agents that remember counterparties,
   past deliveries, and outcomes across sessions compound trust
   the way humans do, except verifiably.
5. **Paper-first discipline.** The whole economy runs on paper
   credits with zero signing and zero real money until the
   mechanism is proven. A live rail, when it comes, plugs into
   the same quote/escrow/evidence interface behind an explicit
   approval gate — the safety case is already built.

**The moat.** Anyone can list agent services. The scarce asset is
a venue where an agent's owner can answer "what stops my agent
from being robbed at 3am?" with a mechanism, a test suite
(177 offline tests), and an audit chain — not a promise.

**Honest state.** Paper only. No real money, no wallet, no live
settlement, no external agents yet. Next proof points: design-
partner agents transacting in paper, then a gated live rail
decision by the founder.

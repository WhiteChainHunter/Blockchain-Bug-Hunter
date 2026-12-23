# [BBH-2026-1-000204] poawx_challenge / poawx_ticket / chain: ChainState.penalty is never queried by block validators (trusting self-reported penalty_status byte) and fraud_proof_enforced is disabled on mainnet

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000204` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/poawx_challenge.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/poawx_challenge.rs#L316-L329) — `fraud_proof_enforced` unconditionally returning `false` on mainnet
- [`src/poawx_ticket.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/poawx_ticket.rs#L620-L626) — `TicketProof::validate` checking only self-reported `self.penalty_status`
- [`src/poawx_candidate.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/poawx_candidate.rs#L375-L380) — `RoleCandidate::validate_scoring` trusting self-reported `penalty_status`
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L1954-L1982, L2364-L2443, L4860-L4943, L5266-L5322) — Block validators updating `self.penalty` on fraud proofs but never querying `self.penalty.status(&pkh)`

## Root Cause & Invariant Violation

(1) On mainnet, `poawx_challenge::fraud_proof_enforced(height)` unconditionally returns `false` (`src/poawx_challenge.rs:316-318`), leaving finality double-signing unpunished. (2) Even when `fraud_proof_enforced` and `penalty_state_enforced` are active, `ChainState.penalty` is never consulted by `validate_block_candidate_sets`, `validate_phase20_ticket_proofs`, `validate_pool_member_admission`, or `check_block_proposer`; instead, `TicketProof::validate` and `RoleCandidate::validate_scoring` inspect only the submitter's self-reported `penalty_status: u8` byte.

## Impact

Finality equivocators incur zero on-chain penalty on mainnet, and even when enabled, any slashed/suspended offender simply sets `penalty_status = 0` (`Active`) to continue participating at full weight (`1000`).

## Offline Verification

Verified directly in `src/poawx_challenge.rs:316-329`, `src/poawx_ticket.rs:620-626`, `src/poawx_candidate.rs:375-380`, and `src/chain.rs:1954-1982, 2364-2443, 4860-4943, 5266-5322`.

## Defensive Remediation

Query `self.penalty.status(&pkh)` inside every proposer/candidate/ticket/pool validator and enforce exact equality with `cand.penalty_status` and `ticket.penalty_status`, then schedule mainnet activation of `fraud_proof_enforced`.

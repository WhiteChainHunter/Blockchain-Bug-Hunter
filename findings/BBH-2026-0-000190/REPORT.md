# [BBH-2026-0-000190] poawx_candidate / chain: unbound ticket_digest in role/pool VRF proofs + self-selected support committee + pre-finality registration ordering allow single-block finality forgery

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92) (superseding prior private advisory `GHSA-jf96-hr8h-5968`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000190` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L2, L3` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92)) |

## Affected Code

- [`src/poawx_candidate.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/poawx_candidate.rs#L856-L870) — `AssignmentProofV2::validate` hashing `self.ticket_digest` into ECVRF input `alpha`
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L4860-L4943, L2266-L2362, L5266-L5322) — `validate_pool_member_admission`, `validate_block_true_vrf`, and `validate_phase20_ticket_proofs` failing to bind `proof.ticket_digest` to `ticket.digest()` or `cand.ticket_digest`
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L1433-L1538, L2146-L2201) — `block_finality_has_genuine_quorum` trusting producer-chosen `block_support_candidate_count(block)` while `mandatory_inclusion_enforce_active` is OFF on mainnet
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L1235-L1259) — `connect_block` running `apply_block_proposer_registry` before `block_finality_has_genuine_quorum` and checking `is_registered` instead of `is_eligible`

## Root Cause & Invariant Violation

Four defects compound on live mainnet (`pool_sortition_enforced >= 61_414`, `pool_admission_enforced >= 62_236`): (1) `AssignmentProofV2::validate` (`src/poawx_candidate.rs:856-865`) hashes `self.ticket_digest` into the ECVRF message `alpha`, yet neither `validate_pool_member_admission` (`src/chain.rs:4898-4939`) nor `validate_block_true_vrf`/`validate_phase20_ticket_proofs` (`2333, 5302-5319`) binds `proof.ticket_digest == ticket.digest()` (nor `proof.ticket_digest == cand.ticket_digest`), allowing free offline grinding of arbitrary `vrf_output` priorities in milliseconds to clear `pool_sortition_admitted` with 100% probability. (2) `block_finality_has_genuine_quorum` (`src/chain.rs:1449-1456`) computes `committee_size = Self::block_support_candidate_count(block).max(1)` from the producer's self-selected `candidate_set` (with `mandatory_inclusion_enforce_active` OFF on mainnet). (3) `connect_block` (`1235-1258`) calls `apply_block_proposer_registry` BEFORE `block_finality_has_genuine_quorum`, and line 1460 checks `is_registered(&v.member_pubkey)` instead of `is_eligible(..., committee_height)`, ignoring `FREEZE_DEPTH = 16`.

## Impact

An attacker with zero pre-registered keys constructs a 2-block fork (`H, H+1`) where block `H+1` injects 16 fresh keys via receipts, lists only those 16 keys as SUPPORT candidates (grinding unbound `ticket_digest` to pass `validate_pool_sortition`), and signs 11 `Commit` votes over `H`. `connect_block` registers all 16 keys and immediately advances `self.finalized_height = H`, permanently locking victim nodes onto the attacker fork.

## Offline Verification

Verified directly in `src/poawx_candidate.rs:856-870` and `src/chain.rs:1235-1259, 1449-1538, 4860-4943`.

## Defensive Remediation

Bind `proof.ticket_digest == ticket.digest()` and `proof.ticket_digest == cand.ticket_digest` (or pin `[0u8; 32]`) in all role/pool VRF validators. In `block_finality_has_genuine_quorum`, enforce `is_eligible(&v.member_pubkey, committee_height)` against the pre-block frozen registry snapshot and derive the finality committee deterministically from on-chain eligible keys rather than producer-selected `candidate_set`.

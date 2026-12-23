# [BBH-2026-0-000189] chain: non-exclusive proposer assignment (N1) lets unverified/ineligible receipts win block_proposer_rank VRF fork choice and inject up to 254 free Sybil keys per block into proposer_registry

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92) (superseding prior private advisory `GHSA-jf96-hr8h-5968`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000189` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L3, L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92)) |

## Affected Code

- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L1710-L1875) — `ChainState::check_block_proposer` skipping ineligible/failed-sortition/early-round receipts under `nonexclusive`
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L2820-L2838) — `ChainState::block_proposer_rank` selecting minimum `(round, priority)` across ALL receipts regardless of eligibility or sortition
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L2562-L2624) — `proposer_keys_from_block` & `apply_block_proposer_registry` inserting keys from every receipt directly into `proposer_registry`

## Root Cause & Invariant Violation

Under `proposer_nonexclusive_active` (live on mainnet since height `59_900`), `check_block_proposer` (`src/chain.rs:1710-1875`) executes `if nonexclusive { continue; }` when a receipt's `proposer_assignment` fails eligibility (`!is_eligible`, line 1821), sortition (`priority >= tau`, line 1849), or round timing (`time < min_t`, line 1864). Yet two critical consumers iterate over **all** receipts unconditionally: (1) `block_proposer_rank` (`src/chain.rs:2820-2838`) picks the lowest `(pa.round, proposer_priority(&pa.proof.vrf_output))` across every receipt without verifying eligibility, sortition, or round timing; (2) `proposer_keys_from_block` / `apply_block_proposer_registry` (`src/chain.rs:2562-2624`) inserts `pa.proof.assignment_public_key` from every receipt straight into `self.proposer_registry`, bypassing `ProposerRegistrationV1` 20-bit Sybil PoW, `PROPOSER_REG_CAP = 8`, and the drain queue.

## Impact

An attacker pairs one valid/delegated receipt (or AuxPoW/frozen-PoW block) with extra v2-delegated receipts under the same `worker_pkh` (satisfying `validate_single_payee_coinbase`): (1) grinding an unregistered key offline for `(round = 0, priority ~= 0)` unconditionally wins VRF fork-choice against every honest proposer, enabling arbitrary reorgs up to `DEFAULT_RANK_REWIND_WINDOW = 20` blocks; (2) packing up to 254 fresh keys per block injects them directly into `proposer_registry` at zero Sybil cost, capturing >99% of VRF proposer slots after `FREEZE_DEPTH = 16` blocks.

## Offline Verification

Verified directly in `src/chain.rs:1710-1875, 2562-2624, 2820-2838` and `src/activation.rs` (`MAINNET_PROPOSER_NONEXCLUSIVE_ACTIVATION_HEIGHT = Some(59_900)`).

## Defensive Remediation

Evaluate `block_proposer_rank` strictly over receipts that passed eligibility, sortition, and round-timing validation (returning `(u32::MAX, u64::MAX)` for fallback blocks). Once `proposer_registration_active(height)` is enabled, disable automatic key insertion in `apply_block_proposer_registry` so all new proposer keys enter solely via the rate-limited `ProposerRegistrationV1` queue, and cap blocks to 1 receipt under single-payee rules.

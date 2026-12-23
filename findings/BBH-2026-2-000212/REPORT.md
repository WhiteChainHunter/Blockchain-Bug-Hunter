# [BBH-2026-2-000212] poawx / block: env-overridable mainnet consensus parameters risk silent operator chain splits, and Block::deserialize_for_height hardcodes mainnet AuxPoW height while ignoring trailing bytes

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000212` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/poawx_dominance.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/poawx_dominance.rs#L192-L210) — `dominance_window_blocks` & `dominance_lookback_blocks` reading env vars without mainnet lock
- [`src/poawx_proposer.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/poawx_proposer.rs#L193-L242, L1135-L1155) — `pool_sortition_k`, `proposer_freeze_depth`, `proposer_round_interval_secs`, `proposer_stall_recovery_secs`, `proposer_expiry_window` env-overridable on mainnet
- [`src/poawx_finality.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/poawx_finality.rs#L512-L520) — `finality_threshold` env-overridable on mainnet
- [`src/block.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/block.rs#L364-L367, L403-L419) — `Block::deserialize_for_height` hardcoding `MAINNET_AUXPOW_ACTIVATION_HEIGHT` and ignoring trailing bytes

## Root Cause & Invariant Violation

(1) Eight consensus-critical PoAW-X parameter getters read `std::env::var(...)` without short-circuiting to hardcoded mainnet constants when `network_id_byte() == 0`. (2) `Block::deserialize_for_height` (`src/block.rs:403-406`) checks `MAINNET_AUXPOW_ACTIVATION_HEIGHT` instead of `resolved_auxpow_activation_height()`, ignores trailing bytes after the `IRX1` receipt section, and `serialize_receipt_section` casts `receipts.len() as u8` without checking `<= u8::MAX`.

## Impact

Mainnet operators with stale environment variables silently validate a divergent consensus ruleset and fork off mainnet; trailing bytes permit non-canonical block encodings; testnets with custom AuxPoW activation heights fail block deserialization.

## Offline Verification

Verified directly in `src/poawx_dominance.rs:192-210`, `src/poawx_proposer.rs:193-242, 1135-1155`, `src/poawx_finality.rs:512-520`, and `src/block.rs:364-419`.

## Defensive Remediation

Return fixed constants immediately when `network_id_byte() == 0` in all consensus parameter getters; use `resolved_auxpow_activation_height()` in `Block::deserialize_for_height`; reject trailing bytes after full block deserialization; and validate `receipts.len() <= u8::MAX` before serializing.

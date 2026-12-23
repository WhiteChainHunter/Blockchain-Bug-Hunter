# [BBH-2026-0-000304] traidag/ordered_index + pos: incremental OrderedIndexOverlay::UpdateLimit (8,192 nodes) checked before reachability pruning enables permanent mainnet consensus halt in PendingExitQueue

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000304` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L1, L4, L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/traidag/src/ordered_index/overlay.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/ordered_index/overlay.rs#L173-L182) (`L173-L182, L344-L376`) — `OrderedIndexOverlay::stage` enforces `self.nodes.len() >= 8_192` incrementally before `retain_reachable_nodes()` runs in `finish()`
- [`crates/traidag/src/ordered_index/mod.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/ordered_index/mod.rs#L31) (`L31, L35`) — `ORDERED_INDEX_MAX_TREE_DEPTH = 577`, `ORDERED_INDEX_MAX_UPDATE_NODES = 8_192`
- [`crates/traidag/src/pos/release.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/pos/release.rs#L90-L132) (`L90-L132`) — `release_retired_exit_positions` dequeues up to `MAX_STAKE_RELEASES_PER_CUT = 256` entries in a single overlay every cut
- [`crates/traidag/src/pos/batch/transition/exits.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/pos/batch/transition/exits.rs#L27-L48) (`L27-L48`) — `prepare_exit` (and `transition.rs:223-246` `prepare_evidence`) stages up to `max_positions_per_validator = 256` queue updates in one overlay
- [`crates/traidag/src/state/cut_batch/execute/staking.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/traidag/src/state/cut_batch/execute/staking.rs#L133-L137) (`L133-L137`) — Cut execution aborts deterministically on `OrderedIndexError::UpdateLimit`

## Root Cause & Invariant Violation

`PendingExitQueue` uses an unbalanced binary radix trie (`OrderedIndex`, depth up to 577) over `exit_request_height || position_id`. `OrderedIndexOverlay::stage()` checks `self.nodes.len() >= 8_192` on every individual insert/remove before `finish()` runs `retain_reachable_nodes()`. Because each operation rewrites the entire root-to-leaf path with fresh content-addressed branch hashes and keeps superseded intermediate nodes in `self.nodes` until `finish()`, a legal batch of 256 operations (`MAX_STAKE_RELEASES_PER_CUT = 256` or `max_positions_per_validator = 256`) over keys with an active shared spine depth `>= 33` exceeds `8,192` staged nodes (`>= 255 * 33 = 8,415`). Since `position_id = sha384("TRAI_POSITION_V1", chain_id, tx_id, 0)` depends solely on `TransactionBody` fields modifiable prior to signing, skewed prefix trees are constructible within protocol rules.

## Impact

Every validator deterministically fails cut execution with `OrderedIndexError::UpdateLimit` in either `release_retired_exit_positions` (unconditional per-cut execution) or `prepare_exit` / `prepare_evidence`, permanently halting mainnet consensus until an emergency hard fork raises or restructures the overlay budget.

## Defensive Remediation

1. Evict superseded in-overlay intermediate nodes immediately when rewriting ancestor paths in `OrderedIndexOverlay`, or perform batch insert/remove/prefix-dequeue in a single recursive radix-trie pass so each ancestor is hashed once per batch.
2. Increase `OrderedIndexOverlayLimits.max_nodes` for consensus overlays via scheduled protocol upgrade to cover worst-case valid batch depths.
3. Add a unit test executing 256 `dequeue_exit` and 256 `enqueue_exit` operations over skewed keys sharing deep bit prefixes.

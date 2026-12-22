# [BBH-2026-1-000072] noid_node: zero-PoW remote permanent mining halt via unvalidated FinalizedDivergence setting blocks_mining = true

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000072` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_node/src/main.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_node/src/main.rs#L4976-L5032) — `plan_header_inventory` returning `FinalizedDivergence` before any PoW validation
- [`noid_node/src/main.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_node/src/main.rs#L11859-L11868) — `reject_incompatible(from)` called without disconnecting `from`
- [`noid_node/src/networking/mining_readiness.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_node/src/networking/mining_readiness.rs#L134-L140) — `resolve_committed_view` never clearing incompatible `blocks_mining`
- [`noid_node/src/networking/mining_readiness.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_node/src/networking/mining_readiness.rs#L215-L225) — `snapshot()` vetoing mining if ANY peer has `blocks_mining == true`

## Root Cause & Invariant Violation

`plan_header_inventory` returns `HeaderInventoryPlan::FinalizedDivergence` prior to any PoW or chainwork validation whenever a peer's header batch contains no common ancestor inside the non-final window. `main.rs:11860` invokes `mining_peer_quorum.reject_incompatible(from)` — inserting a 45-second `blocks_mining = true` lease — **without disconnecting `from`**. `MiningReadiness::snapshot()` (`mining_readiness.rs:215-225`) sets `proof_build_ready = false` and `nonce_search_ready = false` if **any** peer holds `blocks_mining == true`, after which `mining_quorum_probe_due` re-probes `from` every 15 seconds, refreshing the 45-second veto indefinitely.

## Impact

A single unauthenticated inbound peer with zero hashpower and zero NOID can permanently halt mining on every publicly reachable mainnet miner node.

## Offline Verification

Verified directly at `noid_node/src/main.rs:4976-5032, 11859-11868` and `noid_node/src/networking/mining_readiness.rs:134-140, 215-225`.

## Defensive Remediation

Remove the global `.any(|lease| lease.blocks_mining)` single-peer veto for incompatible/divergent peers; disconnect and exclude incompatible peers from quorum probes rather than allowing an unvalidated inbound peer to override healthy outbound failure domains, and require PoW-validated stronger-chain evidence before pausing mining.

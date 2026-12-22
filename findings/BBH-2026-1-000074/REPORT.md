# [BBH-2026-1-000074] noid_node / noid_mempool: unbounded NewTx task spawning and zero-penalty CPU/heap/budget exhaustion via forged-proof spends of public UTXOs

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000074` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L5, L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_node/src/main.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_node/src/main.rs#L10854-L10939) — unbounded `tokio::spawn` on `NetworkEvent::NewTx`, `MessageAcceptance::Ignore` on `InvalidProof`, holding `inbound_memory_permit` across verification
- [`noid_mempool/src/pool.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_mempool/src/pool.rs#L419-L484) — missing in-flight verifying-slot deduplication and missing `pool.len() >= capacity` pre-check
- [`noid_mempool/src/native.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_mempool/src/native.rs#L134-L150) — missing `pool.len() >= capacity` pre-check before ZK verification

## Root Cause & Invariant Violation

Every `NetworkEvent::NewTx` spawns an unbounded `tokio::spawn` task (`main.rs:10909`) while holding `inbound_memory_permit` until `submit_decoded` finishes. Because UTXO slots, amounts, creation IDs, and owners are public chain state, forged-proof spends targeting any live UTXO with varying output slots pass cheap pre-filters (no `verifying_input_slots` tracking, no pre-verify capacity check in `submit_inner`/`submit_native`) and enter ~84 ms GKR+FRI verification on the node's shared proof Rayon pool. On `SubmitError::InvalidProof`, line 10926 returns `MessageAcceptance::Ignore` with zero GossipSub penalty or disconnect.

## Impact

1 IP (32 peers × 5 tx/s = 160 tx/s vs ~47 proofs/s max throughput) accumulates ~113 pending tasks/s (~34 MiB/s heap growth -> OOM), pins 64 MiB of global inbound permits, and starves block verification and mining.

## Offline Verification

Verified directly at `noid_node/src/main.rs:10854-10939` and `noid_mempool/src/{pool.rs:419-484, native.rs:134-150}`.

## Defensive Remediation

Replace unbounded `tokio::spawn` with a strictly bounded admission queue using backpressure/drop-on-full, track in-flight `verifying_input_slots` / `verifying_txids`, enforce `pool.len() >= capacity` prior to ZK verification in `submit_inner` and `submit_native`, and return `MessageAcceptance::Reject` plus peer strike throttling on deterministic `InvalidProof`.

# [BBH-2026-2-000056] z0-node: public RPC gettxstatus full-chain lock-held scan, unbounded CACHE, and 256 KiB connection thread stack risk

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000056` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-node/src/public_rpc.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/public_rpc.rs#L79) — `gettxstatus` exposed on `PUBLIC_METHODS` at cost 1 token
- [`crates/z0-node/src/public_rpc.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/public_rpc.rs#L534-L540) — `stack_size(256 * 1024)` and non-RAII connection cleanup
- [`crates/z0-node/src/rpc.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/rpc.rs#L1288) — `explorer::method` under `node.lock().unwrap()`
- [`crates/z0-node/src/explorer.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-node/src/explorer.rs#L169-L213) — `with_index` full-chain disk scan and static unbounded `CACHE`

## Root Cause & Invariant Violation

1. `gettxstatus` is exposed on unauthenticated `--public-rpc` at minimum rate cost (`1.0` token) and executes `explorer::with_index` while holding the global `Mutex<Node>`, scanning every block on disk and growing a global static `CACHE` indefinitely.
2. `public_rpc.rs:534` spawns each HTTP worker thread with `stack_size(256 * 1024)` while allocating a 16 KiB stack buffer (`line 674`), parsing untrusted JSON (`line 787`), and running `submitpayment` STARK verification directly on that thread, and omits a RAII `Drop` guard for `s.connections`/`s.limiter.disconnect`.

## Impact

Enables unauthenticated public-RPC latency/memory degradation, leaked connection slots on panic, and stack-overflow process abort risk on nodes running `--public-rpc`.

## Offline Verification

Verified directly at `public_rpc.rs:79, 534-540, 674, 787`, `rpc.rs:1288`, and `explorer.rs:169-213`.

## Defensive Remediation

Maintain a bounded incremental index outside `Mutex<Node>`, offload `submitpayment` STARK verification to a worker pool with adequate stack size (e.g. >= 4-8 MiB), and wrap `s.connections`/`s.limiter.disconnect` in a RAII `Drop` guard.

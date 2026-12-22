# [BBH-2026-1-000048] z0-explorer: GET /blocks?from=0 triggers 0u64 - 1u64 underflow panic on main HTTP thread

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000048` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-explorer/src/model.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-explorer/src/model.rs#L424-L427) — `hi - lo.max(1)` underflow
- [`crates/z0-explorer/src/lib.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-explorer/src/lib.rs#L474) — single-threaded synchronous `server.incoming_requests()` loop

## Root Cause & Invariant Violation

When `from=0` is supplied, `hi = 0` and `lo.max(1) = 1`, causing `hi - lo.max(1)` at `model.rs:427` to evaluate `0u64 - 1u64`. Because `[profile.release] overflow-checks = true` is enabled and `serve()` runs synchronously on the main thread (`lib.rs:474`), the panic immediately terminates the `z0-explorer` process.

## Impact

Any unauthenticated HTTP client can crash any public `z0-explorer` instance with a single GET request.

## Offline Verification

Verified offline via isolated Rust unit test (`cargo test -p z0-explorer`) calling `Explorer::get("/blocks", "from=0")` against a mock node returning genesis block height `0`: confirmed deterministic panic at `crates/z0-explorer/src/model.rs:427:82` (`attempt to subtract with overflow`).

## Defensive Remediation

Use `hi.saturating_sub(lo.max(1))` (and handle `from == 0` explicitly without requesting height `< 1`), and isolate request handlers from panicking the main accept loop.

# [BBH-2026-3-000151] ltr-node / ltr-mempool: Node::submit_tx executes ML-DSA-65 / SLH-DSA witness verification while holding the global Node::state mutex

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000151` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`crates/ltr-node/src/lib.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-node/src/lib.rs#L842-L852) — `Node::submit_tx` holding `self.state()` across `mempool.accept`
- [`crates/ltr-mempool/src/lib.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-mempool/src/lib.rs#L369-L376) — `Mempool::accept` running `verify_and_store` under lock

## Root Cause & Invariant Violation

`Node::submit_tx` holds `Mutex<State>` across ML-DSA/SLH-DSA witness verification (which is not cached on invalid signatures), unlike `preverify_headers` which verifies PoW outside the lock.

## Impact

Creates avoidable mutex contention on block template generation and RPC under Sybil invalid-tx bursts.

## Offline Verification

Verified in `crates/ltr-node/src/lib.rs:842-852` and `crates/ltr-mempool/src/lib.rs:369-376`.

## Defensive Remediation

Clone spent `TxOut`s under brief lock, run `sig_cache.verify_and_store` outside `Node::state`, then re-lock to re-check inputs and insert.

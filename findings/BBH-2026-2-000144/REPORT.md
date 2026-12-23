# [BBH-2026-2-000144] ltr-wallet / ltr-wallet-web: untrusted wallet service (addr_sync) can permanently brick browser vault via release-mode u32 height overflow panics and infinite pagination

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000144` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`crates/ltr-wallet/src/wallet/addrsync.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-wallet/src/wallet/addrsync.rs#L235-L250, L423-L428) — `addr_sync_apply_history` / `finish_addr_sync_round` persisting unvalidated `u32::MAX` & unbounded `reply.next`
- [`crates/ltr-wallet/src/wallet.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-wallet/src/wallet.rs#L1739, L2783, L2821, L3081, L3319, L3400) — Unchecked `u32` height additions (`t + 1`, `h + maturity`, `saturating_sub(h) + 1`)
- [`crates/ltr-wallet-api/src/methods.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-wallet-api/src/methods.rs#L343, L1248) — Unchecked `+ 1` on `u32` confirmation counts

## Root Cause & Invariant Violation

`[profile.release]` enables `overflow-checks = true` and `panic = "abort"`, yet `addr_sync` persists untrusted `u32::MAX` heights into IndexedDB and re-enqueues server-supplied `reply.next` cursors without progress checks. Subsequent balance/history/UTXO queries execute unchecked `u32` additions that abort WASM.

## Impact

An untrusted wallet service can permanently brick a browser vault until wiped and restored from recovery words, or hang sync infinitely.

## Offline Verification

Verified in `addrsync.rs:235-250, 423-428`, `wallet.rs:3319, 3400`, and `methods.rs:343, 1248`.

## Defensive Remediation

Use `saturating_add(1)` / `u64` maturity checks across `ltr-wallet` and `ltr-wallet-api`, reject `reply.tip.0 == u32::MAX` and `e.height > reply.tip.0`, and enforce strict forward cursor progress with a per-round page limit.

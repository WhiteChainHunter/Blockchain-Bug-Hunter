# [BBH-2026-3-000150] ltr-pool: unconditional s.errors = 0 reset on any valid minimum-work share permits persistent ~3.7x light-mode RandomX CPU amplification

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000150` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`bins/ltr-pool/src/server.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/bins/ltr-pool/src/server.rs#L803-L841) — Unconditional `s.errors = 0;` on any accepted share at L840

## Root Cause & Invariant Violation

Any accepted `min_work = 1024` share (~0.2s fast-mode attacker CPU) unconditionally resets `s.errors = 0`, allowing 49 invalid shares (~735 ms light-mode pool CPU) to be repeated indefinitely across 64 `/48` sockets.

## Impact

Defeats `max_errors` disconnect protection and sustains ~3.7x CPU amplification against `ltr-pool`.

## Offline Verification

Verified in `bins/ltr-pool/src/server.rs:803-841`.

## Defensive Remediation

Decay errors gradually (`s.errors = s.errors.saturating_sub(1);`) and enforce a sliding-window cap on `LowDifficulty` shares per `/48`.

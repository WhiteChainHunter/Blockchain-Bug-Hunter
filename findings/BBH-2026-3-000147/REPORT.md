# [BBH-2026-3-000147] ltr-p2p: [P2P-19] pre-sync TooLong limit uses fork.time instead of MTP(fork), falsely rejecting consensus-valid competing chains

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000147` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L1, L3, L7` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`crates/ltr-p2p/src/presync.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-p2p/src/presync.rs#L121, L156-L159) — `Presync::feed` bounding `allowed` from `self.fork_time` instead of `MTP(fork)`
- [`docs/SPEC.md`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/docs/SPEC.md#L794-L796) — `[P2P-19]` step 2 specification

## Root Cause & Invariant Violation

`Presync::feed` computes `allowed = 6 * (now + 7_200).saturating_sub(self.fork_time)`, whereas `[BLK-7]`/`[BLK-8]` lower-bound child timestamps by `MTP(parent) + 1`, not `parent.time`.

## Impact

Honest peers serving consensus-valid competing chains anchored on a forward-skewed fork block are falsely disconnected as `TooLong`.

## Offline Verification

Verified in `crates/ltr-p2p/src/presync.rs:121, 156-159` and `docs/SPEC.md:794-796`.

## Defensive Remediation

Store `fork_mtp: start.mtp()` in `Presync`, compute `allowed` from `self.fork_mtp`, and update `docs/SPEC.md:795`.

# [BBH-2026-2-000146] ltr-p2p: orphan transaction pool keyed by Txid (not Wtxid) with global FIFO eviction allows witness-malleation poisoning and compact-block disruption

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `lataris-network/lataris` (`v0.1.1+`, commit `30b7fd23e0`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000146` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`crates/ltr-p2p/src/orphans.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-p2p/src/orphans.rs#L66-L76) — `Orphans::add` deduplicating by `Txid` and using global FIFO eviction
- [`crates/ltr-p2p/src/handler/relay.rs`](https://github.com/lataris-network/lataris/blob/30b7fd23e0847b121b5dc3309218edd60523a5a6/crates/ltr-p2p/src/handler/relay.rs#L274-L282) — `Handler::accept_tx` buffering missing-input orphans before witness verification

## Root Cause & Invariant Violation

`Orphans` deduplicates strictly by `Txid` (ignoring `Wtxid`) before witness verification, so a witness-malleated orphan `C'` blocks the honest `C` from entering `Orphans`, and a single peer can flush all 100 global FIFO slots.

## Impact

Single untrusted peer can prevent out-of-order child/CPFP resolution and degrade compact-block reconstruction.

## Offline Verification

Verified in `crates/ltr-p2p/src/orphans.rs:66-76` and `relay.rs:274-282`.

## Defensive Remediation

Key `Orphans` by `Wtxid` (capping entries per `Txid`, e.g. 4) and enforce per-peer eviction quotas before evicting other peers' orphans.

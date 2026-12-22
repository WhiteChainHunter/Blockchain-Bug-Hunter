# [BBH-2026-3-000084] noid_p2p: unauthenticated snapshot export lease pinning (MAX_ACTIVE_SNAPSHOT_EXPORT_GENERATIONS = 4)

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000084` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_p2p/src/network.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/network.rs#L435-L448) — `MAX_ACTIVE_SNAPSHOT_EXPORT_GENERATIONS = 4`
- [`noid_p2p/src/network.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/network.rs#L4996-L5112) — `lease_snapshot_export` persisting leases past disconnect
- [`noid_p2p/src/network.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/network.rs#L8084-L8159) — `StateManifestSync` missing `is_dispatchable(peer)` check

## Root Cause & Invariant Violation

`StateManifestSync` serves pre-profile peers and lets one peer pin all 4 snapshot generation export slots for 15-30+ minutes (persisting past disconnect).

## Impact

Prevents a node from exporting newer canonical snapshot generations to honest syncing peers.

## Offline Verification

Verified directly at `noid_p2p/src/network.rs:435-448, 4996-5112, 8084-8159`.

## Defensive Remediation

Require `is_dispatchable(peer)`, cap active snapshot leases to 1 per peer/IP, and allow newer finalized generations to supersede idle leases.

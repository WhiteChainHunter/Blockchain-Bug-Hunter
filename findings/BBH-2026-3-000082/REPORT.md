# [BBH-2026-3-000082] noid_gui: global 4-worker slow-loris and early 10 MiB pre-allocation in parano1d-media service

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000082` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_gui/src/assets/media/service.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gui/src/assets/media/service.rs#L240-L339) — 25s outer read timeout and early `body.resize(length, 0)` up to 10 MiB
- [`noid_gui/src/assets/media/service.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gui/src/assets/media/service.rs#L383-L409) — global `Semaphore::new(4)` shared across all GET/POST routes

## Root Cause & Invariant Violation

`serve()` shares a single 4-permit semaphore across all routes with a 25 s timeout and pre-allocates up to 10 MiB from an untrusted `Content-Length` header before reading body bytes.

## Impact

Four idle TCP connections stall the entire media service for all GUI users.

## Offline Verification

Verified directly at `noid_gui/src/assets/media/service.rs:240-339, 383-409`.

## Defensive Remediation

Separate high-concurrency GET and bounded POST worker pools, add per-IP caps and short idle-read timeouts, and read bodies incrementally.

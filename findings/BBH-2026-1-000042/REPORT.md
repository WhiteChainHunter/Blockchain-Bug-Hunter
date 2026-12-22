# [BBH-2026-1-000042] z0-wallet: receive_with and find_spends skip body_root verification of payment_statements, permitting zero-PoW fake deposit injection

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000042` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-wallet/src/receive.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/receive.rs#L81-L153) — `receive_with`
- [`crates/z0-wallet/src/receive.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-wallet/src/receive.rs#L248-L274) — `find_spends`

## Root Cause & Invariant Violation

Although `z0-wallet` follows PoW-verified headers and `BodyDigest` commitments from `getheaders`, `receive_with` and `find_spends` trust the JSON `"id"` and `"payment_statements"` returned by `getblocks` without verifying that each statement's SHA3-512 hash matches the PoW-authenticated `BodyDigest` committed in `header.body_root`. This directly contradicts the light-wallet integrity guarantee stated in `docs/threat-model.md` section 4.6.

## Impact

A malicious or compromised public RPC endpoint can inject arbitrary fake confirmed payments with zero PoW (directly compromising watch-only merchant/exchange deposit scanners) or omit legitimate statements to hide incoming deposits or spends.

## Offline Verification

Verified directly at `crates/z0-wallet/src/receive.rs:81-153, 248-274`.

## Defensive Remediation

Hash every reward opening, payment statement, and stake statement returned by `getblocks` and verify exact equality against the PoW-verified `BodyDigest` / `header.body_root` before crediting notes or recording spends.

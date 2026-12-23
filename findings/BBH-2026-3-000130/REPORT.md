# [BBH-2026-3-000130] xelis_common: OpaqueRistrettoPoint violates Rust Eq/Hash contract across Compressed vs Decompressed representations

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000130` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L1, L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_common/src/contract/opaque/crypto/ristretto.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_common/src/contract/opaque/crypto/ristretto.rs#L29-L42) — Derived structural `PartialEq, Eq` vs manual compressed `Hash`

## Root Cause & Invariant Violation

`OpaqueRistrettoPoint` derives `PartialEq, Eq` structurally on `Compressed(...)` vs `Decompressed(Option<...>, ...)` while implementing `Hash` from `self.compressed()`, violating the `a == b => hash(a) == hash(b)` contract and causing identical points in different variants to compare unequal.

## Impact

Breaks equality comparisons and `Map` key lookups on Ristretto points inside smart contracts.

## Offline Verification

Verified in `xelis_common/src/contract/opaque/crypto/ristretto.rs:29-42`.

## Defensive Remediation

Implement `PartialEq` manually by comparing `self.compressed().as_ref() == other.compressed().as_ref()`.

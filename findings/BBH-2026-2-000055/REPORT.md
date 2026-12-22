# [BBH-2026-2-000055] payment-air: P2CommitAir missing canonical < p check allows 2^32 to 3^32 non-canonical owner_binding digests per key

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000055` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`circuits/payment-air/src/p2commit.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/circuits/payment-air/src/p2commit.rs#L158-L173) — `P2CommitAir::eval` byte-to-field equality without `< p` constraint

## Root Cause & Invariant Violation

`P2CommitAir` range-checks each output byte `b_0..b_3` to `[0, 255]` (`acc in [0, 2^32 - 1]`) and constrains `acc == output(lc, i)` modulo BabyBear `p = 0x7800_0001` without asserting `acc < p`. Since `2p = 4,026,531,842 < 2^32 - 1`, every word admits 2 or 3 valid 4-byte representations (`y`, `y + p`, and `y + 2p` when `y < 268,435,454`), yielding `2^32` to `3^32` distinct `(C_A, C_T)` and `owner_binding` SHA3-512 digests for a single ML-DSA-87 key.

## Impact

Does not break spending soundness of honestly created notes, but violates canonical uniqueness of `owner_binding` vs native `D2Key::from_pk(pk).binding()` across all D2 payment suites and `sa2-pqzk` bond creation.

## Offline Verification

Verified directly at `circuits/payment-air/src/p2commit.rs:158-173`.

## Defensive Remediation

On `p[P_OUT] == 1` rows, constrain `[b_3, b_2, b_1, b_0] <= [0x78, 0x00, 0x00, 0x00]` (e.g., 7-bit range check on `0x78 - b_3` plus enforcing `b_0 + b_1 + b_2 == 0` when `b_3 == 0x78`).

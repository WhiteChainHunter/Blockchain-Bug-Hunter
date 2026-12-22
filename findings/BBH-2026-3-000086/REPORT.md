# [BBH-2026-3-000086] noid_pruv: pruv verify omits committed ObjectRules policy from SMT feasibility query, marking permanently unspendable contracts as Verified

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000086` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L2` |
| **Mainnet Reachable** | No (superseded / historical / library / local) |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_pruv/src/verify.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_pruv/src/verify.rs#L153-L258) — `verify::smt` omitting `ObjectRules` and conservation assertions

## Root Cause & Invariant Violation

`verify::smt()` models only the 16-instruction program over unconstrained `BitVec 64` variables without encoding the committed `ObjectRules` (`modes`, `max_fee`, `min_retained`, `max_payout`) or physical conservation (`input_amount == retained + payout + fee`).

## Impact

A contract with all branch flags disabled or `require payout > max_payout` passes both SMT queries and reports `Verdict::Verified` despite permanently trapping funds.

## Offline Verification

Verified directly at `noid_pruv/src/verify.rs:153-258`.

## Defensive Remediation

Encode `ObjectRules` and physical conservation assertions into `verify::smt()` and reject `modes & 0x0F == 0` at compile time.

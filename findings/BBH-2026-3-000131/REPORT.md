# [BBH-2026-3-000131] xelis_common: VM host-function return-type mismatches in ScheduledExecution::new_at_* and Contract::listen_event

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000131` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_common/src/contract/scheduled_execution/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_common/src/contract/scheduled_execution/mod.rs#L282-L285, L331-L334) — Returning `Primitive::Boolean(false)` for `Optional<ScheduledExecution>`
- [`xelis_common/src/contract/mod.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_common/src/contract/mod.rs#L2256, L2721-L2723) — `listen_event_fn` returning `Primitive::Null` for `Type::Bool`

## Root Cause & Invariant Violation

`ScheduledExecution::new_at_topoheight`/`new_at_block_end` declare `Optional<ScheduledExecution>` yet return `Primitive::Boolean(false)` on duplicate hash instead of `Primitive::Null`; `Contract::listen_event` declares `Type::Bool` yet returns `Primitive::Null` when `!is_callable_chunk`.

## Impact

Causes unexpected runtime type errors or misbehaving presence checks in contracts hitting those failure paths.

## Offline Verification

Verified in `scheduled_execution/mod.rs:282-285, 331-334` and `contract/mod.rs:2256, 2721-2723`.

## Defensive Remediation

Return `Primitive::Null` at `scheduled_execution/mod.rs:284, 333` and `Primitive::Boolean(false)` at `contract/mod.rs:2722`.

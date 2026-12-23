# [BBH-2026-2-000312] bins/stratum-bridge: client-selected fixed minimum difficulty (d=50) combined with valid-share budget refund and proven bypass saturates TenQ verification pool

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000312` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L8, L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`bins/stratum-bridge/src/session.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/bins/stratum-bridge/src/session.rs#L373) (`L373, L403-L405, L502-L512`) — Parses client-supplied `,d=50` and pins `self.vardiff.fix(difficulty)`
- [`bins/stratum-bridge/src/vardiff.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/bins/stratum-bridge/src/vardiff.rs#L66-L70) (`L66-L70, L101-L104`) — `retarget()` returns `None` whenever `self.fixed == true`
- [`bins/stratum-bridge/src/session/shares.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/bins/stratum-bridge/src/session/shares.rs#L154-L237) (`L154-L237`) — Valid shares refund `self.shares` unconditionally and set `self.proven = true`, bypassing per-IP and global verification budgets

## Root Cause & Invariant Violation

On public or shared-password `tenrai-stratum-bridge` instances, authorizing with `,d=50` (`MIN_SHARE_DIFFICULTY`) disables vardiff permanently; after a single valid `d=50` share, `self.proven = true` bypasses both per-IP `admission.take_verification` and global adaptive `verification_budget`, while every valid share refunds the per-session `self.shares` token bucket.

## Impact

A single IP across `MAX_CLIENTS_PER_IP = 64` sessions can submit cheap valid `d=50` shares at up to `100 msg/s` per session, saturating `self.bridge.verification` permits so honest miners' shares and valid mainnet block candidates time out after `VERIFY_WAIT` (2s) with `RejectReason::RateLimited`.

## Defensive Remediation

Enforce a non-refundable per-session and per-IP maximum verified-share rate (or override `self.fixed` upward whenever valid share rate exceeds safe limits), and clamp `--public` client-selected difficulty to `>= start_difficulty`.

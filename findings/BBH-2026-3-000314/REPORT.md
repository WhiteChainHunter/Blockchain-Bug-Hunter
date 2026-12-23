# [BBH-2026-3-000314] crates/multisig: MultisigPackage::validate bounds only aggregate signature count (inputs * threshold) rather than per-input count, allowing over-signing to block completion

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000314` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L6, L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/multisig/src/lib.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/multisig/src/lib.rs#L531-L547) (`L531-L547`) — `MultisigPackage::validate` checks `self.signatures.len() > input_amounts.len() * threshold` without bounding signatures per `input_index`

## Root Cause & Invariant Violation

`MultisigPackage::validate` limits only the total signature count across all inputs (`inputs * threshold`) rather than enforcing `<= threshold` valid signatures per individual `input_index`.

## Impact

In a multi-input threshold multisig (e.g., 2 inputs under 2-of-3), collecting 3 valid signatures on input 0 and 1 on input 1 fills the aggregate cap (`4 == 4`), causing addition of the 2nd required signature on input 1 to fail with `MultisigError::Package` until manually pruned. On-chain verification remains unaffected.

## Defensive Remediation

Enforce per-input signature count `<= threshold` inside `MultisigPackage::validate()` and skip or reject redundant signatures for inputs that have already reached `threshold` in `combine()`.

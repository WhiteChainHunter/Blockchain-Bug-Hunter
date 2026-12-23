# [BBH-2026-2-000309] node/api + private_stage: shared singleton self.stage.verification try_lock() mutex lets unauthenticated HTTP /v1/private/* traffic starve P2P private admission and stall cut sync

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000309` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L7, L8, L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/node/src/chain/private_stage/admission/verify.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/chain/private_stage/admission/verify.rs#L121-L226) (`L121-L226`) — Holds single global `self.stage.verification.try_lock()` across full STARK verification (and even for `Enter`/`Exit`/`Registration`)
- [`crates/node/src/api/routes/private_submit.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/api/routes/private_submit.rs#L106-L164) (`L106-L164`) — Unauthenticated HTTP `POST /v1/private/*` shares the same mutex (up to 1,000 req/s/IP and `RPC_SUBMIT_SLOTS = 8`)
- [`crates/node/src/p2p/swarm/runner/completion.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/swarm/runner/completion.rs#L484-L528) (`L484-L528, L599-L617`) — Sustained `PrivateAdmissionBusy` past `PRIVATE_ITEMS_WAIT` (10s) triggers sync stage teardown and retry resets

## Root Cause & Invariant Violation

Although HTTP API handlers execute on an isolated Tokio runtime (`api/mod.rs:180-181`), unauthenticated HTTP private submissions contend with P2P private relay and consensus `due` private-item verification on a single non-prioritized `Mutex<Tsp2AdmissionVerifier>` (`self.stage.verification`) using `try_lock()`, held throughout ~35–40 ms STARK verification.

## Impact

On any node exposing HTTP RPC publicly (default binds loopback `127.0.0.1`), zero-balance HTTP private submissions can continuously occupy `self.stage.verification`, returning `PrivateAdmissionBusy` to P2P verification workers and stalling cut sync when cuts include private items.

## Defensive Remediation

1. Narrow `self.stage.verification` strictly to `Tsp2VerifiedProofCache` lookups/inserts (never hold across STARK execution) and omit it for `Enter`/`Exit`/`Registration`.
2. Separate HTTP vs. P2P/consensus verification concurrency permits (reserving dedicated permits for cut-named `due` items) and apply dedicated low per-IP rate limits to `/v1/private/*`.

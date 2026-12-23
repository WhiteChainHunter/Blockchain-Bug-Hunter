# [BBH-2026-0-000305] node/p2p/validator_address: legacy testnet MAX_DIGEST_ENTRIES (128) & u8 length overflow panic (panic = abort) break discovery above 128 validators and deterministically abort every node at 256 validators

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`, commit `0c01efbb51`). Disclosed via bundled upstream GitHub Issue [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) because GitHub Private Vulnerability Reporting (PVR) and `SECURITY.md` are not enabled on the repository. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no exploit scripts or attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000305` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) |
| **Pinned Commit** | `0c01efbb51b8e722c16a3d825731cb686eb8a154` (`v0.1.0-mainnet.20261217`) |
| **Audit Layer(s)** | `L7, L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2)) |

## Affected Code

- [`crates/primitives/src/params/consensus.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/primitives/src/params/consensus.rs#L50-L59) (`L50-L59`) — `MAINNET.max_active_validators = MAX_VALIDATOR_RECORDS = 256` (raised from Testnet's 64)
- [`crates/node/src/p2p/validator_address/wire.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/validator_address/wire.rs#L17-L19) (`L17-L19, L38-L68, L175-L189`) — `MAX_DIGEST_ENTRIES = 128` rejects digests of 129–255 validators; `u8::try_from(entries.len()).expect("digests are bounded")` panics at 256
- [`crates/node/src/p2p/validator_address/book.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/validator_address/book.rs#L86-L130) (`L86-L130, L162-L165, L190-L196`) — `AddressBook::digest()` returns all active committee records (up to 256 on mainnet)
- [`crates/node/src/p2p/swarm/address_lane.rs`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/crates/node/src/p2p/swarm/address_lane.rs#L30) (`L30, L129-L141, L151-L180`) — `MAX_PEER_KNOWN_RECORDS = 128`, `session_started` transmits full digest on every authenticated P2P session, and `flush` clears `pending_push` despite 64-record truncation
- [`Cargo.toml`](https://github.com/Tenrai-Technologies-Official/tenrai/blob/0c01efbb51b8e722c16a3d825731cb686eb8a154/Cargo.toml#L89-L93) (`L89-L93`) — `[profile.release]` uses `panic = "abort"`

## Root Cause & Invariant Violation

The validator address gossip codec and peer tracking state remained sized for the 64-validator testnet committee (`MAX_RECORDS_PER_MESSAGE = 64`, `MAX_DIGEST_ENTRIES = 128`, `MAX_PEER_KNOWN_RECORDS = 128`, and a `u8` count prefix in `AddressRequest::Digest`) after mainnet raised `max_active_validators` to `256`. At 129–255 active validators, every receiving peer rejects `AddressRequest::Digest` as malformed (`count > 128`), leaving `records.heard == false` and stalling discovery. At 256 active validators (`AddressBook::records.len() == 256`), the very next authenticated P2P session (outbound dial or any unauthenticated inbound connection) runs `u8::try_from(256).expect("digests are bounded")`, deterministically aborting the process under `panic = "abort"`.

## Impact

Breaks validator address discovery across the public P2P network as soon as mainnet exceeds 128 active validators, and deterministically crashes every `tenraid` node (validators, full nodes, bootstrap nodes) with `SIGABRT` once mainnet reaches its configured 256-validator capacity.

## Defensive Remediation

1. Change `AddressRequest::Digest` entry count on the wire from `u8` to `u16`, raise `MAX_DIGEST_ENTRIES` and `MAX_PEER_KNOWN_RECORDS` to `>= MAX_VALIDATOR_RECORDS as usize` (`256`–`512`), and replace `.expect(...)` in `AddressRequest::encode` / `write_records` with fallible `io::Result<Vec<u8>>`.
2. Preserve `self.pending_push = true` in `AddressGossip::flush` whenever unsent records exceed `MAX_RECORDS_PER_MESSAGE`.
3. Update `validator_address/tests/wire.rs` to verify full 256-validator digest round-trips.

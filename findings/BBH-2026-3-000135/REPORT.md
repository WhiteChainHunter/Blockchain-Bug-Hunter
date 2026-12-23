# [BBH-2026-3-000135] xelis_daemon / xelis_miner: RPC/GetWork/Miner operational bugs (last_invalid_block +=, non-shareable peer leak, unchecked supply subtraction, miner stats exit)

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `xelis-project/xelis-blockchain` (`v1.25.0 (verified unfixed on dev d4486297)`, commit `db59b5c246`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000135` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Audit Layer(s)** | `L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`xelis_daemon/src/rpc/getwork/miner.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/rpc/getwork/miner.rs#L61) — `last_invalid_block +=` instead of `=`
- [`xelis_daemon/src/rpc/rpc.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_daemon/src/rpc/rpc.rs#L715, L2443) — Unchecked `emitted_supply - circulating_supply` & `get_p2p_block_propagation` omitting `peer.shareable()` filter
- [`xelis_miner/src/main.rs`](https://github.com/xelis-project/xelis-blockchain/blob/db59b5c246ab0e40386d6c241dcd77f0aea84b10/xelis_miner/src/main.rs#L264-L296) — `api_stats` accept loop propagating single client write error via `?`

## Root Cause & Invariant Violation

`miner.rs:61` accumulates timestamps via `+=` instead of assigning `=`; `get_p2p_block_propagation` exposes non-shareable peers; `get_info` uses unchecked subtraction for burned supply; and `xelis_miner`'s `api_stats` listener exits permanently on a single client write error.

## Impact

Breaks invalid-share timestamp tracking, leaks private peer identities, risks RPC arithmetic wrap, and terminates the miner stats listener on client disconnect.

## Offline Verification

Verified in `miner.rs:61`, `rpc.rs:715, 2443`, and `xelis_miner/src/main.rs:264-296`.

## Defensive Remediation

Change `+=` to `=` at `miner.rs:61`, filter `peer.shareable()` at `rpc.rs:2443`, use `saturating_sub` at `rpc.rs:715`, and handle per-client I/O errors without exiting in `xelis_miner`.

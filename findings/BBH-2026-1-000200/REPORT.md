# [BBH-2026-1-000200] sybil / p2p: SybilResistantHandshake::verify_proof ignores server challenge and trusts attacker difficulty/timestamp while inbound accept omits reputation.is_banned(&ip)

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000200` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/sybil.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/sybil.rs#L65-L73, L148-L158) — `SybilResistantHandshake::verify_proof` validating against attacker-controlled `proof.challenge.difficulty` and saturating timestamp
- [`src/p2p.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/p2p.rs#L3682-L3783, L7690-L7738, L8017-L8026) — `handle_incoming_with_sybil` omitting challenge equality check, inbound `is_banned(&ip)` check, and mandatory `node_id` binding

## Root Cause & Invariant Violation

`handle_incoming_with_sybil` (`src/p2p.rs:7690-7725`) calls `verify_proof(&proof)` without comparing `proof.challenge` to the server-issued `challenge`. Inside `verify_proof` (`src/sybil.rs:65-73, 148-158`), difficulty is read from `proof.challenge.difficulty` (accepting `0` -> zero PoW) and age uses `now.saturating_sub(proof.challenge.timestamp)` (accepting `u64::MAX` -> `age = 0`). Furthermore, inbound connection acceptance never checks `reputation.is_banned(&ip)` (ban checks only gate outbound dials at line `4762`), and line `7737` rewards every accepted inbound connection with `rep.record_success(&peer_id)`.

## Impact

Any remote peer bypasses Sybil PoW with zero work, and banned IPs reconnect inbound freely while inflating their own reputation score back above the ban threshold.

## Offline Verification

Verified directly in `src/sybil.rs:65-73, 148-158` and `src/p2p.rs:7690-7738, 8017-8026`.

## Defensive Remediation

Verify exact equality `proof.challenge == expected_challenge` (nonce, difficulty, timestamp) inside `verify_proof`, reject future timestamps, check `reputation.is_banned(&ip)` immediately on TCP accept before reading frames, and enforce non-empty hex `node_id` matching `proof.node_id`.

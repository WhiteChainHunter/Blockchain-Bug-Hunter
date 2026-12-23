# [BBH-2026-1-000199] p2p_wire: parse_headers_payload executes Vec::with_capacity(count as usize) on untrusted BTC/LTC P2P varint count, enabling 1-packet remote SIGABRT OOM crash

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000199` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/p2p_wire.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/p2p_wire.rs#L295-L299) — `parse_headers_payload` calling `Vec::with_capacity(count as usize)` before bounds check
- [`src/btc_p2p.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/btc_p2p.rs#L150) — BTC P2P header sync caller
- [`src/ltc_p2p.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/ltc_p2p.rs#L149) — LTC P2P header sync caller

## Root Cause & Invariant Violation

`parse_headers_payload` (`src/p2p_wire.rs:295-299`) reads an untrusted `u64` varint `count` from a remote BTC/LTC P2P `headers` message and immediately calls `Vec::<[u8; 80]>::with_capacity(count as usize)` without checking `count <= 2000` or `count * 81 <= payload.len() - used`.

## Impact

Any malicious BTC or LTC peer contacted by `iriumd` or its header-sync helper can send a tiny `headers` message with a huge varint `count`, triggering `handle_alloc_error` -> immediate `SIGABRT` process termination.

## Offline Verification

Verified directly in `src/p2p_wire.rs:295-299`, `src/btc_p2p.rs:150`, and `src/ltc_p2p.rs:149`.

## Defensive Remediation

Validate `count <= 2000` and `count.checked_mul(81).is_some_and(|need| need <= payload.len().saturating_sub(used))` before calling `Vec::with_capacity`.

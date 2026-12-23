# [BBH-2026-1-000196] tx / btc_tx_parse / iriumd: unchecked usize addition wraparound in decode_full_tx_at & parse_btc_tx_outputs plus u8 underflow in decode_compact_tx enable remote unauthenticated crashes

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000196` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L6, L9` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/tx.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/tx.rs#L1762-L1769, L1796-L1799) — `decode_full_tx_at` unchecked `*off + len > buf.len()` with 8-byte `u64` varint `script_len`
- [`src/btc_tx_parse.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/btc_tx_parse.rs#L184-L188) — `parse_btc_tx_outputs` identical unchecked `off + script_len > raw.len()` wraparound
- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L16578-L16628) — `iriumd::decode_compact_tx` unchecked `*off + len` and `32 - prev_txid_bytes.len()` underflow for `prev_len > 32`
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L6790-L6797) — `chain::decode_compact_tx` identical `32 - prev_txid_bytes.len()` underflow

## Root Cause & Invariant Violation

Release builds do not enable `overflow-checks = true` in `Cargo.toml`. In `decode_full_tx_at` (`src/tx.rs:1762-1799`) and `parse_btc_tx_outputs` (`src/btc_tx_parse.rs:184-188`), `script_len` is decoded as an 8-byte `u64` varint (`0xff` prefix), cast `as usize`, and checked with unchecked `*off + len > buf.len()`. Setting `len = usize::MAX - *off + 1` wraps `*off + len` to `0 <= buf.len()`, bypassing the bounds check and immediately panicking on slice indexing `buf[*off..*off + len]`. Separately, both `decode_compact_tx` functions read `prev_len: u8` (`33..=255`) and compute `32 - prev_txid_bytes.len()`, panicking on underflow/slice bounds.

## Impact

Any unauthenticated P2P peer or RPC client can panic full-node P2P/RPC tasks with a ~60-byte malformed `TX`/`BLOCK` message or swap witness.

## Offline Verification

Verified directly in `src/tx.rs:1762-1799`, `src/btc_tx_parse.rs:184-188`, `src/bin/iriumd.rs:16578-16628`, and `src/chain.rs:6790-6797`.

## Defensive Remediation

Replace all `*off + len > buf.len()` checks with `off.checked_add(len).filter(|&end| end <= buf.len())`, enforce strict `MAX_SCRIPT_SIZE` caps before slicing/allocating, and reject `prev_len > 32` in both `decode_compact_tx` implementations.

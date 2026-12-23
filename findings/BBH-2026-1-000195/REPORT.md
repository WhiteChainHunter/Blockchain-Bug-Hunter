# [BBH-2026-1-000195] tx / chain / iriumd: TxInput::serialize truncates script_sig.len() to u8, corrupting all >255-byte BTC/LTC swap claims and 4+-signature MPSOv1 spends on P2P and disk

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000195` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L4, L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/tx.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/tx.rs#L131, L1782) — `TxInput::serialize` casting `self.script_sig.len() as u8` and `decode_full_tx_at` reading a single `u8`
- [`src/tx.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/tx.rs#L32-L33) — `MPSO_V1_MAX_WITNESS_SIZE = 768` exceeding 255 bytes
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L6798) — `decode_compact_tx` reading `script_sig` length as `u8`
- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L8330-L8334, L16601) — Swap witness sizing (~810 bytes) and `iriumd::decode_compact_tx` `u8` length

## Root Cause & Invariant Violation

`TxInput::serialize` (`src/tx.rs:131`) encodes `script_sig.len()` with `out.push(self.script_sig.len() as u8)` and decoders (`decode_full_tx_at`, `decode_compact_tx`) read a single `u8`, even though `MPSOv1` allows witnesses up to `768` bytes and real mainnet BTC/LTC swap claim witnesses (`sig + pubkey + raw BTC/LTC tx + Merkle proof`) are `500-850+` bytes.

## Impact

Any >255-byte witness silently wraps its length modulo 256 on serialization, desynchronizing all P2P peers and disk block reloaders (`Block::deserialize_for_height`), preventing honest swap claimers who already paid BTC/LTC from propagating or confirming their IRM claim transactions and stranding >=4-signature `MPSOv1` UTXOs.

## Offline Verification

Verified directly in `src/tx.rs:32-33, 131, 1782`, `src/chain.rs:6798`, and `src/bin/iriumd.rs:8330-8334, 16601`.

## Defensive Remediation

Activate a version/height-gated serialization upgrade encoding `script_sig.len()` as a CompactSize varint (matching `TxOutput::serialize` at `src/tx.rs:164`) across all serializers/deserializers, and return an error rather than silently truncating legacy `> 255`-byte inputs.

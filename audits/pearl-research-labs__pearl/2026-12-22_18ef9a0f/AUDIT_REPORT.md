# Pearl Network (`pearl-research-labs/pearl`) 10-Layer White-Box Security Audit Report

> **Defensive Security & Disclosure Notice**: Purely defensive 10-layer white-box security audit of `pearl-research-labs/pearl` at pinned commit `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`). All `11` verified findings were reported privately to `pearl-research-labs/pearl` via GitHub Private Vulnerability Reporting (3 individual High advisories now closed upstream + 1 consolidated lower-priority advisory) and are published here as **AES-256-GCM sealed ciphertexts** (`PRL-2026`, 128-byte key, 7-day coordinated disclosure window unlocking `2026-12-29`).

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Protocol Architecture** | ZK-PoW (Plonky2/Starky V4 FP8) + XMSS Post-Quantum + BIP 360 P2MR UTXO L1 (Go / Rust) |
| **Audit Date** | `2026-12-22` |
| **Upstream PVR Status** | `private-vulnerability-reporting: true` |
| **Encryption Key ID** | `PRL-2026` (128-byte AES-256-GCM, unlocks `2026-12-29`) |
| **Total Confirmed Findings** | **11** (`0 S0`, `3 S1`, `5 S2`, `2 S3`, `1 S4`) — **100% Sealed** |

- **Scope / Cross-Check**: Filtered strictly to `v1.6.3` (V4 FP8) findings unfixed across all 116 open PRs (`#68`–`#598`) and 75 remote branches (7 legacy/PR-fixed items excluded). All 3 High findings (`GHSA-6rv8-mfpm-xgvw`, `GHSA-frc2-m4hq-3vq5`, `GHSA-wqv9-xq2v-333f`) were verified via real ZK-PoW regtest/unit PoCs and closed upstream on 2026-12-22; all 11 findings are sealed under `PRL-2026` (7-day embargo unlocking `2026-12-29`).

## Confirmed Findings Summary (All Time-Locked Encrypted)

| Finding ID | Severity | Layer(s) | Sealed Advisory |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-1-000292`](../../../findings/BBH-2026-1-000292/REPORT.md) | `S1 High` | `L2, L6` | Encrypted S1 High Advisory — BIP 360 P2MR Transaction Sighash Layer (PRL-2026) |
| [`BBH-2026-1-000293`](../../../findings/BBH-2026-1-000293/REPORT.md) | `S1 High` | `L1, L5` | Encrypted S1 High Advisory — Orphan Witness Malleation & Block Sync Recovery Layer (PRL-2026) |
| [`BBH-2026-1-000294`](../../../findings/BBH-2026-1-000294/REPORT.md) | `S1 High` | `L5, L6` | Encrypted S1 High Advisory — Unsolicited Headers IBD Gate & Sync Manager Layer (PRL-2026) |
| [`BBH-2026-2-000295`](../../../findings/BBH-2026-2-000295/REPORT.md) | `S2 Medium` | `L2, L7` | Encrypted S2 Medium Advisory — ZK-PoW Rust STARK Pre-Deserialization Layer (PRL-2026) |
| [`BBH-2026-2-000296`](../../../findings/BBH-2026-2-000296/REPORT.md) | `S2 Medium` | `L2, L7` | Encrypted S2 Medium Advisory — XMSS Script Verification & Mempool Lock Layer (PRL-2026) |
| [`BBH-2026-2-000297`](../../../findings/BBH-2026-2-000297/REPORT.md) | `S2 Medium` | `L7` | Encrypted S2 Medium Advisory — Mempool Eviction & RBF Conflict Layer (PRL-2026) |
| [`BBH-2026-2-000298`](../../../findings/BBH-2026-2-000298/REPORT.md) | `S2 Medium` | `L1, L7` | Encrypted S2 Medium Advisory — Block Template Sequence-Lock & Timestamp Layer (PRL-2026) |
| [`BBH-2026-2-000299`](../../../findings/BBH-2026-2-000299/REPORT.md) | `S2 Medium` | `L8` | Encrypted S2 Medium Advisory — Pruned Node UTXO Cache Flush Recovery Layer (PRL-2026) |
| [`BBH-2026-3-000300`](../../../findings/BBH-2026-3-000300/REPORT.md) | `S3 Low` | `L1, L5` | Encrypted S3 Low Advisory — WTEMA Compact Target Rounding Layer (PRL-2026) |
| [`BBH-2026-3-000301`](../../../findings/BBH-2026-3-000301/REPORT.md) | `S3 Low` | `L1, L9` | Encrypted S3 Low Advisory — Block Timestamp Monotonicity & RPC Layer (PRL-2026) |
| [`BBH-2026-4-000302`](../../../findings/BBH-2026-4-000302/REPORT.md) | `S4 Info` | `L2, L6, L9, L10` | Encrypted S4 Info Advisory — Defense-in-Depth Hardening Bundle (PRL-2026) |

## Verified Clean Highlights

- All 116 open PRs (`#68`–`#598`) and 75 remote branches cross-checked; previously-tracked fixes (`#468`/`#592` `disconnectBlock`, `#569` `xmss_core_sign`, `#590` `waddrmgr`, `#506`/`#508` Go-side `chainLock`/`LazyLock`, and `neutrino#461`) were excluded.
- Real ZK-PoW regtest / `go test` / compiled `-O2` C harness verification confirmed `PRL-01`..`PRL-03`, `PRL-05`, and `PRL-09` offline against pinned commit `18ef9a0f`.

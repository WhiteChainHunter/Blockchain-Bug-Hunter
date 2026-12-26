# Pearl Network (`pearl-research-labs/pearl`) 10-Layer White-Box Security Audit Report

> **Defensive Security & Disclosure Notice**: Purely defensive 10-layer white-box security audit of `pearl-research-labs/pearl` at pinned commit `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`). All `11` verified findings were reported privately to `pearl-research-labs/pearl` via GitHub Private Vulnerability Reporting (3 individual High advisories now closed upstream + 1 consolidated lower-priority advisory) and are published here as **AES-256-GCM sealed ciphertexts** (`PRL-2026`, 128-byte key, extended 24-day coordinated disclosure window unlocking `2027-01-15`).

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Protocol Architecture** | ZK-PoW (Plonky2/Starky V4 FP8) + XMSS Post-Quantum + BIP 360 P2MR UTXO L1 (Go / Rust) |
| **Audit Date** | `2026-12-22` |
| **Upstream PVR Status** | `private-vulnerability-reporting: true` |
| **Encryption Key ID** | `PRL-2026` (128-byte AES-256-GCM, unlocks `2027-01-15` (extended)) |
| **Total Confirmed Findings** | **11** (`0 S0`, `3 S1`, `5 S2`, `2 S3`, `1 S4`) — **6 Acknowledged · 5 Intended · 100% Sealed** |

- **Scope / Cross-Check**: Filtered strictly to `v1.6.3` (V4 FP8) findings unfixed across all 116 open PRs (`#68`–`#598`) and 75 remote branches (7 legacy/PR-fixed items excluded). Upstream triage closed all 4 advisories (`GHSA-6rv8-mfpm-xgvw`, `GHSA-frc2-m4hq-3vq5`, `GHSA-wqv9-xq2v-333f` on 2026-12-22; consolidated `GHSA-f3j2-653p-mx4w` on 2026-12-25), confirming 6 findings (`3 S1`, `3 S2`) as already tracked in prior advisories/internal tracking (`acknowledged`) and declining 5 lower-priority/hardening items (`wontfix` / `Intended`). All 11 findings remain sealed under `PRL-2026` (extended 24-day embargo unlocking `2027-01-15`).

## Confirmed Findings Summary (All Time-Locked Encrypted)

| Finding ID | Severity | Layer(s) | Status & Sealed Advisory |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-1-000292`](../../../findings/BBH-2026-1-000292/REPORT.md) | `S1 High` | — | Acknowledged · Embargoed (Sealed) |
| [`BBH-2026-1-000293`](../../../findings/BBH-2026-1-000293/REPORT.md) | `S1 High` | — | Acknowledged · Embargoed (Sealed) |
| [`BBH-2026-1-000294`](../../../findings/BBH-2026-1-000294/REPORT.md) | `S1 High` | — | Acknowledged · Embargoed (Sealed) |
| [`BBH-2026-2-000295`](../../../findings/BBH-2026-2-000295/REPORT.md) | `S2 Medium` | — | Acknowledged · Embargoed (Sealed) |
| [`BBH-2026-2-000296`](../../../findings/BBH-2026-2-000296/REPORT.md) | `S2 Medium` | — | Acknowledged · Embargoed (Sealed) |
| [`BBH-2026-2-000297`](../../../findings/BBH-2026-2-000297/REPORT.md) | `S2 Medium` | — | Intended (`wontfix`) · Embargoed (Sealed) |
| [`BBH-2026-2-000298`](../../../findings/BBH-2026-2-000298/REPORT.md) | `S2 Medium` | — | Acknowledged · Embargoed (Sealed) |
| [`BBH-2026-2-000299`](../../../findings/BBH-2026-2-000299/REPORT.md) | `S2 Medium` | — | Intended (`wontfix`) · Embargoed (Sealed) |
| [`BBH-2026-3-000300`](../../../findings/BBH-2026-3-000300/REPORT.md) | `S3 Low` | — | Intended (`wontfix`) · Embargoed (Sealed) |
| [`BBH-2026-3-000301`](../../../findings/BBH-2026-3-000301/REPORT.md) | `S3 Low` | — | Intended (`wontfix`) · Embargoed (Sealed) |
| [`BBH-2026-4-000302`](../../../findings/BBH-2026-4-000302/REPORT.md) | `S4 Info` | — | Intended (`wontfix`) · Embargoed (Sealed) |

## Verified Clean Highlights

- All 116 open PRs (`#68`–`#598`) and 75 remote branches cross-checked; previously-tracked fixes (`#468`/`#592` `disconnectBlock`, `#569` `xmss_core_sign`, `#590` `waddrmgr`, `#506`/`#508` Go-side `chainLock`/`LazyLock`, and `neutrino#461`) were excluded.
- Real ZK-PoW regtest / `go test` / compiled `-O2` C harness verification confirmed `PRL-01`..`PRL-03`, `PRL-05`, and `PRL-09` offline against pinned commit `18ef9a0f`.

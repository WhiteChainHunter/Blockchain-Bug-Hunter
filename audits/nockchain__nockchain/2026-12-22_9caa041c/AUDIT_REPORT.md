# nockchain/nockchain — Sealed Proof-of-Audit Index (`NOCK-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `nockchain/nockchain` (`master`, pinned commit `9caa041cc137512645aad20bceb775932839f098`). All **25 verified findings** (`3 S0`, `7 S1`, `10 S2`, `5 S3`, `0 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`NOCK-2026`** (fingerprint `SHA-256`: `1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [nockchain/nockchain](https://github.com/nockchain/nockchain) |
| **Pinned Commit** | `9caa041cc137512645aad20bceb775932839f098` (`master`) |
| **Protocol Architecture** | ZK-PoW / AI-PoW L1 (Nock / Hoon / STARK-FRI, Rust & Hoon) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 6 months — Encrypted (`NOCK-2026`), scheduled unlock **`2027-06-23`** |
| **Upstream Security PR** | [`PR #247`](https://github.com/nockchain/nockchain/pull/247) (`2026-12-30`, [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) — **8/25 fixed** (`2 S0`, `3 S1`, `2 S2`, `1 S3`), **5/25 partially mitigated**, **12/25 open** (all 25 remain sealed until `2027-06-23`) |
| **Total Verified Findings** | **25** (`3 S0` · `7 S1` · `10 S2` · `5 S3` · `0 S4` — **8 Fixed · 17 PVR Submitted · all sealed**) |

## Sealed Findings Index (`NOCK-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000417`](../../../findings/BBH-2026-0-000417/REPORT.md) | `S0` Critical | **Fixed** ([`PR #247`](https://github.com/nockchain/nockchain/pull/247) · [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `4cee24d1b7030de5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000417/REPORT.enc.json) |
| [`BBH-2026-0-000418`](../../../findings/BBH-2026-0-000418/REPORT.md) | `S0` Critical | `reported_private` (partial in [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `cd41d4660b4ee915...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000418/REPORT.enc.json) |
| [`BBH-2026-0-000419`](../../../findings/BBH-2026-0-000419/REPORT.md) | `S0` Critical | **Fixed** ([`PR #247`](https://github.com/nockchain/nockchain/pull/247) · [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `a4e267e9737048aa...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000419/REPORT.enc.json) |
| [`BBH-2026-1-000420`](../../../findings/BBH-2026-1-000420/REPORT.md) | `S1` High | `reported_private` | `0fdcee7a0759d626...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000420/REPORT.enc.json) |
| [`BBH-2026-1-000421`](../../../findings/BBH-2026-1-000421/REPORT.md) | `S1` High | `reported_private` | `cd2ea1f5251df5db...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000421/REPORT.enc.json) |
| [`BBH-2026-1-000422`](../../../findings/BBH-2026-1-000422/REPORT.md) | `S1` High | `reported_private` | `647ca9233922e171...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000422/REPORT.enc.json) |
| [`BBH-2026-1-000423`](../../../findings/BBH-2026-1-000423/REPORT.md) | `S1` High | `reported_private` | `3f9ea61f8e62141c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000423/REPORT.enc.json) |
| [`BBH-2026-1-000424`](../../../findings/BBH-2026-1-000424/REPORT.md) | `S1` High | **Fixed** ([`PR #247`](https://github.com/nockchain/nockchain/pull/247) · [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `fd5c5dee9afa2cbe...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000424/REPORT.enc.json) |
| [`BBH-2026-1-000425`](../../../findings/BBH-2026-1-000425/REPORT.md) | `S1` High | **Fixed** ([`PR #247`](https://github.com/nockchain/nockchain/pull/247) · [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `5ec947e5a8e64de2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000425/REPORT.enc.json) |
| [`BBH-2026-1-000426`](../../../findings/BBH-2026-1-000426/REPORT.md) | `S1` High | **Fixed** ([`PR #247`](https://github.com/nockchain/nockchain/pull/247) · [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `60efc9f491fe1014...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000426/REPORT.enc.json) |
| [`BBH-2026-2-000427`](../../../findings/BBH-2026-2-000427/REPORT.md) | `S2` Medium | `reported_private` | `326771353187082e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000427/REPORT.enc.json) |
| [`BBH-2026-2-000428`](../../../findings/BBH-2026-2-000428/REPORT.md) | `S2` Medium | `reported_private` | `65a9619068645e62...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000428/REPORT.enc.json) |
| [`BBH-2026-2-000429`](../../../findings/BBH-2026-2-000429/REPORT.md) | `S2` Medium | **Fixed** ([`PR #247`](https://github.com/nockchain/nockchain/pull/247) · [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `7c534d5d25d5f841...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000429/REPORT.enc.json) |
| [`BBH-2026-2-000430`](../../../findings/BBH-2026-2-000430/REPORT.md) | `S2` Medium | `reported_private` (partial in [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `fc4a96df283bc2a1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000430/REPORT.enc.json) |
| [`BBH-2026-2-000431`](../../../findings/BBH-2026-2-000431/REPORT.md) | `S2` Medium | `reported_private` | `18a7865647aa372e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000431/REPORT.enc.json) |
| [`BBH-2026-2-000432`](../../../findings/BBH-2026-2-000432/REPORT.md) | `S2` Medium | **Fixed** ([`PR #247`](https://github.com/nockchain/nockchain/pull/247) · [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `f001177bbbde40f4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000432/REPORT.enc.json) |
| [`BBH-2026-2-000433`](../../../findings/BBH-2026-2-000433/REPORT.md) | `S2` Medium | `reported_private` (partial in [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `43c64f8cac55f67d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000433/REPORT.enc.json) |
| [`BBH-2026-2-000434`](../../../findings/BBH-2026-2-000434/REPORT.md) | `S2` Medium | `reported_private` | `8025dc0cb65e6295...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000434/REPORT.enc.json) |
| [`BBH-2026-2-000435`](../../../findings/BBH-2026-2-000435/REPORT.md) | `S2` Medium | `reported_private` (partial in [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `0ec17e329a4e7578...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000435/REPORT.enc.json) |
| [`BBH-2026-2-000436`](../../../findings/BBH-2026-2-000436/REPORT.md) | `S2` Medium | `reported_private` (partial in [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `49d8d6f9e7043cc3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000436/REPORT.enc.json) |
| [`BBH-2026-3-000437`](../../../findings/BBH-2026-3-000437/REPORT.md) | `S3` Low | `reported_private` | `cbabb54e621bc73f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000437/REPORT.enc.json) |
| [`BBH-2026-3-000438`](../../../findings/BBH-2026-3-000438/REPORT.md) | `S3` Low | **Fixed** ([`PR #247`](https://github.com/nockchain/nockchain/pull/247) · [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) | `e49649a8f58682a6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000438/REPORT.enc.json) |
| [`BBH-2026-3-000439`](../../../findings/BBH-2026-3-000439/REPORT.md) | `S3` Low | `reported_private` | `ac0b375a6a9e220c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000439/REPORT.enc.json) |
| [`BBH-2026-3-000440`](../../../findings/BBH-2026-3-000440/REPORT.md) | `S3` Low | `reported_private` | `f34e409ea27b047b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000440/REPORT.enc.json) |
| [`BBH-2026-3-000441`](../../../findings/BBH-2026-3-000441/REPORT.md) | `S3` Low | `reported_private` | `aa9f4e22385dac11...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000441/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```

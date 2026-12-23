# aleo-labs-protocol/snarkOS — Sealed Proof-of-Audit Index (`ALEO-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `aleo-labs-protocol/snarkOS` (`v5.1.1`, pinned commit `6333e04110ea2b53eb13736abc62d1f9803aaacc`). All **28 verified findings** (`0 S0`, `10 S1`, `13 S2`, `5 S3`, `0 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`ALEO-2026`** (fingerprint `SHA-256`: `13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [aleo-labs-protocol/snarkOS](https://github.com/aleo-labs-protocol/snarkOS) |
| **Pinned Commit** | `6333e04110ea2b53eb13736abc62d1f9803aaacc` (`v5.1.1`) |
| **Protocol Architecture** | Zero-Knowledge L1 PoS/BFT (Narwhal-Bullshark / snarkVM, Rust) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4g8c-5prg-m8qg](https://github.com/aleo-labs-protocol/snarkOS/security/advisories/GHSA-4g8c-5prg-m8qg)) |
| **Embargo Window** | 6 months — Encrypted (`ALEO-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **28** (`0 S0` · `10 S1` · `13 S2` · `5 S3` · `0 S4` — **all sealed**) |

## Sealed Findings Index (`ALEO-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-000673`](../../../findings/BBH-2026-1-000673/REPORT.md) | `S1` High | `reported_private` | `f7133bb635143474...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000673/REPORT.enc.json) |
| [`BBH-2026-1-000674`](../../../findings/BBH-2026-1-000674/REPORT.md) | `S1` High | `reported_private` | `cb3180fd4d9c7b94...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000674/REPORT.enc.json) |
| [`BBH-2026-1-000675`](../../../findings/BBH-2026-1-000675/REPORT.md) | `S1` High | `reported_private` | `c190a9ac1ea2c29e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000675/REPORT.enc.json) |
| [`BBH-2026-1-000676`](../../../findings/BBH-2026-1-000676/REPORT.md) | `S1` High | `reported_private` | `176457d17961398d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000676/REPORT.enc.json) |
| [`BBH-2026-1-000677`](../../../findings/BBH-2026-1-000677/REPORT.md) | `S1` High | `reported_private` | `c39225781d03bc59...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000677/REPORT.enc.json) |
| [`BBH-2026-1-000678`](../../../findings/BBH-2026-1-000678/REPORT.md) | `S1` High | `reported_private` | `1e44b3b4600fe1b6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000678/REPORT.enc.json) |
| [`BBH-2026-1-000679`](../../../findings/BBH-2026-1-000679/REPORT.md) | `S1` High | `reported_private` | `df7a818ee89c6037...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000679/REPORT.enc.json) |
| [`BBH-2026-1-000680`](../../../findings/BBH-2026-1-000680/REPORT.md) | `S1` High | `reported_private` | `97999ef9998fc155...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000680/REPORT.enc.json) |
| [`BBH-2026-1-000681`](../../../findings/BBH-2026-1-000681/REPORT.md) | `S1` High | `reported_private` | `3eaa6e751d9f2940...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000681/REPORT.enc.json) |
| [`BBH-2026-1-000682`](../../../findings/BBH-2026-1-000682/REPORT.md) | `S1` High | `reported_private` | `402a4d12f656122e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000682/REPORT.enc.json) |
| [`BBH-2026-2-000683`](../../../findings/BBH-2026-2-000683/REPORT.md) | `S2` Medium | `reported_private` | `87401eb030adff46...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000683/REPORT.enc.json) |
| [`BBH-2026-2-000684`](../../../findings/BBH-2026-2-000684/REPORT.md) | `S2` Medium | `reported_private` | `f1568dc637faf395...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000684/REPORT.enc.json) |
| [`BBH-2026-2-000685`](../../../findings/BBH-2026-2-000685/REPORT.md) | `S2` Medium | `reported_private` | `6df88adf044b9e9a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000685/REPORT.enc.json) |
| [`BBH-2026-2-000686`](../../../findings/BBH-2026-2-000686/REPORT.md) | `S2` Medium | `reported_private` | `73997aa435b0370f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000686/REPORT.enc.json) |
| [`BBH-2026-2-000687`](../../../findings/BBH-2026-2-000687/REPORT.md) | `S2` Medium | `reported_private` | `1b27bd0fdd5a02de...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000687/REPORT.enc.json) |
| [`BBH-2026-2-000688`](../../../findings/BBH-2026-2-000688/REPORT.md) | `S2` Medium | `reported_private` | `e9145081866b80ae...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000688/REPORT.enc.json) |
| [`BBH-2026-2-000689`](../../../findings/BBH-2026-2-000689/REPORT.md) | `S2` Medium | `reported_private` | `ee1b904d6e34d258...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000689/REPORT.enc.json) |
| [`BBH-2026-2-000690`](../../../findings/BBH-2026-2-000690/REPORT.md) | `S2` Medium | `reported_private` | `3f3fa19d32d92af0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000690/REPORT.enc.json) |
| [`BBH-2026-2-000691`](../../../findings/BBH-2026-2-000691/REPORT.md) | `S2` Medium | `reported_private` | `ae18901c0f93caae...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000691/REPORT.enc.json) |
| [`BBH-2026-2-000692`](../../../findings/BBH-2026-2-000692/REPORT.md) | `S2` Medium | `reported_private` | `153f706cefa4f4a3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000692/REPORT.enc.json) |
| [`BBH-2026-2-000693`](../../../findings/BBH-2026-2-000693/REPORT.md) | `S2` Medium | `reported_private` | `9c9e02b01d3d1fd6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000693/REPORT.enc.json) |
| [`BBH-2026-2-000694`](../../../findings/BBH-2026-2-000694/REPORT.md) | `S2` Medium | `reported_private` | `8fa3844808e9ecca...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000694/REPORT.enc.json) |
| [`BBH-2026-2-000695`](../../../findings/BBH-2026-2-000695/REPORT.md) | `S2` Medium | `reported_private` | `b23fb1cdcbcbbdf1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000695/REPORT.enc.json) |
| [`BBH-2026-3-000696`](../../../findings/BBH-2026-3-000696/REPORT.md) | `S3` Low | `reported_private` | `2269416807d4849f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000696/REPORT.enc.json) |
| [`BBH-2026-3-000697`](../../../findings/BBH-2026-3-000697/REPORT.md) | `S3` Low | `reported_private` | `f0441c1681362e4d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000697/REPORT.enc.json) |
| [`BBH-2026-3-000698`](../../../findings/BBH-2026-3-000698/REPORT.md) | `S3` Low | `reported_private` | `3e53ee98a4c3fb3c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000698/REPORT.enc.json) |
| [`BBH-2026-3-000699`](../../../findings/BBH-2026-3-000699/REPORT.md) | `S3` Low | `reported_private` | `133ca097ab7aadf3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000699/REPORT.enc.json) |
| [`BBH-2026-3-000700`](../../../findings/BBH-2026-3-000700/REPORT.md) | `S3` Low | `reported_private` | `e9a8f7091b9384a4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000700/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```

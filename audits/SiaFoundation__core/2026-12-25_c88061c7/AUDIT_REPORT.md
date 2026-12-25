# SiaFoundation/core — Sealed Proof-of-Audit Index (`SC-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L6 active; L7–L8 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `SiaFoundation/core` (`v2 (core + coreutils)` @ `c88061c7db72b7ff6977dc2e4707394105991411`; 12/12 offline Go tests and Lean 4.37.1 BLAKE2b PoW theorem passed). All **12 verified findings** (`2 S0` · `6 S1` · `4 S2`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`SC-2026`** (fingerprint `SHA-256`: `38d1b6bbd494e44a4c3aca77addeee888b4945f72f13c8a93f6d21349ca65201`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [SiaFoundation/core](https://github.com/SiaFoundation/core) |
| **Pinned Commit** | `c88061c7db72b7ff6977dc2e4707394105991411` (`v2 (core + coreutils)`) |
| **Protocol Architecture** | Decentralized Storage PoW L1 (BLAKE2b / Oak DAA / V2 File Contracts / RHP4, Go) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`SC-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **12** (`2 S0` · `6 S1` · `4 S2` — **all sealed**) |

## Sealed Findings Index (`SC-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001094`](../../../findings/BBH-2026-0-001094/REPORT.md) | `S0` Critical | `reported_private` | `b185b3280500bc2e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001094/REPORT.enc.json) |
| [`BBH-2026-0-001095`](../../../findings/BBH-2026-0-001095/REPORT.md) | `S0` Critical | `reported_private` | `507e9002aa415310...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001095/REPORT.enc.json) |
| [`BBH-2026-1-001096`](../../../findings/BBH-2026-1-001096/REPORT.md) | `S1` High | `reported_private` | `6db6e09cfffe0f9a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001096/REPORT.enc.json) |
| [`BBH-2026-1-001097`](../../../findings/BBH-2026-1-001097/REPORT.md) | `S1` High | `reported_private` | `2f4a19db29b9e29d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001097/REPORT.enc.json) |
| [`BBH-2026-1-001098`](../../../findings/BBH-2026-1-001098/REPORT.md) | `S1` High | `reported_private` | `69f658fec05d5d65...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001098/REPORT.enc.json) |
| [`BBH-2026-1-001099`](../../../findings/BBH-2026-1-001099/REPORT.md) | `S1` High | `reported_private` | `b6b3d1be3cd1dfae...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001099/REPORT.enc.json) |
| [`BBH-2026-1-001100`](../../../findings/BBH-2026-1-001100/REPORT.md) | `S1` High | `reported_private` | `17662f0271939bb9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001100/REPORT.enc.json) |
| [`BBH-2026-1-001101`](../../../findings/BBH-2026-1-001101/REPORT.md) | `S1` High | `reported_private` | `5c217d57cc1b5000...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001101/REPORT.enc.json) |
| [`BBH-2026-2-001102`](../../../findings/BBH-2026-2-001102/REPORT.md) | `S2` Medium | `reported_private` | `f952e6bca64ff1f0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001102/REPORT.enc.json) |
| [`BBH-2026-2-001103`](../../../findings/BBH-2026-2-001103/REPORT.md) | `S2` Medium | `reported_private` | `73716636898a735d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001103/REPORT.enc.json) |
| [`BBH-2026-2-001104`](../../../findings/BBH-2026-2-001104/REPORT.md) | `S2` Medium | `reported_private` | `058cddf633fec7e6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001104/REPORT.enc.json) |
| [`BBH-2026-2-001105`](../../../findings/BBH-2026-2-001105/REPORT.md) | `S2` Medium | `reported_private` | `a080993e5995eec5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001105/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id SC-2026 --key-hex <256-hex-char-SC-2026-key> --write
```

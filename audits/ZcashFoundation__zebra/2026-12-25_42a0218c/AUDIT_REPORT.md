# ZcashFoundation/zebra — Sealed Proof-of-Audit Index (`ZEC-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L6 + L8 active; L7 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `ZcashFoundation/zebra` (`main (NU6.1–NU8)` @ `42a0218c6989c665aa28cce9c634e9777cbb8bc8`; 7/7 offline Rust cargo tests and Lean 4.37.1 Equihash PoW theorem passed). All **4 verified findings** (`2 S1` · `1 S2` · `1 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`ZEC-2026`** (fingerprint `SHA-256`: `f97e79e5e89b09adaa4b790f78049aa0f833976bc7d4b853dc644f4bb9d5c290`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [ZcashFoundation/zebra](https://github.com/ZcashFoundation/zebra) |
| **Pinned Commit** | `42a0218c6989c665aa28cce9c634e9777cbb8bc8` (`main (NU6.1–NU8)`) |
| **Protocol Architecture** | Privacy PoW L1 (Equihash 200,9 / Digishield v3 / Sapling & Orchard Halo2, Rust) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`ZEC-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **4** (`2 S1` · `1 S2` · `1 S3` — **all sealed**) |

## Sealed Findings Index (`ZEC-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-001061`](../../../findings/BBH-2026-1-001061/REPORT.md) | `S1` High | `reported_private` | `db3d15febfe213c6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001061/REPORT.enc.json) |
| [`BBH-2026-1-001062`](../../../findings/BBH-2026-1-001062/REPORT.md) | `S1` High | `reported_private` | `91378478892b7667...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001062/REPORT.enc.json) |
| [`BBH-2026-2-001063`](../../../findings/BBH-2026-2-001063/REPORT.md) | `S2` Medium | `reported_private` | `6990c4ccb9ade696...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001063/REPORT.enc.json) |
| [`BBH-2026-3-001064`](../../../findings/BBH-2026-3-001064/REPORT.md) | `S3` Low | `reported_private` | `b290624c7c9fcd92...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001064/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id ZEC-2026 --key-hex <256-hex-char-ZEC-2026-key> --write
```

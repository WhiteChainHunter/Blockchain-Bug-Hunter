# etclabscore/core-geth — Sealed Proof-of-Audit Index (`ETC-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L6 active; L7–L8 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `etclabscore/core-geth` (`v1.12.24-unstable (Spiral)` @ `3d6f5039a58c6176d91ffff0c93f6d19a18752ec`; 5/5 offline Go tests and Lean 4.37.1 ETCHash PoW theorem passed). All **5 verified findings** (`2 S1` · `3 S2`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`ETC-2026`** (fingerprint `SHA-256`: `265593fad21f5c22c075c3080b2019fd00637fbf0efe1634b3e9655b3c35c023`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [etclabscore/core-geth](https://github.com/etclabscore/core-geth) |
| **Pinned Commit** | `3d6f5039a58c6176d91ffff0c93f6d19a18752ec` (`v1.12.24-unstable (Spiral)`) |
| **Protocol Architecture** | EVM PoW L1 (ETCHash ECIP-1099 / ECIP-1017 Monetary Policy, Go) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`ETC-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **5** (`2 S1` · `3 S2` — **all sealed**) |

## Sealed Findings Index (`ETC-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-001065`](../../../findings/BBH-2026-1-001065/REPORT.md) | `S1` High | `reported_private` | `c93e2c0cb9484352...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001065/REPORT.enc.json) |
| [`BBH-2026-1-001066`](../../../findings/BBH-2026-1-001066/REPORT.md) | `S1` High | `reported_private` | `5fa8479c4c63fc1a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001066/REPORT.enc.json) |
| [`BBH-2026-2-001067`](../../../findings/BBH-2026-2-001067/REPORT.md) | `S2` Medium | `reported_private` | `4ac4404a31301ee8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001067/REPORT.enc.json) |
| [`BBH-2026-2-001068`](../../../findings/BBH-2026-2-001068/REPORT.md) | `S2` Medium | `reported_private` | `cee25821b5d2cfa9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001068/REPORT.enc.json) |
| [`BBH-2026-2-001069`](../../../findings/BBH-2026-2-001069/REPORT.md) | `S2` Medium | `reported_private` | `1a16305b1def33fa...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001069/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id ETC-2026 --key-hex <256-hex-char-ETC-2026-key> --write
```

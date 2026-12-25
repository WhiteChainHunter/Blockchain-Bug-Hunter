# decred/dcrd — Sealed Proof-of-Audit Index (`DCR-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L6 active; L7–L8 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `decred/dcrd` (`v2.1.x` @ `fb1f4b708dc40e67070aef3dcc0008c31491e8a3`; 5/5 offline Go tests and Lean 4.37.1 BLAKE3 PoW theorem passed). All **5 verified findings** (`3 S1` · `2 S2`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`DCR-2026`** (fingerprint `SHA-256`: `5a3ac0a133521b43ee3fbf73ccf3a368d6bd7466427a9359394759df99cdc4b2`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [decred/dcrd](https://github.com/decred/dcrd) |
| **Pinned Commit** | `fb1f4b708dc40e67070aef3dcc0008c31491e8a3` (`v2.1.x`) |
| **Protocol Architecture** | Hybrid PoW + PoS L1 (BLAKE3 PoW / Ticket Voting / CoinShuffle++ MixPool, Go) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`DCR-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **5** (`3 S1` · `2 S2` — **all sealed**) |

## Sealed Findings Index (`DCR-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-001075`](../../../findings/BBH-2026-1-001075/REPORT.md) | `S1` High | `reported_private` | `a667e21ad13133cd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001075/REPORT.enc.json) |
| [`BBH-2026-1-001076`](../../../findings/BBH-2026-1-001076/REPORT.md) | `S1` High | `reported_private` | `2324950ef85e59f6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001076/REPORT.enc.json) |
| [`BBH-2026-1-001077`](../../../findings/BBH-2026-1-001077/REPORT.md) | `S1` High | `reported_private` | `07cbd718c72c54f9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001077/REPORT.enc.json) |
| [`BBH-2026-2-001078`](../../../findings/BBH-2026-2-001078/REPORT.md) | `S2` Medium | `reported_private` | `a9f77a96ca3cfade...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001078/REPORT.enc.json) |
| [`BBH-2026-2-001079`](../../../findings/BBH-2026-2-001079/REPORT.md) | `S2` Medium | `reported_private` | `2da898e9aad06337...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001079/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id DCR-2026 --key-hex <256-hex-char-DCR-2026-key> --write
```

# sei-protocol/sei-chain — Sealed Proof-of-Audit Index (`SEI-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `sei-protocol/sei-chain` (`v6.8.0`, pinned commit `ffdd5766e480d13aaf436ea5353cd756c8dec49a`). All **18 verified findings** (`0 S0`, `4 S1`, `8 S2`, `6 S3`, `0 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`SEI-2026`** (fingerprint `SHA-256`: `0b0b0433d03f5acde15e669e2040b2e2671ac32d78a38befaa5ba7fccacebdb4`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [sei-protocol/sei-chain](https://github.com/sei-protocol/sei-chain) |
| **Pinned Commit** | `ffdd5766e480d13aaf436ea5353cd756c8dec49a` (`v6.8.0`) |
| **Protocol Architecture** | Parallelized EVM + Cosmos SDK L1 (Twin-Turbo / Giga Executor / SeiDB, Go) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 6 months — Encrypted (`SEI-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **18** (`0 S0` · `4 S1` · `8 S2` · `6 S3` · `0 S4` — **all sealed**) |

## Sealed Findings Index (`SEI-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-000587`](../../../findings/BBH-2026-1-000587/REPORT.md) | `S1` High | `reported_private` | `8984fcd574c55a03...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000587/REPORT.enc.json) |
| [`BBH-2026-1-000588`](../../../findings/BBH-2026-1-000588/REPORT.md) | `S1` High | `reported_private` | `21cb6022bb853fca...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000588/REPORT.enc.json) |
| [`BBH-2026-1-000589`](../../../findings/BBH-2026-1-000589/REPORT.md) | `S1` High | `reported_private` | `a21c987e44e3856d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000589/REPORT.enc.json) |
| [`BBH-2026-1-000590`](../../../findings/BBH-2026-1-000590/REPORT.md) | `S1` High | `reported_private` | `d16075ee68894475...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000590/REPORT.enc.json) |
| [`BBH-2026-2-000591`](../../../findings/BBH-2026-2-000591/REPORT.md) | `S2` Medium | `reported_private` | `d055848eb78e1769...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000591/REPORT.enc.json) |
| [`BBH-2026-2-000592`](../../../findings/BBH-2026-2-000592/REPORT.md) | `S2` Medium | `reported_private` | `6a87ad9ff16e6060...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000592/REPORT.enc.json) |
| [`BBH-2026-2-000593`](../../../findings/BBH-2026-2-000593/REPORT.md) | `S2` Medium | `reported_private` | `892f72bfa23e3b60...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000593/REPORT.enc.json) |
| [`BBH-2026-2-000594`](../../../findings/BBH-2026-2-000594/REPORT.md) | `S2` Medium | `reported_private` | `628044fa44bd478c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000594/REPORT.enc.json) |
| [`BBH-2026-2-000595`](../../../findings/BBH-2026-2-000595/REPORT.md) | `S2` Medium | `reported_private` | `36182c74845304f1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000595/REPORT.enc.json) |
| [`BBH-2026-2-000596`](../../../findings/BBH-2026-2-000596/REPORT.md) | `S2` Medium | `reported_private` | `615945bacfb60e55...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000596/REPORT.enc.json) |
| [`BBH-2026-2-000597`](../../../findings/BBH-2026-2-000597/REPORT.md) | `S2` Medium | `reported_private` | `043e0b486e2668a1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000597/REPORT.enc.json) |
| [`BBH-2026-2-000598`](../../../findings/BBH-2026-2-000598/REPORT.md) | `S2` Medium | `reported_private` | `b85dd15f2878b79b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000598/REPORT.enc.json) |
| [`BBH-2026-3-000599`](../../../findings/BBH-2026-3-000599/REPORT.md) | `S3` Low | `reported_private` | `6081cbfdce10f861...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000599/REPORT.enc.json) |
| [`BBH-2026-3-000600`](../../../findings/BBH-2026-3-000600/REPORT.md) | `S3` Low | `reported_private` | `f3462e8039ae5280...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000600/REPORT.enc.json) |
| [`BBH-2026-3-000601`](../../../findings/BBH-2026-3-000601/REPORT.md) | `S3` Low | `reported_private` | `5b18b71ba31cb38f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000601/REPORT.enc.json) |
| [`BBH-2026-3-000602`](../../../findings/BBH-2026-3-000602/REPORT.md) | `S3` Low | `reported_private` | `311c0c929833a8f4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000602/REPORT.enc.json) |
| [`BBH-2026-3-000603`](../../../findings/BBH-2026-3-000603/REPORT.md) | `S3` Low | `reported_private` | `d5d145df4ad0dcbb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000603/REPORT.enc.json) |
| [`BBH-2026-3-000604`](../../../findings/BBH-2026-3-000604/REPORT.md) | `S3` Low | `reported_private` | `ec7fa72992aeae7a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000604/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id SEI-2026 --key-hex <256-hex-char-SEI-2026-key> --write
```

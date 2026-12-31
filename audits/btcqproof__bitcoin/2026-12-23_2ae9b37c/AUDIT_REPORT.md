# btcqproof/bitcoin — Sealed Proof-of-Audit Index (`BTCQ-2026`)

> **Time-Locked Proof-of-Audit (15-Day Embargo Until `2027-01-07`)**: Purely defensive white-box security audit of `btcqproof/bitcoin` (`btcq`, pinned commit `2ae9b37caaf8403f2c696f801a34d55f92fc02a8`). All **15 verified findings** (`0 S0`, `3 S1`, `3 S2`, `7 S3`, `2 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`BTCQ-2026`** (fingerprint `SHA-256`: `8323978ab1928f43ecdc58d3f8bedfff48dbd6b9231de2888b25d2e1bbf9650a`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [btcqproof/bitcoin](https://github.com/btcqproof/bitcoin) |
| **Pinned Commit** | `2ae9b37caaf8403f2c696f801a34d55f92fc02a8` (`btcq`) |
| **Protocol Architecture** | Post-Quantum Bitcoin Core Fork PoW L1 (SHA-256d + AuxPoW + ASERT / ML-DSA-65 P2MLDSA & P2QSH, C++) |
| **Audit Date** | `2026-12-23` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 15 days — Encrypted (`BTCQ-2026`), scheduled unlock **`2027-01-07`** |
| **Remediation Status** | **4 Fixed** (`BBH-2026-1-000785`, `BBH-2026-3-000792` in [`cd950e23`](https://github.com/btcqproof/bitcoin/commit/cd950e23f9e951e6511af504fb0777c0b6a47992) / [`mainnet-20261226`](https://github.com/btcqproof/bitcoin/releases/tag/mainnet-20261226); `BBH-2026-2-000787`, `BBH-2026-3-000790` on `2026-12-30` in [`562ed653`](https://github.com/btcqproof/bitcoin/commit/562ed6539c9ebefd0e8540a00dfb0e3b8de579d1)) and **2 Partially Mitigated** (`BBH-2026-1-000784`, `BBH-2026-4-000796` across `cd950e23` & `562ed653`); 9 findings remain open and all 15 dossiers stay sealed until `2027-01-07` |
| **Total Verified Findings** | **15** (`0 S0` · `3 S1` · `3 S2` · `7 S3` · `2 S4` — **all sealed**) |

## Sealed Findings Index (`BTCQ-2026` · Unlockable `2027-01-07`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-000783`](../../../findings/BBH-2026-1-000783/REPORT.md) | `S1` High | `reported_private` | `81b06d295764da8b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000783/REPORT.enc.json) |
| [`BBH-2026-1-000784`](../../../findings/BBH-2026-1-000784/REPORT.md) | `S1` High | `acknowledged` (partial `cd950e23`/`562ed653`) | `2e2661dd249aa0f0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000784/REPORT.enc.json) |
| [`BBH-2026-1-000785`](../../../findings/BBH-2026-1-000785/REPORT.md) | `S1` High | `fixed` (`cd950e23`) | `a855fdfe242fb92f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000785/REPORT.enc.json) |
| [`BBH-2026-2-000786`](../../../findings/BBH-2026-2-000786/REPORT.md) | `S2` Medium | `reported_private` | `b0f7214e735834c3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000786/REPORT.enc.json) |
| [`BBH-2026-2-000787`](../../../findings/BBH-2026-2-000787/REPORT.md) | `S2` Medium | `fixed` (`562ed653`) | `af948ba232e1cf03...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000787/REPORT.enc.json) |
| [`BBH-2026-2-000788`](../../../findings/BBH-2026-2-000788/REPORT.md) | `S2` Medium | `reported_private` | `40771b8d2e7ebe63...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000788/REPORT.enc.json) |
| [`BBH-2026-3-000789`](../../../findings/BBH-2026-3-000789/REPORT.md) | `S3` Low | `reported_private` | `50c8a801d158b99c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000789/REPORT.enc.json) |
| [`BBH-2026-3-000790`](../../../findings/BBH-2026-3-000790/REPORT.md) | `S3` Low | `fixed` (`562ed653`) | `d6057c4f0829bd45...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000790/REPORT.enc.json) |
| [`BBH-2026-3-000791`](../../../findings/BBH-2026-3-000791/REPORT.md) | `S3` Low | `reported_private` | `5272956fd5408f0b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000791/REPORT.enc.json) |
| [`BBH-2026-3-000792`](../../../findings/BBH-2026-3-000792/REPORT.md) | `S3` Low | `fixed` (`cd950e23`) | `fe8d0466b87c3eef...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000792/REPORT.enc.json) |
| [`BBH-2026-3-000793`](../../../findings/BBH-2026-3-000793/REPORT.md) | `S3` Low | `reported_private` | `0d9daea43eff4705...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000793/REPORT.enc.json) |
| [`BBH-2026-3-000794`](../../../findings/BBH-2026-3-000794/REPORT.md) | `S3` Low | `reported_private` | `1cf5579d3c18fd43...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000794/REPORT.enc.json) |
| [`BBH-2026-3-000795`](../../../findings/BBH-2026-3-000795/REPORT.md) | `S3` Low | `reported_private` | `89f2e30e210999d2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000795/REPORT.enc.json) |
| [`BBH-2026-4-000796`](../../../findings/BBH-2026-4-000796/REPORT.md) | `S4` Info | `acknowledged` (partial `cd950e23`/`562ed653`) | `c0c274d7e0112d6e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000796/REPORT.enc.json) |
| [`BBH-2026-4-000797`](../../../findings/BBH-2026-4-000797/REPORT.md) | `S4` Info | `reported_private` | `eaef758c15e9190b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000797/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```

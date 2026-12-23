# stacks-network/stacks-core — Sealed Proof-of-Audit Index (`STX-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `stacks-network/stacks-core` (`4.1.1`, pinned commit `6f78a6186f997907378635b08e53c145f8117b01`). All **25 verified findings** (`1 S0`, `6 S1`, `9 S2`, `7 S3`, `2 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`STX-2026`** (fingerprint `SHA-256`: `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Protocol Architecture** | Bitcoin L2 / PoX-5 Nakamoto Consensus / Clarity VM (Rust) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 6 months — Encrypted (`STX-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **25** (`1 S0` · `6 S1` · `9 S2` · `7 S3` · `2 S4` — **all sealed**) |

## Sealed Findings Index (`STX-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000504`](../../../findings/BBH-2026-0-000504/REPORT.md) | `S0` Critical | `reported_private` | `57e5686e43671957...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000504/REPORT.enc.json) |
| [`BBH-2026-1-000505`](../../../findings/BBH-2026-1-000505/REPORT.md) | `S1` High | `reported_private` | `b8430b0434a3d8e8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000505/REPORT.enc.json) |
| [`BBH-2026-1-000506`](../../../findings/BBH-2026-1-000506/REPORT.md) | `S1` High | `reported_private` | `3c4d2e78b673ee41...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000506/REPORT.enc.json) |
| [`BBH-2026-1-000507`](../../../findings/BBH-2026-1-000507/REPORT.md) | `S1` High | `reported_private` | `6cedfc7b321f25dd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000507/REPORT.enc.json) |
| [`BBH-2026-1-000508`](../../../findings/BBH-2026-1-000508/REPORT.md) | `S1` High | `reported_private` | `b7fc8c4209bcbf6a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000508/REPORT.enc.json) |
| [`BBH-2026-1-000509`](../../../findings/BBH-2026-1-000509/REPORT.md) | `S1` High | `reported_private` | `4c774fd3a57dc388...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000509/REPORT.enc.json) |
| [`BBH-2026-1-000510`](../../../findings/BBH-2026-1-000510/REPORT.md) | `S1` High | `reported_private` | `97043402164dc559...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000510/REPORT.enc.json) |
| [`BBH-2026-2-000511`](../../../findings/BBH-2026-2-000511/REPORT.md) | `S2` Medium | `reported_private` | `a76a9a79b705a0b8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000511/REPORT.enc.json) |
| [`BBH-2026-2-000512`](../../../findings/BBH-2026-2-000512/REPORT.md) | `S2` Medium | `reported_private` | `31c9a669e4f61e21...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000512/REPORT.enc.json) |
| [`BBH-2026-2-000513`](../../../findings/BBH-2026-2-000513/REPORT.md) | `S2` Medium | `reported_private` | `96a306e17f043532...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000513/REPORT.enc.json) |
| [`BBH-2026-2-000514`](../../../findings/BBH-2026-2-000514/REPORT.md) | `S2` Medium | `reported_private` | `bb0b38fc57bcac6b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000514/REPORT.enc.json) |
| [`BBH-2026-2-000515`](../../../findings/BBH-2026-2-000515/REPORT.md) | `S2` Medium | `reported_private` | `62caa46d960c7b8e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000515/REPORT.enc.json) |
| [`BBH-2026-2-000516`](../../../findings/BBH-2026-2-000516/REPORT.md) | `S2` Medium | `reported_private` | `d8653f6206a1f52f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000516/REPORT.enc.json) |
| [`BBH-2026-2-000517`](../../../findings/BBH-2026-2-000517/REPORT.md) | `S2` Medium | `reported_private` | `f4e8ab963c6ee5f7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000517/REPORT.enc.json) |
| [`BBH-2026-2-000518`](../../../findings/BBH-2026-2-000518/REPORT.md) | `S2` Medium | `reported_private` | `31e9ead5b63f107c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000518/REPORT.enc.json) |
| [`BBH-2026-2-000519`](../../../findings/BBH-2026-2-000519/REPORT.md) | `S2` Medium | `reported_private` | `5b58972072c415de...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000519/REPORT.enc.json) |
| [`BBH-2026-3-000520`](../../../findings/BBH-2026-3-000520/REPORT.md) | `S3` Low | `reported_private` | `69db5eab27cd38a5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000520/REPORT.enc.json) |
| [`BBH-2026-3-000521`](../../../findings/BBH-2026-3-000521/REPORT.md) | `S3` Low | `reported_private` | `8f6f49dac60f5d3e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000521/REPORT.enc.json) |
| [`BBH-2026-3-000522`](../../../findings/BBH-2026-3-000522/REPORT.md) | `S3` Low | `reported_private` | `21f7e47697537b34...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000522/REPORT.enc.json) |
| [`BBH-2026-3-000523`](../../../findings/BBH-2026-3-000523/REPORT.md) | `S3` Low | `reported_private` | `1c6545b26a28d4e9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000523/REPORT.enc.json) |
| [`BBH-2026-3-000524`](../../../findings/BBH-2026-3-000524/REPORT.md) | `S3` Low | `reported_private` | `8d0bca3b8d7e933d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000524/REPORT.enc.json) |
| [`BBH-2026-3-000525`](../../../findings/BBH-2026-3-000525/REPORT.md) | `S3` Low | `reported_private` | `40669da32a996747...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000525/REPORT.enc.json) |
| [`BBH-2026-3-000526`](../../../findings/BBH-2026-3-000526/REPORT.md) | `S3` Low | `reported_private` | `a8d3ee3a1cce3268...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000526/REPORT.enc.json) |
| [`BBH-2026-4-000527`](../../../findings/BBH-2026-4-000527/REPORT.md) | `S4` Info | `reported_private` | `3d73e77f30194496...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000527/REPORT.enc.json) |
| [`BBH-2026-4-000528`](../../../findings/BBH-2026-4-000528/REPORT.md) | `S4` Info | `reported_private` | `9ffd99485d01737d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000528/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```

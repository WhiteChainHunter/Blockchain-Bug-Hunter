# berachain/beacon-kit — Sealed Proof-of-Audit Index (`BERA-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `berachain/beacon-kit` (`v1.5.2`, pinned commit `bde089a0331ea00af859361451ad950b93d4bbdd`). All **21 verified findings** (`0 S0`, `0 S1`, `10 S2`, `8 S3`, `3 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`BERA-2026`** (fingerprint `SHA-256`: `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Protocol Architecture** | Proof-of-Liquidity EVM + CometBFT Modular Consensus L1 (BeaconKit, Go) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 6 months — Encrypted (`BERA-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **21** (`0 S0` · `0 S1` · `10 S2` · `8 S3` · `3 S4` — **all sealed**) |

## Sealed Findings Index (`BERA-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-2-000652`](../../../findings/BBH-2026-2-000652/REPORT.md) | `S2` Medium | `reported_private` | `3cba438c0ee1931a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000652/REPORT.enc.json) |
| [`BBH-2026-2-000653`](../../../findings/BBH-2026-2-000653/REPORT.md) | `S2` Medium | `reported_private` | `0a31c01cc18eebe1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000653/REPORT.enc.json) |
| [`BBH-2026-2-000654`](../../../findings/BBH-2026-2-000654/REPORT.md) | `S2` Medium | `reported_private` | `ab4c2aae60ac734a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000654/REPORT.enc.json) |
| [`BBH-2026-2-000655`](../../../findings/BBH-2026-2-000655/REPORT.md) | `S2` Medium | `reported_private` | `e62e2ae0fda25a30...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000655/REPORT.enc.json) |
| [`BBH-2026-2-000656`](../../../findings/BBH-2026-2-000656/REPORT.md) | `S2` Medium | `reported_private` | `af09058290cd02fc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000656/REPORT.enc.json) |
| [`BBH-2026-2-000657`](../../../findings/BBH-2026-2-000657/REPORT.md) | `S2` Medium | `reported_private` | `bd2890bafd570820...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000657/REPORT.enc.json) |
| [`BBH-2026-2-000658`](../../../findings/BBH-2026-2-000658/REPORT.md) | `S2` Medium | `reported_private` | `8831eced280f9dc2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000658/REPORT.enc.json) |
| [`BBH-2026-2-000659`](../../../findings/BBH-2026-2-000659/REPORT.md) | `S2` Medium | `reported_private` | `9b23cfa667a0579f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000659/REPORT.enc.json) |
| [`BBH-2026-2-000660`](../../../findings/BBH-2026-2-000660/REPORT.md) | `S2` Medium | `reported_private` | `9ab3e4627f30efa8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000660/REPORT.enc.json) |
| [`BBH-2026-2-000661`](../../../findings/BBH-2026-2-000661/REPORT.md) | `S2` Medium | `reported_private` | `26b00c87988cabd0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000661/REPORT.enc.json) |
| [`BBH-2026-3-000662`](../../../findings/BBH-2026-3-000662/REPORT.md) | `S3` Low | `reported_private` | `439b09b379b0d7ea...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000662/REPORT.enc.json) |
| [`BBH-2026-3-000663`](../../../findings/BBH-2026-3-000663/REPORT.md) | `S3` Low | `reported_private` | `39bd948e138008f9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000663/REPORT.enc.json) |
| [`BBH-2026-3-000664`](../../../findings/BBH-2026-3-000664/REPORT.md) | `S3` Low | `reported_private` | `7501ac8c115da9a6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000664/REPORT.enc.json) |
| [`BBH-2026-3-000665`](../../../findings/BBH-2026-3-000665/REPORT.md) | `S3` Low | `reported_private` | `4011c0c4653a242c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000665/REPORT.enc.json) |
| [`BBH-2026-3-000666`](../../../findings/BBH-2026-3-000666/REPORT.md) | `S3` Low | `reported_private` | `ef926a4ba2bb3148...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000666/REPORT.enc.json) |
| [`BBH-2026-3-000667`](../../../findings/BBH-2026-3-000667/REPORT.md) | `S3` Low | `reported_private` | `ec26bf35eeb7546a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000667/REPORT.enc.json) |
| [`BBH-2026-3-000668`](../../../findings/BBH-2026-3-000668/REPORT.md) | `S3` Low | `reported_private` | `30f6eaf0bc3ff0ab...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000668/REPORT.enc.json) |
| [`BBH-2026-3-000669`](../../../findings/BBH-2026-3-000669/REPORT.md) | `S3` Low | `reported_private` | `2e396ccfc5fed9f9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000669/REPORT.enc.json) |
| [`BBH-2026-4-000670`](../../../findings/BBH-2026-4-000670/REPORT.md) | `S4` Info | `reported_private` | `d90b5b8a41f3f16c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000670/REPORT.enc.json) |
| [`BBH-2026-4-000671`](../../../findings/BBH-2026-4-000671/REPORT.md) | `S4` Info | `reported_private` | `c98f6915466aa7d9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000671/REPORT.enc.json) |
| [`BBH-2026-4-000672`](../../../findings/BBH-2026-4-000672/REPORT.md) | `S4` Info | `reported_private` | `b834f287460f703f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000672/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```

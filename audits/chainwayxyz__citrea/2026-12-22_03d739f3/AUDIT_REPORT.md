# chainwayxyz/citrea — Sealed Proof-of-Audit Index (`CIT-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `chainwayxyz/citrea` (`v3.1.0`, pinned commit `03d739f3e3c139a1808521a8ffad6d900b184abe`). All **17 verified findings** (`0 S0`, `1 S1`, `7 S2`, `8 S3`, `1 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`CIT-2026`** (fingerprint `SHA-256`: `96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) |
| **Pinned Commit** | `03d739f3e3c139a1808521a8ffad6d900b184abe` (`v3.1.0`) |
| **Protocol Architecture** | Bitcoin ZK Rollup / Sovereign SDK EVM (RISC0 / Clementine Bridge, Rust & Solidity) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 6 months — Encrypted (`CIT-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **17** (`0 S0` · `1 S1` · `7 S2` · `8 S3` · `1 S4` — **all sealed**) |

## Sealed Findings Index (`CIT-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-000622`](../../../findings/BBH-2026-1-000622/REPORT.md) | `S1` High | `reported_private` | `b6e5ae2c3c17c76e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000622/REPORT.enc.json) |
| [`BBH-2026-2-000623`](../../../findings/BBH-2026-2-000623/REPORT.md) | `S2` Medium | `reported_private` | `c5d47a339c76ab03...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000623/REPORT.enc.json) |
| [`BBH-2026-2-000624`](../../../findings/BBH-2026-2-000624/REPORT.md) | `S2` Medium | `reported_private` | `22f73efbd53f0b98...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000624/REPORT.enc.json) |
| [`BBH-2026-2-000625`](../../../findings/BBH-2026-2-000625/REPORT.md) | `S2` Medium | `reported_private` | `1cdf96ce824b1613...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000625/REPORT.enc.json) |
| [`BBH-2026-2-000626`](../../../findings/BBH-2026-2-000626/REPORT.md) | `S2` Medium | `reported_private` | `6516a706b6f1dce7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000626/REPORT.enc.json) |
| [`BBH-2026-2-000627`](../../../findings/BBH-2026-2-000627/REPORT.md) | `S2` Medium | `reported_private` | `45d387216bbb5d86...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000627/REPORT.enc.json) |
| [`BBH-2026-2-000628`](../../../findings/BBH-2026-2-000628/REPORT.md) | `S2` Medium | `reported_private` | `fb636ccffd3f2446...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000628/REPORT.enc.json) |
| [`BBH-2026-2-000629`](../../../findings/BBH-2026-2-000629/REPORT.md) | `S2` Medium | `reported_private` | `bc192579da7220f4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000629/REPORT.enc.json) |
| [`BBH-2026-3-000630`](../../../findings/BBH-2026-3-000630/REPORT.md) | `S3` Low | `reported_private` | `0158416895b429fc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000630/REPORT.enc.json) |
| [`BBH-2026-3-000631`](../../../findings/BBH-2026-3-000631/REPORT.md) | `S3` Low | `reported_private` | `4278c4500ddd10ad...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000631/REPORT.enc.json) |
| [`BBH-2026-3-000632`](../../../findings/BBH-2026-3-000632/REPORT.md) | `S3` Low | `reported_private` | `1a271cb9c37b3661...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000632/REPORT.enc.json) |
| [`BBH-2026-3-000633`](../../../findings/BBH-2026-3-000633/REPORT.md) | `S3` Low | `reported_private` | `545795f4c6155309...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000633/REPORT.enc.json) |
| [`BBH-2026-3-000634`](../../../findings/BBH-2026-3-000634/REPORT.md) | `S3` Low | `reported_private` | `99e7e3149db9bfe3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000634/REPORT.enc.json) |
| [`BBH-2026-3-000635`](../../../findings/BBH-2026-3-000635/REPORT.md) | `S3` Low | `reported_private` | `effc7e410b23219a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000635/REPORT.enc.json) |
| [`BBH-2026-3-000636`](../../../findings/BBH-2026-3-000636/REPORT.md) | `S3` Low | `reported_private` | `2acf41172b6bf58c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000636/REPORT.enc.json) |
| [`BBH-2026-3-000637`](../../../findings/BBH-2026-3-000637/REPORT.md) | `S3` Low | `reported_private` | `c02136433cfcd8c1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000637/REPORT.enc.json) |
| [`BBH-2026-4-000638`](../../../findings/BBH-2026-4-000638/REPORT.md) | `S4` Info | `reported_private` | `4483f0286291e45b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000638/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```

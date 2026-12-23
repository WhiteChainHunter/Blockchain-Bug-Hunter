# tari-project/tari — Sealed Proof-of-Audit Index (`TARI-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `tari-project/tari` (`v6.3.0`, pinned commit `170ffc80a41e3bc42d4e92decec1776107c03fb4`). All **17 verified findings** (`0 S0`, `5 S1`, `8 S2`, `4 S3`, `0 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`TARI-2026`** (fingerprint `SHA-256`: `085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [tari-project/tari](https://github.com/tari-project/tari) |
| **Pinned Commit** | `170ffc80a41e3bc42d4e92decec1776107c03fb4` (`v6.3.0`) |
| **Protocol Architecture** | Mimblewimble Privacy L1 Multi-PoW (Sha3x / RandomXM / RandomXT / Cuckaroo29, Rust) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3hxv-4359-mvwj](https://github.com/tari-project/tari/security/advisories/GHSA-3hxv-4359-mvwj)) |
| **Embargo Window** | 6 months — Encrypted (`TARI-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **17** (`0 S0` · `5 S1` · `8 S2` · `4 S3` · `0 S4` — **all sealed**) |

## Sealed Findings Index (`TARI-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-000605`](../../../findings/BBH-2026-1-000605/REPORT.md) | `S1` High | `reported_private` | `eeb99e98a5e94ac6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000605/REPORT.enc.json) |
| [`BBH-2026-1-000606`](../../../findings/BBH-2026-1-000606/REPORT.md) | `S1` High | `reported_private` | `8cab4a6840d3d474...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000606/REPORT.enc.json) |
| [`BBH-2026-1-000607`](../../../findings/BBH-2026-1-000607/REPORT.md) | `S1` High | `reported_private` | `6940cf5419f5c66a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000607/REPORT.enc.json) |
| [`BBH-2026-1-000608`](../../../findings/BBH-2026-1-000608/REPORT.md) | `S1` High | `reported_private` | `0dc23b0c54f647db...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000608/REPORT.enc.json) |
| [`BBH-2026-1-000609`](../../../findings/BBH-2026-1-000609/REPORT.md) | `S1` High | `reported_private` | `f60ee7fff27fc26d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000609/REPORT.enc.json) |
| [`BBH-2026-2-000610`](../../../findings/BBH-2026-2-000610/REPORT.md) | `S2` Medium | `reported_private` | `435f9434d1eaf1c9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000610/REPORT.enc.json) |
| [`BBH-2026-2-000611`](../../../findings/BBH-2026-2-000611/REPORT.md) | `S2` Medium | `reported_private` | `aa46307f9ac61fae...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000611/REPORT.enc.json) |
| [`BBH-2026-2-000612`](../../../findings/BBH-2026-2-000612/REPORT.md) | `S2` Medium | `reported_private` | `2941468838030413...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000612/REPORT.enc.json) |
| [`BBH-2026-2-000613`](../../../findings/BBH-2026-2-000613/REPORT.md) | `S2` Medium | `reported_private` | `d9654c33d6b825db...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000613/REPORT.enc.json) |
| [`BBH-2026-2-000614`](../../../findings/BBH-2026-2-000614/REPORT.md) | `S2` Medium | `reported_private` | `571efac25989b514...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000614/REPORT.enc.json) |
| [`BBH-2026-2-000615`](../../../findings/BBH-2026-2-000615/REPORT.md) | `S2` Medium | `reported_private` | `b791e7a6aa8ee611...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000615/REPORT.enc.json) |
| [`BBH-2026-2-000616`](../../../findings/BBH-2026-2-000616/REPORT.md) | `S2` Medium | `reported_private` | `d0db5df722670c20...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000616/REPORT.enc.json) |
| [`BBH-2026-2-000617`](../../../findings/BBH-2026-2-000617/REPORT.md) | `S2` Medium | `reported_private` | `57d914c732d91641...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000617/REPORT.enc.json) |
| [`BBH-2026-3-000618`](../../../findings/BBH-2026-3-000618/REPORT.md) | `S3` Low | `reported_private` | `955a70c248486f69...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000618/REPORT.enc.json) |
| [`BBH-2026-3-000619`](../../../findings/BBH-2026-3-000619/REPORT.md) | `S3` Low | `reported_private` | `6abb704a6022b543...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000619/REPORT.enc.json) |
| [`BBH-2026-3-000620`](../../../findings/BBH-2026-3-000620/REPORT.md) | `S3` Low | `reported_private` | `888c48cdfac0cabd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000620/REPORT.enc.json) |
| [`BBH-2026-3-000621`](../../../findings/BBH-2026-3-000621/REPORT.md) | `S3` Low | `reported_private` | `b03720abd1e06629...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000621/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```

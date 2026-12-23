# Quantus-Network/chain — Sealed Proof-of-Audit Index (`QTC-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-24`)**: Purely defensive 8-layer (`L1`–`L8`) white-box security & Lean 4.37.1 PoW soundness audit of `Quantus-Network/chain` (`main`, pinned commit `2415b81dff11033dbdaeef1a37e7a572cb58282c`) and companion Quantus Network crates (25 offline Rust unit tests passed). All **21 verified findings** (`0 S0`, `6 S1`, `10 S2`, `5 S3` — 16 mainnet-live + 5 standalone legacy) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`QTC-2026`** (fingerprint `SHA-256`: `c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [Quantus-Network/chain](https://github.com/Quantus-Network/chain) |
| **Pinned Commit** | `2415b81dff11033dbdaeef1a37e7a572cb58282c` (`main`) |
| **Protocol Architecture** | Post-Quantum Substrate PoW L1 (Poseidon2 QPoW / ML-DSA-87 & ML-KEM-768 / Plonky2 Wormhole ZK, Rust) |
| **Audit Date** | `2026-12-24` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`QTC-2026`), scheduled unlock **`2027-01-24`** |
| **Total Verified Findings** | **21** (`0 S0` · `6 S1` · `10 S2` · `5 S3` — **all sealed**) |

## Sealed Findings Index (`QTC-2026` · Unlockable `2027-01-24`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-000915`](../../../findings/BBH-2026-1-000915/REPORT.md) | `S1` High | `reported_private` | `e782e060b97b1274...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000915/REPORT.enc.json) |
| [`BBH-2026-1-000916`](../../../findings/BBH-2026-1-000916/REPORT.md) | `S1` High | `reported_private` | `d0823f543ea4a4cc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000916/REPORT.enc.json) |
| [`BBH-2026-1-000917`](../../../findings/BBH-2026-1-000917/REPORT.md) | `S1` High | `reported_private` | `5dc18617eb21e11d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000917/REPORT.enc.json) |
| [`BBH-2026-2-000918`](../../../findings/BBH-2026-2-000918/REPORT.md) | `S2` Medium | `reported_private` | `f64ab624b241f08f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000918/REPORT.enc.json) |
| [`BBH-2026-2-000919`](../../../findings/BBH-2026-2-000919/REPORT.md) | `S2` Medium | `reported_private` | `df700c45039529a5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000919/REPORT.enc.json) |
| [`BBH-2026-2-000920`](../../../findings/BBH-2026-2-000920/REPORT.md) | `S2` Medium | `reported_private` | `6f35c8bdd043a57c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000920/REPORT.enc.json) |
| [`BBH-2026-2-000921`](../../../findings/BBH-2026-2-000921/REPORT.md) | `S2` Medium | `reported_private` | `dd30ddd80897a316...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000921/REPORT.enc.json) |
| [`BBH-2026-2-000922`](../../../findings/BBH-2026-2-000922/REPORT.md) | `S2` Medium | `reported_private` | `59f447e13e09835f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000922/REPORT.enc.json) |
| [`BBH-2026-2-000923`](../../../findings/BBH-2026-2-000923/REPORT.md) | `S2` Medium | `reported_private` | `50941bc10cabe4a0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000923/REPORT.enc.json) |
| [`BBH-2026-2-000924`](../../../findings/BBH-2026-2-000924/REPORT.md) | `S2` Medium | `reported_private` | `c7d6eb9ff7ab1ea6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000924/REPORT.enc.json) |
| [`BBH-2026-2-000925`](../../../findings/BBH-2026-2-000925/REPORT.md) | `S2` Medium | `reported_private` | `7f2a54da6426b625...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000925/REPORT.enc.json) |
| [`BBH-2026-3-000926`](../../../findings/BBH-2026-3-000926/REPORT.md) | `S3` Low | `reported_private` | `45b9d62bc661145b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000926/REPORT.enc.json) |
| [`BBH-2026-3-000927`](../../../findings/BBH-2026-3-000927/REPORT.md) | `S3` Low | `reported_private` | `9e5d07a1e2911c51...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000927/REPORT.enc.json) |
| [`BBH-2026-3-000928`](../../../findings/BBH-2026-3-000928/REPORT.md) | `S3` Low | `reported_private` | `e2e67e219305ca80...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000928/REPORT.enc.json) |
| [`BBH-2026-3-000929`](../../../findings/BBH-2026-3-000929/REPORT.md) | `S3` Low | `reported_private` | `f510201451d7dd2d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000929/REPORT.enc.json) |
| [`BBH-2026-3-000930`](../../../findings/BBH-2026-3-000930/REPORT.md) | `S3` Low | `reported_private` | `9e5e19f5e20d845e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000930/REPORT.enc.json) |
| [`BBH-2026-1-000931`](../../../findings/BBH-2026-1-000931/REPORT.md) | `S1` High | `reported_private` | `e5c71aecfdb69d35...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000931/REPORT.enc.json) |
| [`BBH-2026-1-000932`](../../../findings/BBH-2026-1-000932/REPORT.md) | `S1` High | `reported_private` | `4126ca09d169f210...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000932/REPORT.enc.json) |
| [`BBH-2026-1-000933`](../../../findings/BBH-2026-1-000933/REPORT.md) | `S1` High | `reported_private` | `09572d8e4a8508d9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000933/REPORT.enc.json) |
| [`BBH-2026-2-000934`](../../../findings/BBH-2026-2-000934/REPORT.md) | `S2` Medium | `reported_private` | `fc8ea0e4153b61d8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000934/REPORT.enc.json) |
| [`BBH-2026-2-000935`](../../../findings/BBH-2026-2-000935/REPORT.md) | `S2` Medium | `reported_private` | `c76347903c557742...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000935/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id QTC-2026 --key-hex <256-hex-char-QTC-2026-key> --write
```

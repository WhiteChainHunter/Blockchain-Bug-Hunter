# availproject/avail — Sealed Proof-of-Audit Index (`AVL-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b21e920ce43818c817d33a3c1493256`). All **15 verified findings** (`2 S0`, `3 S1`, `7 S2`, `2 S3`, `1 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`AVL-2026`** (fingerprint `SHA-256`: `d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |
| **Protocol Architecture** | Modular Data Availability L1 (BABE/GRANDPA / KZG Kate Commitments / Vector Bridge, Rust) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 6 months — Encrypted (`AVL-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **15** (`2 S0` · `3 S1` · `7 S2` · `2 S3` · `1 S4` — **all sealed**) |

## Sealed Findings Index (`AVL-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000529`](../../../findings/BBH-2026-0-000529/REPORT.md) | `S0` Critical | `reported_private` | `6df8753842327545...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000529/REPORT.enc.json) |
| [`BBH-2026-0-000530`](../../../findings/BBH-2026-0-000530/REPORT.md) | `S0` Critical | `reported_private` | `18330ce30724a4d9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000530/REPORT.enc.json) |
| [`BBH-2026-1-000531`](../../../findings/BBH-2026-1-000531/REPORT.md) | `S1` High | `reported_private` | `3d257985ce1ce958...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000531/REPORT.enc.json) |
| [`BBH-2026-1-000532`](../../../findings/BBH-2026-1-000532/REPORT.md) | `S1` High | `reported_private` | `0cf92bcec3c910b0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000532/REPORT.enc.json) |
| [`BBH-2026-1-000533`](../../../findings/BBH-2026-1-000533/REPORT.md) | `S1` High | `reported_private` | `a9acc78f5453c72f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000533/REPORT.enc.json) |
| [`BBH-2026-2-000534`](../../../findings/BBH-2026-2-000534/REPORT.md) | `S2` Medium | `reported_private` | `f65a5931c0094001...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000534/REPORT.enc.json) |
| [`BBH-2026-2-000535`](../../../findings/BBH-2026-2-000535/REPORT.md) | `S2` Medium | `reported_private` | `9e0a19d22f21c303...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000535/REPORT.enc.json) |
| [`BBH-2026-2-000536`](../../../findings/BBH-2026-2-000536/REPORT.md) | `S2` Medium | `reported_private` | `0a100c033ea8706f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000536/REPORT.enc.json) |
| [`BBH-2026-2-000537`](../../../findings/BBH-2026-2-000537/REPORT.md) | `S2` Medium | `reported_private` | `10509d9b734598f6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000537/REPORT.enc.json) |
| [`BBH-2026-2-000538`](../../../findings/BBH-2026-2-000538/REPORT.md) | `S2` Medium | `reported_private` | `11c48d153a322cdc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000538/REPORT.enc.json) |
| [`BBH-2026-2-000539`](../../../findings/BBH-2026-2-000539/REPORT.md) | `S2` Medium | `reported_private` | `f0aebd580855d829...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000539/REPORT.enc.json) |
| [`BBH-2026-2-000540`](../../../findings/BBH-2026-2-000540/REPORT.md) | `S2` Medium | `reported_private` | `49e9f96a871e6cb2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000540/REPORT.enc.json) |
| [`BBH-2026-3-000541`](../../../findings/BBH-2026-3-000541/REPORT.md) | `S3` Low | `reported_private` | `d837f1ebea149761...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000541/REPORT.enc.json) |
| [`BBH-2026-3-000542`](../../../findings/BBH-2026-3-000542/REPORT.md) | `S3` Low | `reported_private` | `684c4a5759bb0663...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000542/REPORT.enc.json) |
| [`BBH-2026-4-000543`](../../../findings/BBH-2026-4-000543/REPORT.md) | `S4` Info | `reported_private` | `447237a3eee49e64...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000543/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```

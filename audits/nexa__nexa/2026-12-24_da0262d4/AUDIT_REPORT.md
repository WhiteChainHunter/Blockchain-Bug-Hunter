# nexa/nexa — Sealed Proof-of-Audit Index (`NEXA-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-24`)**: Purely defensive 8-layer (`L1`–`L8`, `L1`–`L7` active; `L8` N/A) white-box security & Lean 4.37.1 PoW/consensus soundness audit of `gitlab.com/nexa/nexa` (`dev` with Tailstorm `k=40`, pinned commit `da0262d4297a7c10595e985b4e7c4f7ba0178f3e`; offline C++/Python unit-test suites and 6 Lean 4.37.1 theorems passed). All **28 verified findings** (`4 S0` · `8 S1` · `13 S2` · `3 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`NEXA-2026`** (fingerprint `SHA-256`: `8c433aa827355e708a63d50a1bd253cab1b2643bb7f4d0512e808f885391873d`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [nexa/nexa](https://gitlab.com/nexa/nexa) |
| **Pinned Commit** | `da0262d4297a7c10595e985b4e7c4f7ba0178f3e` (`dev (tailstorm-k40)`) |
| **Protocol Architecture** | UTXO PoW L1 (NexaPow Schnorr / Native Group Tokens / Script Templates / Tailstorm k=40 / Vendored Falcon-512, C++17) |
| **Audit Date** | `2026-12-24` |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md security email |
| **Embargo Window** | 1 month (31 days) — Encrypted (`NEXA-2026`), scheduled unlock **`2027-01-24`** |
| **Total Verified Findings** | **28** (`4 S0` · `8 S1` · `13 S2` · `3 S3` — **all sealed**) |

## Sealed Findings Index (`NEXA-2026` · Unlockable `2027-01-24`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000976`](../../../findings/BBH-2026-0-000976/REPORT.md) | `S0` Critical | `reported_private` | `70afd7185791331d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000976/REPORT.enc.json) |
| [`BBH-2026-0-000977`](../../../findings/BBH-2026-0-000977/REPORT.md) | `S0` Critical | `reported_private` | `bbe008994fc66b69...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000977/REPORT.enc.json) |
| [`BBH-2026-0-000978`](../../../findings/BBH-2026-0-000978/REPORT.md) | `S0` Critical | `reported_private` | `b0d32a6e9fd97dd8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000978/REPORT.enc.json) |
| [`BBH-2026-0-000979`](../../../findings/BBH-2026-0-000979/REPORT.md) | `S0` Critical | `reported_private` | `57f3e7bc0285dfb5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000979/REPORT.enc.json) |
| [`BBH-2026-1-000980`](../../../findings/BBH-2026-1-000980/REPORT.md) | `S1` High | `reported_private` | `b6d1a367216d3d32...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000980/REPORT.enc.json) |
| [`BBH-2026-1-000981`](../../../findings/BBH-2026-1-000981/REPORT.md) | `S1` High | `reported_private` | `79d66c17c24a03a3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000981/REPORT.enc.json) |
| [`BBH-2026-1-000982`](../../../findings/BBH-2026-1-000982/REPORT.md) | `S1` High | `reported_private` | `ec04f152e0217d67...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000982/REPORT.enc.json) |
| [`BBH-2026-1-000983`](../../../findings/BBH-2026-1-000983/REPORT.md) | `S1` High | `reported_private` | `5107fd8483da8fae...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000983/REPORT.enc.json) |
| [`BBH-2026-1-000984`](../../../findings/BBH-2026-1-000984/REPORT.md) | `S1` High | `reported_private` | `c2f0b3c8f671cabe...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000984/REPORT.enc.json) |
| [`BBH-2026-1-000985`](../../../findings/BBH-2026-1-000985/REPORT.md) | `S1` High | `reported_private` | `ba0898fa0d1870ac...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000985/REPORT.enc.json) |
| [`BBH-2026-1-000986`](../../../findings/BBH-2026-1-000986/REPORT.md) | `S1` High | `reported_private` | `1f5ebf94f3fae8bb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000986/REPORT.enc.json) |
| [`BBH-2026-1-000987`](../../../findings/BBH-2026-1-000987/REPORT.md) | `S1` High | `reported_private` | `0d3df01fed9bb4d1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000987/REPORT.enc.json) |
| [`BBH-2026-2-000988`](../../../findings/BBH-2026-2-000988/REPORT.md) | `S2` Medium | `reported_private` | `4eb311675c029c26...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000988/REPORT.enc.json) |
| [`BBH-2026-2-000989`](../../../findings/BBH-2026-2-000989/REPORT.md) | `S2` Medium | `reported_private` | `e207d85f4954a6b5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000989/REPORT.enc.json) |
| [`BBH-2026-2-000990`](../../../findings/BBH-2026-2-000990/REPORT.md) | `S2` Medium | `reported_private` | `4a4e23caea86beb7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000990/REPORT.enc.json) |
| [`BBH-2026-2-000991`](../../../findings/BBH-2026-2-000991/REPORT.md) | `S2` Medium | `reported_private` | `5023f9627638dd8f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000991/REPORT.enc.json) |
| [`BBH-2026-2-000992`](../../../findings/BBH-2026-2-000992/REPORT.md) | `S2` Medium | `reported_private` | `5bade19b8ab032ae...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000992/REPORT.enc.json) |
| [`BBH-2026-2-000993`](../../../findings/BBH-2026-2-000993/REPORT.md) | `S2` Medium | `reported_private` | `8acc11af095716fd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000993/REPORT.enc.json) |
| [`BBH-2026-2-000994`](../../../findings/BBH-2026-2-000994/REPORT.md) | `S2` Medium | `reported_private` | `0225d9ce7f3e4171...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000994/REPORT.enc.json) |
| [`BBH-2026-2-000995`](../../../findings/BBH-2026-2-000995/REPORT.md) | `S2` Medium | `reported_private` | `2d2ec5df1beafb81...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000995/REPORT.enc.json) |
| [`BBH-2026-2-000996`](../../../findings/BBH-2026-2-000996/REPORT.md) | `S2` Medium | `reported_private` | `a116fab36cff7691...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000996/REPORT.enc.json) |
| [`BBH-2026-2-000997`](../../../findings/BBH-2026-2-000997/REPORT.md) | `S2` Medium | `reported_private` | `f766e7eb67d749b7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000997/REPORT.enc.json) |
| [`BBH-2026-2-000998`](../../../findings/BBH-2026-2-000998/REPORT.md) | `S2` Medium | `reported_private` | `900a1e93435acb45...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000998/REPORT.enc.json) |
| [`BBH-2026-2-000999`](../../../findings/BBH-2026-2-000999/REPORT.md) | `S2` Medium | `reported_private` | `09e1dbfe7f700ad6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000999/REPORT.enc.json) |
| [`BBH-2026-2-001000`](../../../findings/BBH-2026-2-001000/REPORT.md) | `S2` Medium | `reported_private` | `b657c62bc9a461b2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001000/REPORT.enc.json) |
| [`BBH-2026-3-001001`](../../../findings/BBH-2026-3-001001/REPORT.md) | `S3` Low | `reported_private` | `46b3118074ca6b79...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001001/REPORT.enc.json) |
| [`BBH-2026-3-001002`](../../../findings/BBH-2026-3-001002/REPORT.md) | `S3` Low | `reported_private` | `0a2deb38939c6d04...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001002/REPORT.enc.json) |
| [`BBH-2026-3-001003`](../../../findings/BBH-2026-3-001003/REPORT.md) | `S3` Low | `reported_private` | `c33b2352f11f85af...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001003/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id NEXA-2026 --key-hex <256-hex-char-NEXA-2026-key> --write
```

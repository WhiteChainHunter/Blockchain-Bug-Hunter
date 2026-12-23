# armaxcore/armaxcoin — Sealed Proof-of-Audit Index (`ARMX-2026`)

> **Time-Locked Proof-of-Audit (15-Day Embargo Until `2027-01-07`)**: Purely defensive white-box security audit of `armaxcore/armaxcoin` (`main`, pinned commit `926fc8ccc6b1ff559f78d3bd23e2f65afe93c436`). All **13 verified findings** (`1 S0`, `3 S1`, `4 S2`, `4 S3`, `1 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`ARMX-2026`** (fingerprint `SHA-256`: `d1f9da3bb40e982cd993d42a4fbda5fbab67d6c16d9467f0ebfa48251103211a`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [armaxcore/armaxcoin](https://github.com/armaxcore/armaxcoin) |
| **Pinned Commit** | `926fc8ccc6b1ff559f78d3bd23e2f65afe93c436` (`main`) |
| **Protocol Architecture** | Post-Quantum CPU PoW L1 (ArmaxHash v2 BLAKE2b / ASERT-AW / ML-DSA-65, Go) |
| **Audit Date** | `2026-12-23` |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([armaxcore/armaxcoin#3](https://github.com/armaxcore/armaxcoin/issues/3); PVR disabled on target repo) |
| **Embargo Window** | 15 days — Encrypted (`ARMX-2026`), scheduled unlock **`2027-01-07`** |
| **Total Verified Findings** | **13** (`1 S0` · `3 S1` · `4 S2` · `4 S3` · `1 S4` — **all sealed**) |

## Sealed Findings Index (`ARMX-2026` · Unlockable `2027-01-07`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000902`](../../../findings/BBH-2026-0-000902/REPORT.md) | `S0` Critical | `reported_private` | `e5f68e8daa75d3ba...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000902/REPORT.enc.json) |
| [`BBH-2026-1-000903`](../../../findings/BBH-2026-1-000903/REPORT.md) | `S1` High | `reported_private` | `42e91e8f71f81d84...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000903/REPORT.enc.json) |
| [`BBH-2026-1-000904`](../../../findings/BBH-2026-1-000904/REPORT.md) | `S1` High | `reported_private` | `e687988db325fff2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000904/REPORT.enc.json) |
| [`BBH-2026-1-000905`](../../../findings/BBH-2026-1-000905/REPORT.md) | `S1` High | `reported_private` | `915579dfe6336d47...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000905/REPORT.enc.json) |
| [`BBH-2026-2-000906`](../../../findings/BBH-2026-2-000906/REPORT.md) | `S2` Medium | `reported_private` | `aaa6ca0f0af9362b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000906/REPORT.enc.json) |
| [`BBH-2026-2-000907`](../../../findings/BBH-2026-2-000907/REPORT.md) | `S2` Medium | `reported_private` | `b2fc59a8671e8346...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000907/REPORT.enc.json) |
| [`BBH-2026-2-000908`](../../../findings/BBH-2026-2-000908/REPORT.md) | `S2` Medium | `reported_private` | `b13b05144e1810b3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000908/REPORT.enc.json) |
| [`BBH-2026-2-000909`](../../../findings/BBH-2026-2-000909/REPORT.md) | `S2` Medium | `reported_private` | `09352525a6b75884...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000909/REPORT.enc.json) |
| [`BBH-2026-3-000910`](../../../findings/BBH-2026-3-000910/REPORT.md) | `S3` Low | `reported_private` | `c46857418be57cf1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000910/REPORT.enc.json) |
| [`BBH-2026-3-000911`](../../../findings/BBH-2026-3-000911/REPORT.md) | `S3` Low | `reported_private` | `a23a99d0e9a1b766...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000911/REPORT.enc.json) |
| [`BBH-2026-3-000912`](../../../findings/BBH-2026-3-000912/REPORT.md) | `S3` Low | `reported_private` | `4bcec7e9f7ed7ed6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000912/REPORT.enc.json) |
| [`BBH-2026-3-000913`](../../../findings/BBH-2026-3-000913/REPORT.md) | `S3` Low | `reported_private` | `0cd91c4efc460d48...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000913/REPORT.enc.json) |
| [`BBH-2026-4-000914`](../../../findings/BBH-2026-4-000914/REPORT.md) | `S4` Info | `reported_private` | `68b75ec4d7b3d38a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000914/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id ARMX-2026 --key-hex <256-hex-char-ARMX-2026-key> --write
```

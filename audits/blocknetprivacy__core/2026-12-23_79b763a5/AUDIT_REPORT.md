# blocknetprivacy/core — Sealed Proof-of-Audit Index (`BNT-2026`)

> **Time-Locked Proof-of-Audit (15-Day Embargo Until `2027-01-07`)**: Purely defensive white-box security audit of `blocknetprivacy/core` (`master`, pinned commit `79b763a53c8d8dac085f35ddacae547b742697bd`). All **29 verified findings** (`4 S0`, `8 S1`, `10 S2`, `6 S3`, `1 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`BNT-2026`** (fingerprint `SHA-256`: `eb966820d30dc68ac7bdd75de128ec76274787023fa5c22ef5f3ab4a6f7b9927`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [blocknetprivacy/core](https://github.com/blocknetprivacy/core) |
| **Pinned Commit** | `79b763a53c8d8dac085f35ddacae547b742697bd` (`master`) |
| **Protocol Architecture** | Privacy UTXO L1 PoW (Argon2id 2 GiB / LWMA / Ristretto255 CLSAG RingCT / Bulletproofs / Dandelion++, Go & Rust) |
| **Audit Date** | `2026-12-23` |
| **Disclosure Channel** | GitHub Responsible-Disclosure Notice Issue ([blocknetprivacy/blocknet#18](https://github.com/blocknetprivacy/blocknet/issues/18); PVR disabled on target repos) |
| **Embargo Window** | 15 days — Encrypted (`BNT-2026`), scheduled unlock **`2027-01-07`** |
| **Total Verified Findings** | **29** (`4 S0` · `8 S1` · `10 S2` · `6 S3` · `1 S4` — **all sealed**) |

## Sealed Findings Index (`BNT-2026` · Unlockable `2027-01-07`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000754`](../../../findings/BBH-2026-0-000754/REPORT.md) | `S0` Critical | `reported_private` | `bcd41405ae09fd4d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000754/REPORT.enc.json) |
| [`BBH-2026-0-000755`](../../../findings/BBH-2026-0-000755/REPORT.md) | `S0` Critical | `reported_private` | `6c22b5eb04a08ac0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000755/REPORT.enc.json) |
| [`BBH-2026-0-000756`](../../../findings/BBH-2026-0-000756/REPORT.md) | `S0` Critical | `reported_private` | `5fa0d88f831b2c9a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000756/REPORT.enc.json) |
| [`BBH-2026-0-000757`](../../../findings/BBH-2026-0-000757/REPORT.md) | `S0` Critical | `reported_private` | `2783ba4ecea51667...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000757/REPORT.enc.json) |
| [`BBH-2026-1-000758`](../../../findings/BBH-2026-1-000758/REPORT.md) | `S1` High | `reported_private` | `b1d558401023df4b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000758/REPORT.enc.json) |
| [`BBH-2026-1-000759`](../../../findings/BBH-2026-1-000759/REPORT.md) | `S1` High | `reported_private` | `de0ca3e185a55563...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000759/REPORT.enc.json) |
| [`BBH-2026-1-000760`](../../../findings/BBH-2026-1-000760/REPORT.md) | `S1` High | `reported_private` | `1efa9b5ec2065861...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000760/REPORT.enc.json) |
| [`BBH-2026-1-000761`](../../../findings/BBH-2026-1-000761/REPORT.md) | `S1` High | `reported_private` | `fac6db38cf8ee196...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000761/REPORT.enc.json) |
| [`BBH-2026-1-000762`](../../../findings/BBH-2026-1-000762/REPORT.md) | `S1` High | `reported_private` | `f3d708aed4da8f93...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000762/REPORT.enc.json) |
| [`BBH-2026-1-000763`](../../../findings/BBH-2026-1-000763/REPORT.md) | `S1` High | `reported_private` | `42d4c7e5cf1e1bd7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000763/REPORT.enc.json) |
| [`BBH-2026-1-000764`](../../../findings/BBH-2026-1-000764/REPORT.md) | `S1` High | `reported_private` | `213d5d15f7729771...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000764/REPORT.enc.json) |
| [`BBH-2026-1-000765`](../../../findings/BBH-2026-1-000765/REPORT.md) | `S1` High | `reported_private` | `ed315837e447613a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000765/REPORT.enc.json) |
| [`BBH-2026-2-000766`](../../../findings/BBH-2026-2-000766/REPORT.md) | `S2` Medium | `reported_private` | `ace482ede18c5aad...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000766/REPORT.enc.json) |
| [`BBH-2026-2-000767`](../../../findings/BBH-2026-2-000767/REPORT.md) | `S2` Medium | `reported_private` | `368b960cacbcbddc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000767/REPORT.enc.json) |
| [`BBH-2026-2-000768`](../../../findings/BBH-2026-2-000768/REPORT.md) | `S2` Medium | `reported_private` | `7fc048718dece391...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000768/REPORT.enc.json) |
| [`BBH-2026-2-000769`](../../../findings/BBH-2026-2-000769/REPORT.md) | `S2` Medium | `reported_private` | `0d6c20c07b9f96f0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000769/REPORT.enc.json) |
| [`BBH-2026-2-000770`](../../../findings/BBH-2026-2-000770/REPORT.md) | `S2` Medium | `reported_private` | `22841721d612e912...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000770/REPORT.enc.json) |
| [`BBH-2026-2-000771`](../../../findings/BBH-2026-2-000771/REPORT.md) | `S2` Medium | `reported_private` | `a5a199e0cb793386...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000771/REPORT.enc.json) |
| [`BBH-2026-2-000772`](../../../findings/BBH-2026-2-000772/REPORT.md) | `S2` Medium | `reported_private` | `29f95fa12976c9f2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000772/REPORT.enc.json) |
| [`BBH-2026-2-000773`](../../../findings/BBH-2026-2-000773/REPORT.md) | `S2` Medium | `reported_private` | `529390a538bbdfb7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000773/REPORT.enc.json) |
| [`BBH-2026-2-000774`](../../../findings/BBH-2026-2-000774/REPORT.md) | `S2` Medium | `reported_private` | `290442d50adf3d72...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000774/REPORT.enc.json) |
| [`BBH-2026-2-000775`](../../../findings/BBH-2026-2-000775/REPORT.md) | `S2` Medium | `reported_private` | `8901ea0a8b4db308...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000775/REPORT.enc.json) |
| [`BBH-2026-3-000776`](../../../findings/BBH-2026-3-000776/REPORT.md) | `S3` Low | `reported_private` | `2afe0c1a8cf8a397...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000776/REPORT.enc.json) |
| [`BBH-2026-3-000777`](../../../findings/BBH-2026-3-000777/REPORT.md) | `S3` Low | `reported_private` | `51d6213dbd4c722a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000777/REPORT.enc.json) |
| [`BBH-2026-3-000778`](../../../findings/BBH-2026-3-000778/REPORT.md) | `S3` Low | `reported_private` | `52696fd3f359f03f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000778/REPORT.enc.json) |
| [`BBH-2026-3-000779`](../../../findings/BBH-2026-3-000779/REPORT.md) | `S3` Low | `reported_private` | `8bcf23d7508e1869...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000779/REPORT.enc.json) |
| [`BBH-2026-3-000780`](../../../findings/BBH-2026-3-000780/REPORT.md) | `S3` Low | `reported_private` | `53e5167374f7cd88...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000780/REPORT.enc.json) |
| [`BBH-2026-3-000781`](../../../findings/BBH-2026-3-000781/REPORT.md) | `S3` Low | `reported_private` | `8099bddbfebe1e92...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000781/REPORT.enc.json) |
| [`BBH-2026-4-000782`](../../../findings/BBH-2026-4-000782/REPORT.md) | `S4` Info | `reported_private` | `955b492a22b28817...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000782/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id BNT-2026 --key-hex <256-hex-char-BNT-2026-key> --write
```

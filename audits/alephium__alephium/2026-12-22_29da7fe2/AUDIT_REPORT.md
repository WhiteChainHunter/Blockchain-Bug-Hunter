# alephium/alephium — Sealed Proof-of-Audit Index (`ALPH-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `alephium/alephium` (`v4.7.6`, pinned commit `29da7fe23ccf8e7a07e2c008aa53082c487e264c`). All **38 verified findings** (`6 S0`, `12 S1`, `12 S2`, `7 S3`, `1 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`ALPH-2026`** (fingerprint `SHA-256`: `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Protocol Architecture** | Sharded UTXO / Stateful Smart-Contract L1 PoW (BlockFlow Double-BLAKE3 / Ralph VM, Scala) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Embargo Window** | 6 months — Encrypted (`ALPH-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **38** (`6 S0` · `12 S1` · `12 S2` · `7 S3` · `1 S4` — **all sealed**) |

## Sealed Findings Index (`ALPH-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000348`](../../../findings/BBH-2026-0-000348/REPORT.md) | `S0` Critical | `reported_private` | `dba97ce24fa60d00...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000348/REPORT.enc.json) |
| [`BBH-2026-0-000349`](../../../findings/BBH-2026-0-000349/REPORT.md) | `S0` Critical | `reported_private` | `ef52dc2fbb422c1a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000349/REPORT.enc.json) |
| [`BBH-2026-0-000350`](../../../findings/BBH-2026-0-000350/REPORT.md) | `S0` Critical | `reported_private` | `393fc9e01491ebf2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000350/REPORT.enc.json) |
| [`BBH-2026-0-000351`](../../../findings/BBH-2026-0-000351/REPORT.md) | `S0` Critical | `reported_private` | `698e26f4d4a965f9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000351/REPORT.enc.json) |
| [`BBH-2026-0-000352`](../../../findings/BBH-2026-0-000352/REPORT.md) | `S0` Critical | `reported_private` | `ca89b6c9d4358c4b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000352/REPORT.enc.json) |
| [`BBH-2026-0-000353`](../../../findings/BBH-2026-0-000353/REPORT.md) | `S0` Critical | `reported_private` | `2220653c8fca8a23...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000353/REPORT.enc.json) |
| [`BBH-2026-1-000354`](../../../findings/BBH-2026-1-000354/REPORT.md) | `S1` High | `reported_private` | `83a337cc0e10dc48...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000354/REPORT.enc.json) |
| [`BBH-2026-1-000355`](../../../findings/BBH-2026-1-000355/REPORT.md) | `S1` High | `reported_private` | `21587dc207d8a2cb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000355/REPORT.enc.json) |
| [`BBH-2026-1-000356`](../../../findings/BBH-2026-1-000356/REPORT.md) | `S1` High | `reported_private` | `b593585de48ba494...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000356/REPORT.enc.json) |
| [`BBH-2026-1-000357`](../../../findings/BBH-2026-1-000357/REPORT.md) | `S1` High | `reported_private` | `271b7500671c37a8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000357/REPORT.enc.json) |
| [`BBH-2026-1-000358`](../../../findings/BBH-2026-1-000358/REPORT.md) | `S1` High | `reported_private` | `901ac5492ac9f069...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000358/REPORT.enc.json) |
| [`BBH-2026-1-000359`](../../../findings/BBH-2026-1-000359/REPORT.md) | `S1` High | `reported_private` | `5b37e563a92136a2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000359/REPORT.enc.json) |
| [`BBH-2026-1-000360`](../../../findings/BBH-2026-1-000360/REPORT.md) | `S1` High | `reported_private` | `df0ed52ff945a1f0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000360/REPORT.enc.json) |
| [`BBH-2026-1-000361`](../../../findings/BBH-2026-1-000361/REPORT.md) | `S1` High | `reported_private` | `df956e7ddbc54469...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000361/REPORT.enc.json) |
| [`BBH-2026-1-000362`](../../../findings/BBH-2026-1-000362/REPORT.md) | `S1` High | `reported_private` | `1ab04e657143fc58...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000362/REPORT.enc.json) |
| [`BBH-2026-1-000363`](../../../findings/BBH-2026-1-000363/REPORT.md) | `S1` High | `reported_private` | `fad4c289081a4919...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000363/REPORT.enc.json) |
| [`BBH-2026-1-000364`](../../../findings/BBH-2026-1-000364/REPORT.md) | `S1` High | `reported_private` | `0394880e403f6a4d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000364/REPORT.enc.json) |
| [`BBH-2026-1-000365`](../../../findings/BBH-2026-1-000365/REPORT.md) | `S1` High | `reported_private` | `b69a795c60c3e314...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000365/REPORT.enc.json) |
| [`BBH-2026-2-000366`](../../../findings/BBH-2026-2-000366/REPORT.md) | `S2` Medium | `reported_private` | `5f25bf397b1a87f8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000366/REPORT.enc.json) |
| [`BBH-2026-2-000367`](../../../findings/BBH-2026-2-000367/REPORT.md) | `S2` Medium | `reported_private` | `943c652daed863b1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000367/REPORT.enc.json) |
| [`BBH-2026-2-000368`](../../../findings/BBH-2026-2-000368/REPORT.md) | `S2` Medium | `reported_private` | `f28124dca4d2e755...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000368/REPORT.enc.json) |
| [`BBH-2026-2-000369`](../../../findings/BBH-2026-2-000369/REPORT.md) | `S2` Medium | `reported_private` | `fc134688271c8727...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000369/REPORT.enc.json) |
| [`BBH-2026-2-000370`](../../../findings/BBH-2026-2-000370/REPORT.md) | `S2` Medium | `reported_private` | `9b2e9a322835bda4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000370/REPORT.enc.json) |
| [`BBH-2026-2-000371`](../../../findings/BBH-2026-2-000371/REPORT.md) | `S2` Medium | `reported_private` | `49103dcad8a41af7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000371/REPORT.enc.json) |
| [`BBH-2026-2-000372`](../../../findings/BBH-2026-2-000372/REPORT.md) | `S2` Medium | `reported_private` | `52059bf3bd853cb9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000372/REPORT.enc.json) |
| [`BBH-2026-2-000373`](../../../findings/BBH-2026-2-000373/REPORT.md) | `S2` Medium | `reported_private` | `ad59541f624484c1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000373/REPORT.enc.json) |
| [`BBH-2026-2-000374`](../../../findings/BBH-2026-2-000374/REPORT.md) | `S2` Medium | `reported_private` | `c75f040d9fdd8304...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000374/REPORT.enc.json) |
| [`BBH-2026-2-000375`](../../../findings/BBH-2026-2-000375/REPORT.md) | `S2` Medium | `reported_private` | `6213397a8f92f1f2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000375/REPORT.enc.json) |
| [`BBH-2026-2-000376`](../../../findings/BBH-2026-2-000376/REPORT.md) | `S2` Medium | `reported_private` | `2cf11e2c209b9a00...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000376/REPORT.enc.json) |
| [`BBH-2026-2-000377`](../../../findings/BBH-2026-2-000377/REPORT.md) | `S2` Medium | `reported_private` | `78f380c080c4e7c1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000377/REPORT.enc.json) |
| [`BBH-2026-3-000378`](../../../findings/BBH-2026-3-000378/REPORT.md) | `S3` Low | `reported_private` | `661263edd4b52a3b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000378/REPORT.enc.json) |
| [`BBH-2026-3-000379`](../../../findings/BBH-2026-3-000379/REPORT.md) | `S3` Low | `reported_private` | `2a3e2be3e6f2570a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000379/REPORT.enc.json) |
| [`BBH-2026-3-000380`](../../../findings/BBH-2026-3-000380/REPORT.md) | `S3` Low | `reported_private` | `4fb25ed209404ba0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000380/REPORT.enc.json) |
| [`BBH-2026-3-000381`](../../../findings/BBH-2026-3-000381/REPORT.md) | `S3` Low | `reported_private` | `7d2a8eb43eef96f8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000381/REPORT.enc.json) |
| [`BBH-2026-3-000382`](../../../findings/BBH-2026-3-000382/REPORT.md) | `S3` Low | `reported_private` | `693739c41b04b732...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000382/REPORT.enc.json) |
| [`BBH-2026-3-000383`](../../../findings/BBH-2026-3-000383/REPORT.md) | `S3` Low | `reported_private` | `611e915070f11d7e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000383/REPORT.enc.json) |
| [`BBH-2026-3-000384`](../../../findings/BBH-2026-3-000384/REPORT.md) | `S3` Low | `reported_private` | `b63a658a8e02338e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000384/REPORT.enc.json) |
| [`BBH-2026-4-000385`](../../../findings/BBH-2026-4-000385/REPORT.md) | `S4` Info | `reported_private` | `b39a1f3ad06a1ad8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000385/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

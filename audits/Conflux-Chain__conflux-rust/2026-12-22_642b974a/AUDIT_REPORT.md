# Conflux-Chain/conflux-rust — Sealed Proof-of-Audit Index (`CFX-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `Conflux-Chain/conflux-rust` (`v3.2.0+`, pinned commit `642b974a6dd7f679c660d0e6387be601f280a473`). All **37 verified findings** (`3 S0`, `8 S1`, `19 S2`, `7 S3`, `0 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`CFX-2026`** (fingerprint `SHA-256`: `215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [Conflux-Chain/conflux-rust](https://github.com/Conflux-Chain/conflux-rust) |
| **Pinned Commit** | `642b974a6dd7f679c660d0e6387be601f280a473` (`v3.2.0+`) |
| **Protocol Architecture** | Tree-Graph Hybrid PoW (Octopus) / PoS Finality EVM L1 (Rust) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Embargo Window** | 6 months — Encrypted (`CFX-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **37** (`3 S0` · `8 S1` · `19 S2` · `7 S3` · `0 S4` — **all sealed**) |

## Sealed Findings Index (`CFX-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000442`](../../../findings/BBH-2026-0-000442/REPORT.md) | `S0` Critical | `embargoed` | `966b24747028e454...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000442/REPORT.enc.json) |
| [`BBH-2026-0-000443`](../../../findings/BBH-2026-0-000443/REPORT.md) | `S0` Critical | `embargoed` | `f0b0c7570642c2ff...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000443/REPORT.enc.json) |
| [`BBH-2026-0-000444`](../../../findings/BBH-2026-0-000444/REPORT.md) | `S0` Critical | `embargoed` | `5f4785d7acf37dad...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000444/REPORT.enc.json) |
| [`BBH-2026-1-000445`](../../../findings/BBH-2026-1-000445/REPORT.md) | `S1` High | `embargoed` | `b4b1d5a3839e1a88...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000445/REPORT.enc.json) |
| [`BBH-2026-1-000446`](../../../findings/BBH-2026-1-000446/REPORT.md) | `S1` High | `embargoed` | `a77d89e4147f77f9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000446/REPORT.enc.json) |
| [`BBH-2026-1-000447`](../../../findings/BBH-2026-1-000447/REPORT.md) | `S1` High | `embargoed` | `d25055594416e9bd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000447/REPORT.enc.json) |
| [`BBH-2026-1-000448`](../../../findings/BBH-2026-1-000448/REPORT.md) | `S1` High | `embargoed` | `2f08a3422c41d8fe...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000448/REPORT.enc.json) |
| [`BBH-2026-1-000449`](../../../findings/BBH-2026-1-000449/REPORT.md) | `S1` High | `embargoed` | `a30cb6d82c69c5c9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000449/REPORT.enc.json) |
| [`BBH-2026-1-000450`](../../../findings/BBH-2026-1-000450/REPORT.md) | `S1` High | `embargoed` | `d52cbeebfe1b0f0c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000450/REPORT.enc.json) |
| [`BBH-2026-1-000451`](../../../findings/BBH-2026-1-000451/REPORT.md) | `S1` High | `embargoed` | `e52a338ee3b3e5d2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000451/REPORT.enc.json) |
| [`BBH-2026-1-000452`](../../../findings/BBH-2026-1-000452/REPORT.md) | `S1` High | `embargoed` | `0873f52c97edcca1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000452/REPORT.enc.json) |
| [`BBH-2026-2-000453`](../../../findings/BBH-2026-2-000453/REPORT.md) | `S2` Medium | `embargoed` | `ec607eae1c815eb2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000453/REPORT.enc.json) |
| [`BBH-2026-2-000454`](../../../findings/BBH-2026-2-000454/REPORT.md) | `S2` Medium | `embargoed` | `b5efd33ba272457b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000454/REPORT.enc.json) |
| [`BBH-2026-2-000455`](../../../findings/BBH-2026-2-000455/REPORT.md) | `S2` Medium | `embargoed` | `ad188722076d7770...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000455/REPORT.enc.json) |
| [`BBH-2026-2-000456`](../../../findings/BBH-2026-2-000456/REPORT.md) | `S2` Medium | `embargoed` | `b5338cf69638d014...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000456/REPORT.enc.json) |
| [`BBH-2026-2-000457`](../../../findings/BBH-2026-2-000457/REPORT.md) | `S2` Medium | `embargoed` | `4c23b85de381c65e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000457/REPORT.enc.json) |
| [`BBH-2026-2-000458`](../../../findings/BBH-2026-2-000458/REPORT.md) | `S2` Medium | `embargoed` | `902328c09a4208e7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000458/REPORT.enc.json) |
| [`BBH-2026-2-000459`](../../../findings/BBH-2026-2-000459/REPORT.md) | `S2` Medium | `embargoed` | `af484ffedc9aa53d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000459/REPORT.enc.json) |
| [`BBH-2026-2-000460`](../../../findings/BBH-2026-2-000460/REPORT.md) | `S2` Medium | `embargoed` | `bd5a6e40d29718be...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000460/REPORT.enc.json) |
| [`BBH-2026-2-000461`](../../../findings/BBH-2026-2-000461/REPORT.md) | `S2` Medium | `embargoed` | `b9584d5e206114b4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000461/REPORT.enc.json) |
| [`BBH-2026-2-000462`](../../../findings/BBH-2026-2-000462/REPORT.md) | `S2` Medium | `embargoed` | `03e6c8176bcac278...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000462/REPORT.enc.json) |
| [`BBH-2026-2-000463`](../../../findings/BBH-2026-2-000463/REPORT.md) | `S2` Medium | `embargoed` | `206611c210818ea4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000463/REPORT.enc.json) |
| [`BBH-2026-2-000464`](../../../findings/BBH-2026-2-000464/REPORT.md) | `S2` Medium | `embargoed` | `db52aa37b967e4cd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000464/REPORT.enc.json) |
| [`BBH-2026-2-000465`](../../../findings/BBH-2026-2-000465/REPORT.md) | `S2` Medium | `embargoed` | `491aa3df560d54e6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000465/REPORT.enc.json) |
| [`BBH-2026-2-000466`](../../../findings/BBH-2026-2-000466/REPORT.md) | `S2` Medium | `embargoed` | `5022b96f051e8f87...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000466/REPORT.enc.json) |
| [`BBH-2026-2-000467`](../../../findings/BBH-2026-2-000467/REPORT.md) | `S2` Medium | `embargoed` | `2e848ed8a3cfea8b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000467/REPORT.enc.json) |
| [`BBH-2026-2-000468`](../../../findings/BBH-2026-2-000468/REPORT.md) | `S2` Medium | `embargoed` | `595e7428e3a1aae5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000468/REPORT.enc.json) |
| [`BBH-2026-2-000469`](../../../findings/BBH-2026-2-000469/REPORT.md) | `S2` Medium | `embargoed` | `b35649650d1fec73...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000469/REPORT.enc.json) |
| [`BBH-2026-2-000470`](../../../findings/BBH-2026-2-000470/REPORT.md) | `S2` Medium | `embargoed` | `99e0ef7d70071352...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000470/REPORT.enc.json) |
| [`BBH-2026-2-000471`](../../../findings/BBH-2026-2-000471/REPORT.md) | `S2` Medium | `embargoed` | `cff4e2f3ef8087ce...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000471/REPORT.enc.json) |
| [`BBH-2026-3-000472`](../../../findings/BBH-2026-3-000472/REPORT.md) | `S3` Low | `embargoed` | `b7d85b818db987b6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000472/REPORT.enc.json) |
| [`BBH-2026-3-000473`](../../../findings/BBH-2026-3-000473/REPORT.md) | `S3` Low | `embargoed` | `399a2b089e276547...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000473/REPORT.enc.json) |
| [`BBH-2026-3-000474`](../../../findings/BBH-2026-3-000474/REPORT.md) | `S3` Low | `embargoed` | `7c413066424ec504...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000474/REPORT.enc.json) |
| [`BBH-2026-3-000475`](../../../findings/BBH-2026-3-000475/REPORT.md) | `S3` Low | `embargoed` | `3d255ee2b4c46754...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000475/REPORT.enc.json) |
| [`BBH-2026-3-000476`](../../../findings/BBH-2026-3-000476/REPORT.md) | `S3` Low | `embargoed` | `519b668db4f91646...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000476/REPORT.enc.json) |
| [`BBH-2026-3-000477`](../../../findings/BBH-2026-3-000477/REPORT.md) | `S3` Low | `embargoed` | `7bda72ca5dae4fc8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000477/REPORT.enc.json) |
| [`BBH-2026-3-000478`](../../../findings/BBH-2026-3-000478/REPORT.md) | `S3` Low | `embargoed` | `3d5b7277fc3dc97c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000478/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```

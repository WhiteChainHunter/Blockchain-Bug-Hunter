# nervosnetwork/ckb — Sealed Proof-of-Audit Index (`CKB-2026`)

> **Time-Locked Proof-of-Audit (15-Day Embargo Until `2027-01-07`)**: Purely defensive white-box security audit of `nervosnetwork/ckb` (`v0.210.0`, pinned commit `81a97850650efb68620ae9796b52d5b3c56fd60a`). All **31 verified findings** (`4 S0`, `5 S1`, `9 S2`, `8 S3`, `5 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`CKB-2026`** (fingerprint `SHA-256`: `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Protocol Architecture** | UTXO Cell-Model L1 PoW (NC-Max / Eaglesong / RISC-V CKB-VM v2, Rust) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 15 days — Encrypted (`CKB-2026`), scheduled unlock **`2027-01-07`** |
| **Upstream Release Sync** | [`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) (`2026-12-28`, `172ff79b`) — **11/31 fixed** (`3 S0`, `3 S1`, `3 S2`, `2 S3`; authored on private security branch Sept–Dec 20, 2026 prior to our 2026-12-23 PVR), **20/31 unfixed** (all 31 remain sealed until `2027-01-07`) |
| **Total Verified Findings** | **31** (`4 S0` · `5 S1` · `9 S2` · `8 S3` · `5 S4` — **11 Fixed · 20 PVR Submitted · all sealed**) |

## Sealed Findings Index (`CKB-2026` · Unlockable `2027-01-07`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000386`](../../../findings/BBH-2026-0-000386/REPORT.md) | `S0` Critical | `reported_private` | `8da3c148a6a0de5b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000386/REPORT.enc.json) |
| [`BBH-2026-0-000387`](../../../findings/BBH-2026-0-000387/REPORT.md) | `S0` Critical | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`66f470a5`](https://github.com/nervosnetwork/ckb/commit/66f470a510f906d9fe4ee92cdcc70cbaad78bf90)) | `641d45ca68339df2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000387/REPORT.enc.json) |
| [`BBH-2026-0-000388`](../../../findings/BBH-2026-0-000388/REPORT.md) | `S0` Critical | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`3d28b640`](https://github.com/nervosnetwork/ckb/commit/3d28b64022caa0692843f59e9ecac52b4536c784)) | `1d6c4dc58b82bdf4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000388/REPORT.enc.json) |
| [`BBH-2026-0-000389`](../../../findings/BBH-2026-0-000389/REPORT.md) | `S0` Critical | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`66f470a5`](https://github.com/nervosnetwork/ckb/commit/66f470a510f906d9fe4ee92cdcc70cbaad78bf90)) | `ad4cc8a62ae39c11...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000389/REPORT.enc.json) |
| [`BBH-2026-1-000390`](../../../findings/BBH-2026-1-000390/REPORT.md) | `S1` High | `reported_private` | `81d966ad1566e80e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000390/REPORT.enc.json) |
| [`BBH-2026-1-000391`](../../../findings/BBH-2026-1-000391/REPORT.md) | `S1` High | `reported_private` | `04b8afa52fc62539...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000391/REPORT.enc.json) |
| [`BBH-2026-1-000392`](../../../findings/BBH-2026-1-000392/REPORT.md) | `S1` High | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`26949643`](https://github.com/nervosnetwork/ckb/commit/26949643090134fe54ba8fe4f43a2a22f1b445fe)) | `282bb1e4df56e142...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000392/REPORT.enc.json) |
| [`BBH-2026-1-000393`](../../../findings/BBH-2026-1-000393/REPORT.md) | `S1` High | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`788c9d47`](https://github.com/nervosnetwork/ckb/commit/788c9d47ec61f90a353a6d828d74414255ee5f26)) | `5e785d45fa6abbe2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000393/REPORT.enc.json) |
| [`BBH-2026-1-000394`](../../../findings/BBH-2026-1-000394/REPORT.md) | `S1` High | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`c19358f6`](https://github.com/nervosnetwork/ckb/commit/c19358f6893a0fd99f496922def90953d4b9522e)) | `4d8cfac9500856f3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000394/REPORT.enc.json) |
| [`BBH-2026-2-000395`](../../../findings/BBH-2026-2-000395/REPORT.md) | `S2` Medium | `reported_private` | `197eacabc6660f2e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000395/REPORT.enc.json) |
| [`BBH-2026-2-000396`](../../../findings/BBH-2026-2-000396/REPORT.md) | `S2` Medium | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`1e39891a`](https://github.com/nervosnetwork/ckb/commit/1e39891a2cd05f3a16d38dff30854392fcfce121)) | `5e1ff304ea3bb16c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000396/REPORT.enc.json) |
| [`BBH-2026-2-000397`](../../../findings/BBH-2026-2-000397/REPORT.md) | `S2` Medium | `reported_private` | `c9a219286aa10cf7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000397/REPORT.enc.json) |
| [`BBH-2026-2-000398`](../../../findings/BBH-2026-2-000398/REPORT.md) | `S2` Medium | `reported_private` | `9cf025530045c347...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000398/REPORT.enc.json) |
| [`BBH-2026-2-000399`](../../../findings/BBH-2026-2-000399/REPORT.md) | `S2` Medium | `reported_private` | `b59bc1cc256cc119...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000399/REPORT.enc.json) |
| [`BBH-2026-2-000400`](../../../findings/BBH-2026-2-000400/REPORT.md) | `S2` Medium | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`ffa04a5b`](https://github.com/nervosnetwork/ckb/commit/ffa04a5b361b650d1d7287be66e1f96390249299)) | `f1bcd8fde0782dd0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000400/REPORT.enc.json) |
| [`BBH-2026-2-000401`](../../../findings/BBH-2026-2-000401/REPORT.md) | `S2` Medium | `reported_private` | `251c26690c2ae1c9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000401/REPORT.enc.json) |
| [`BBH-2026-2-000402`](../../../findings/BBH-2026-2-000402/REPORT.md) | `S2` Medium | `reported_private` | `11ae957dcfbb0e70...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000402/REPORT.enc.json) |
| [`BBH-2026-2-000403`](../../../findings/BBH-2026-2-000403/REPORT.md) | `S2` Medium | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`3378caff`](https://github.com/nervosnetwork/ckb/commit/3378caff3ac13729a737d211c47edb75eedb53e4)) | `0332ca36c2087560...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000403/REPORT.enc.json) |
| [`BBH-2026-3-000404`](../../../findings/BBH-2026-3-000404/REPORT.md) | `S3` Low | `reported_private` | `47b0eddcc1f0e439...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000404/REPORT.enc.json) |
| [`BBH-2026-3-000405`](../../../findings/BBH-2026-3-000405/REPORT.md) | `S3` Low | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`6d192757`](https://github.com/nervosnetwork/ckb/commit/6d192757aa2e4f34ebdc70b522614df259d920ce)) | `8807e1cadebc2756...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000405/REPORT.enc.json) |
| [`BBH-2026-3-000406`](../../../findings/BBH-2026-3-000406/REPORT.md) | `S3` Low | `reported_private` | `0d24e3cf2e866fda...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000406/REPORT.enc.json) |
| [`BBH-2026-3-000407`](../../../findings/BBH-2026-3-000407/REPORT.md) | `S3` Low | `reported_private` | `d56cf012ffa2d66e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000407/REPORT.enc.json) |
| [`BBH-2026-3-000408`](../../../findings/BBH-2026-3-000408/REPORT.md) | `S3` Low | **Fixed** ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`49cd4145`](https://github.com/nervosnetwork/ckb/commit/49cd4145c4ade9ecf66b9f8a453a465cd2f33eec)) | `f32aedd695440c42...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000408/REPORT.enc.json) |
| [`BBH-2026-3-000409`](../../../findings/BBH-2026-3-000409/REPORT.md) | `S3` Low | `reported_private` | `c2508a294397ec34...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000409/REPORT.enc.json) |
| [`BBH-2026-3-000410`](../../../findings/BBH-2026-3-000410/REPORT.md) | `S3` Low | `reported_private` | `699361c9dab4fe00...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000410/REPORT.enc.json) |
| [`BBH-2026-3-000411`](../../../findings/BBH-2026-3-000411/REPORT.md) | `S3` Low | `reported_private` | `5659ab9088310110...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000411/REPORT.enc.json) |
| [`BBH-2026-4-000412`](../../../findings/BBH-2026-4-000412/REPORT.md) | `S4` Info | `reported_private` | `6b8f41e995aa3a11...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000412/REPORT.enc.json) |
| [`BBH-2026-4-000413`](../../../findings/BBH-2026-4-000413/REPORT.md) | `S4` Info | `reported_private` | `c32473c852702d97...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000413/REPORT.enc.json) |
| [`BBH-2026-4-000414`](../../../findings/BBH-2026-4-000414/REPORT.md) | `S4` Info | `reported_private` | `571ce1eb8fad9012...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000414/REPORT.enc.json) |
| [`BBH-2026-4-000415`](../../../findings/BBH-2026-4-000415/REPORT.md) | `S4` Info | `reported_private` | `1194bbd9237c2239...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000415/REPORT.enc.json) |
| [`BBH-2026-4-000416`](../../../findings/BBH-2026-4-000416/REPORT.md) | `S4` Info | `reported_private` | `17ce3568a1a18b25...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000416/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```

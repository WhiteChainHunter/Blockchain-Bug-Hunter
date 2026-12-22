# Security Audit Report — `Neptune-Crypto/neptune-core`

- **Repository**: [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core)
- **Pinned Commit**: [`ebfeacf388ebaae1b48bf5e71dc26595e70de749`](https://github.com/Neptune-Crypto/neptune-core/tree/ebfeacf388ebaae1b48bf5e71dc26595e70de749) (`v0.21.0+`)
- **Protocol Type**: Privacy L1 PoW / STARK / Mutator Set
- **Audit Date**: `2026-12-22`
- **Scope**: 10-layer mathematical soundness, consensus, Triton-VM/TASM proof recursion, mutator set, P2P/sync, archival storage, RPC, and wallet/CLI white-box audit.

---

## Group A — Time-Locked Encrypted Advisories (`S0`–`S1`, 7-Day Coordinated Disclosure)

All 5 mainnet-reachable `S0`/`S1` findings have been submitted privately to `Neptune-Crypto/neptune-core` via GitHub Private Vulnerability Reporting with a **7-day disclosure window** (`2026-12-22` → `2026-12-29`).

Instead of empty placeholders, every advisory below is published as an authenticated **AES-256-GCM** encrypted payload derived via **HKDF-SHA256** from a 128-byte master key (`NEP-2026`, key fingerprint `SHA-256`: `430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2`). On or after **`2026-12-29`** (or earlier upon patch release), releasing the 128-byte `NEP-2026` key transparently decrypts and verifies every original report against its committed SHA-256 hash using [`tools/crypto_seal.py`](../../../tools/crypto_seal.py).

| ID | Severity | Layer(s) | Plaintext SHA-256 (Prefix) | Encrypted Envelope | Private Advisory |
| :--- | :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000016`](../../../findings/BBH-2026-0-000016/REPORT.md) | `S0` Critical | L1, L4 | `660ccfd152259df0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000016/REPORT.enc.json) | [`GHSA-5v9g-5w86-mv4h`](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-5v9g-5w86-mv4h) |
| [`BBH-2026-0-000017`](../../../findings/BBH-2026-0-000017/REPORT.md) | `S0` Critical | L1, L5 | `530a3d786a87fb41...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000017/REPORT.enc.json) | [`GHSA-8vgc-xcm3-77pv`](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-8vgc-xcm3-77pv) |
| [`BBH-2026-1-000018`](../../../findings/BBH-2026-1-000018/REPORT.md) | `S1` High | L5 | `4909a3a24894391d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000018/REPORT.enc.json) | [`GHSA-vhpw-4pc5-m9m9`](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-vhpw-4pc5-m9m9) |
| [`BBH-2026-1-000019`](../../../findings/BBH-2026-1-000019/REPORT.md) | `S1` High | L6, L9 | `e6b3cd3a97505f59...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000019/REPORT.enc.json) | [`GHSA-c83h-rg6h-vpcg`](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-c83h-rg6h-vpcg) |
| [`BBH-2026-1-000020`](../../../findings/BBH-2026-1-000020/REPORT.md) | `S1` High | L5 | `99fbe3eb1c0149dc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000020/REPORT.enc.json) | [`GHSA-rhpv-r8gh-rjf7`](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-rhpv-r8gh-rjf7) |

---

## Group B — Public Low & Informational Findings (`S3`–`S4`)

These local DB, CLI, archival crash-recovery, boundary-correctness, and defense-in-depth findings carry no live-mainnet 0-day exploit risk and are published openly alongside consolidated per-severity upstream issues.

| ID | Severity | Layer(s) | Summary |
| :--- | :--- | :---: | :--- |
| [`BBH-2026-3-000028`](../../../findings/BBH-2026-3-000028/REPORT.md) | `S3` Low | L4 | DbtMap::clear() unconditionally panics on persisted non-empty maps after reopen |
| [`BBH-2026-3-000029`](../../../findings/BBH-2026-3-000029/REPORT.md) | `S3` Low | L1, L5 | AbsoluteIndexSet::aocl_range() unchecked u128 overflow, history pagination overflow & unbounded RPC batch arrays |
| [`BBH-2026-3-000030`](../../../findings/BBH-2026-3-000030/REPORT.md) | `S3` Low | L4 | Archival blk{N}.dat crash-recovery brick, FileRecord::add min/max typos, unchecked store_block .unwrap() & RPC get_aocl_leaf excludes index 0 |
| [`BBH-2026-3-000031`](../../../findings/BBH-2026-3-000031/REPORT.md) | `S3` Low | L1, L4 | neptune-cli off-chain filename collision, concurrent personal_send race, consolidate() panic, PrimitiveWitness::validate gaps & Coin::fmt panic |
| [`BBH-2026-3-000032`](../../../findings/BBH-2026-3-000032/REPORT.md) | `S3` Low | L1, L4 | Off-by-one hardfork/lustration mempool checks, LinkTx orphan retention & txid collision, BigRational::new_raw unreduced fractions, RustyUtxoIndex reorg overwrite & rejected-tx broadcast |
| [`BBH-2026-4-000033`](../../../findings/BBH-2026-4-000033/REPORT.md) | `S4` Info | L4, L9 | Defense-in-depth hardening bundle (AMS batch_remove intra-batch duplicates, BFE release-date addition, 64-bit AES-GCM nonces, non-constant-time RPC cookie, Identify observed_addr & source_limits growth) |

---

## Verified Clean Areas (Highlights)

- **Core Mutator Set Cryptography (`neptune-mutator-set`)**: SWBF commitment hashing, AOCL append-only Merkle structure, and removal record integrity proofs uphold core soundness invariants (modulo the `aocl_range` `u128` overflow hardening item in `BBH-2026-3-000029` and pre-proof unpack limits tracked privately).
- **Basic Balance Conservation (`NativeCurrency`)**: Conservation of value across standard UTXO spends and non-negative output amounts is enforced in TASM type scripts.
- **Deduplication**: Existing open upstream issue `#948` (*Possible loss of upgrade priority when caching merge inputs*) was confirmed and excluded from this report to prevent duplicates.

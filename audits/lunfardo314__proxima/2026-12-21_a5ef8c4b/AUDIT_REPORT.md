# Proxima (`lunfardo314/proxima`) Public Soundness & Security Audit Overview

> **Defensive Security Notice**: This public overview covers verified non-exploitable, local CLI/wallet, diagnostic, and defensive hardening findings audited against `lunfardo314/proxima` at pinned commit `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`). All verification tests were executed strictly offline in isolated unit-test environments.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Protocol Architecture** | UTXO-DAG (Tangle) cooperative PoS ledger with embedded EasyFL constraint VM |
| **Audit Date** | `2026-12-21` |
| **Applicable Layers** | `L1`–`L5`, `L9` (Ed25519 / RFC 9381 ECVRF), `L10` (`L6`–`L8` ZK/STARK: `N/A`) |

## Published Findings Summary

| Finding ID | Severity | Layer(s) | Summary |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-2-000001`](../../../findings/BBH-2026-2-000001/REPORT.md) | `S2` Medium | `L1` | `proxi`: post-confirmation `DustChange` silently diverts change to `--target` or overpays fees bypassing `tag_along.max_fee`, plus `uint64` underflow in max-balance mode |
| [`BBH-2026-3-000002`](../../../findings/BBH-2026-3-000002/REPORT.md) | `S3` Low | `L4` | `multistate`: `Readable.ScanState` unconditionally self-deadlocks inside `IterateUTXOs`; `FetchSummarySupply` panics on discontinued sequencers |
| [`BBH-2026-3-000003`](../../../findings/BBH-2026-3-000003/REPORT.md) | `S3` Low | `L1` | `api` & `proxi`: unclamped `profit_cut > 1000` underflows `uint16` `ShareLeft` and `seqTolerance` to `65535` |
| [`BBH-2026-3-000004`](../../../findings/BBH-2026-3-000004/REPORT.md) | `S3` Low | `L1, L4` | `ledger`: off-by-one signed underflow check in `Amounts.AddToVector`, `NewOutputID` upper bound, and `TxSequencerDataBytes` length mismatch |
| [`BBH-2026-3-000005`](../../../findings/BBH-2026-3-000005/REPORT.md) | `S3` Low | `L4` | `core`: unprotected `uint32` slot subtraction underflows on clock step-back (`memdag`, `forward_sync`) and `tippool` `LastBranchTxID` overwrite |

## Verified Clean Highlights

During review of `v1.9.6` (`a5ef8c4b`), the following subsystems were verified sound against their documented invariants:

- **ECVRF (`util/vrf`)**: RFC 9381 ECVRF-EDWARDS25519-SHA512-TAI rejects small-order public keys, enforces canonical `s`, clears cofactor in `proofToHash`, and chains branch VRF messages on `beta` (`upgrade3.easyfl`).
- **Oracle Data Core (`ledger/oracle/oracle.go` & `api/oracledata/oracledata.html`)**: Canonical `DeclaredSet` sorting/deduplication, exact `tupleSize` boundary calculation up to `MaxDataSize = 32768`, and HTML output escaping on `/oracle_data`.
- **Signature Lock Reference Ordering (`ledger/def/lock_signature.easyfl`)**: Strict index ordering (`$0 < selfOutputIndex`) prevents reference cycles.
- **Native Token Structural Conservation (`ledger/native_token.go`, `ledger/transaction/native_tokens.go`)**: Top-level structural scanning and `_predecessorFoundrySupply` inline checks prevent counterfeit minting.
- **Signer-Bound Preimage (`ledger/txbuildercore/sign.go`)**: v6+ `SignerBoundPreimage` binds signer `HolderID` and length-prefixes all non-signature elements.
- **Snapshot Download Filename Sanitization (`api/client/client.go`)**: Strictly rejects path separators and dot-prefixed filenames.

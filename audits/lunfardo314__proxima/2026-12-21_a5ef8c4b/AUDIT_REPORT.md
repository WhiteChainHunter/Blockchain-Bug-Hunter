# Proxima (`lunfardo314/proxima`) Soundness & Security Audit Report

> **Defensive Security Notice**: Purely defensive mathematical soundness and code security review of `lunfardo314/proxima` at pinned commit `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`, pre-launch test network). All writeups focus exclusively on root-cause invariants, offline unit regression tests, and remediation guidance—no live-network exploit scripts or attack payloads are included.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Protocol Architecture** | UTXO-DAG (Tangle) cooperative PoS ledger with embedded EasyFL constraint VM |
| **Audit Date** | `2026-12-21` |
| **Applicable Layers** | `L1`–`L5`, `L9` (Ed25519 / RFC 9381 ECVRF), `L10` (`L6`–`L8` ZK/STARK: `N/A`) |

## Verified Findings Summary (Sorted by Severity)

| Finding ID | Severity | Layer(s) | Summary |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-0-000006`](../../../findings/BBH-2026-0-000006/REPORT.md) | `S0` Critical | `L1` | `ledger`: signed `int64` vs unsigned EasyFL `FrozenCoverageBound` differential bypasses `CheckFrozenCoverageBound` and inflation bounds |
| [`BBH-2026-0-000007`](../../../findings/BBH-2026-0-000007/REPORT.md) | `S0` Critical | `L1, L4` | `ledger`: missing `StemAccountID` (`0x00`) validation on produced stem outputs causes `GetStemOutput()` panic and DB crash-loop |
| [`BBH-2026-0-000008`](../../../findings/BBH-2026-0-000008/REPORT.md) | `S0` Critical | `L4` | `multistate`: `mutationDelChain.timestamp()` calls `base.T(0xffffffff, 0xff)` causing unconditional panic in `Mutations.Lines()` |
| [`BBH-2026-1-000009`](../../../findings/BBH-2026-1-000009/REPORT.md) | `S1` High | `L3` | `core/vertex`: `PastCone.sharedPart` and `DAGDeltaValues` do not check unspent status of `latest[seqID]`, allowing same-slot capital amplification |
| [`BBH-2026-1-000010`](../../../findings/BBH-2026-1-000010/REPORT.md) | `S1` High | `L3` | `sequencer/v3`: holdback / `lateBranches` policy bypassed by Move #2 `RanksAtLeast` override, 2-branch threshold, non-seq wrapper, and tippool shadowing |
| [`BBH-2026-1-000011`](../../../findings/BBH-2026-1-000011/REPORT.md) | `S1` High | `L2` | `multistate` & `snapshot_restore`: unlisted past upgrade library acceptance, unverified slot-0 library, non-atomic `DeleteDatabase`, and single-source snapshot trust |
| [`BBH-2026-1-000012`](../../../findings/BBH-2026-1-000012/REPORT.md) | `S1` High | `L5` | `api`: `uint32` wraparound infinite loop in `dag_explorer/slot` and `checkSourceShape` comment/batch bypasses in `/api/v1/eval` |
| [`BBH-2026-1-000013`](../../../findings/BBH-2026-1-000013/REPORT.md) | `S1` High | `L2, L4, L5` | `core` & `api`: concurrency panics/deadlocks (`IsConsumedInThePastPath`, recursive `RLock`, `OnExitOnce`, `Branches`) and Oracle API prefix resolution failures |
| [`BBH-2026-1-000014`](../../../findings/BBH-2026-1-000014/REPORT.md) | `S1` High | `L1, L5` | `ledger`, `txinput_queue` & `txstore`: historical `DayStores` fan-out, `txinput_queue` admission/pace/`mineSolutions` gaps, and deposit-exempt output bounds |
| [`BBH-2026-2-000001`](../../../findings/BBH-2026-2-000001/REPORT.md) | `S2` Medium | `L1` | `proxi`: post-confirmation `DustChange` silently diverts change or overpays fees, plus `uint64` underflow in max-balance mode |
| [`BBH-2026-2-000015`](../../../findings/BBH-2026-2-000015/REPORT.md) | `S2` Medium | `L3, L5` | `peering`, `api` & `sequencer`: per-stream rate limiting, `TopUpDelegationRequest` reserve check, `/dashboard` & `/peers` escaping, and query/WS bounds |
| [`BBH-2026-3-000002`](../../../findings/BBH-2026-3-000002/REPORT.md) | `S3` Low | `L4` | `multistate`: `Readable.ScanState` unconditionally self-deadlocks inside `IterateUTXOs`; `FetchSummarySupply` panics on discontinued sequencers |
| [`BBH-2026-3-000003`](../../../findings/BBH-2026-3-000003/REPORT.md) | `S3` Low | `L1` | `api` & `proxi`: unclamped `profit_cut > 1000` underflows `uint16` `ShareLeft` and `seqTolerance` to `65535` |
| [`BBH-2026-3-000004`](../../../findings/BBH-2026-3-000004/REPORT.md) | `S3` Low | `L1, L4` | `ledger`: off-by-one signed underflow check in `Amounts.AddToVector`, `NewOutputID` bounds, and `TxSequencerDataBytes` length mismatch |
| [`BBH-2026-3-000005`](../../../findings/BBH-2026-3-000005/REPORT.md) | `S3` Low | `L4` | `core`: unprotected `uint32` slot subtraction underflows on clock step-back (`memdag`, `forward_sync`) and `tippool` `LastBranchTxID` overwrite |

## Verified Clean Highlights

- **ECVRF (`util/vrf`)**: RFC 9381 ECVRF-EDWARDS25519-SHA512-TAI rejects small-order public keys, enforces canonical `s`, clears cofactor in `proofToHash`, and chains branch VRF messages on `beta` (`upgrade3.easyfl`).
- **Oracle Data Core (`ledger/oracle/oracle.go` & `api/oracledata/oracledata.html`)**: Canonical `DeclaredSet` sorting/deduplication, exact `tupleSize` boundary calculation up to `MaxDataSize = 32768`, and HTML output escaping on `/oracle_data`.
- **Signature Lock Reference Ordering (`ledger/def/lock_signature.easyfl`)**: Strict index ordering (`$0 < selfOutputIndex`) prevents reference cycles.
- **Native Token Structural Conservation (`ledger/native_token.go`, `ledger/transaction/native_tokens.go`)**: Top-level structural scanning and `_predecessorFoundrySupply` inline checks prevent counterfeit minting.
- **Signer-Bound Preimage (`ledger/txbuildercore/sign.go`)**: v6+ `SignerBoundPreimage` binds signer `HolderID` and length-prefixes all non-signature elements.
- **Snapshot Download Filename Sanitization (`api/client/client.go`)**: Strictly rejects path separators and dot-prefixed filenames.

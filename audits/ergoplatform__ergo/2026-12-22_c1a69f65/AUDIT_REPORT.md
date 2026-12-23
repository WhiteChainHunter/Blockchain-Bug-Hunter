# Ergo (`ergoplatform/ergo`) 10-Layer Protocol Security Audit Report

> **Coordinated Disclosure & Proof-of-Audit Notice**: Purely defensive 10-layer white-box security audit of `ergoplatform/ergo` (`v6.0.8` / `master`, pinned commit `c1a69f65df2228ce26b7d1c2360b472ef79fc55c`). Across **33 verified findings** (`7 S0 Critical`, `10 S1 High`, `12 S2 Medium`, `3 S3 Low`, `1 S4 Info`):
> - **All 17 `S0`/`S1` findings (`BBH-2026-0-000315`..`BBH-2026-1-000331`)** are strictly embargoed and sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`ERG-2026`** (fingerprint `SHA-256`: `6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6`) as a zero-disclosure timestamped proof-of-audit commitment while private coordinated disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). Scheduled unlock: **`2027-01-23`** (or earlier upon official patch release; extendable upon maintainer acknowledgement).
> - **All 16 `S2`/`S3`/`S4` findings (`BBH-2026-2-000332`..`BBH-2026-4-000347`)** are published defensively in plaintext and reported via bundled upstream GitHub Issues [ergoplatform/ergo#3032](https://github.com/ergoplatform/ergo/issues/3032) (`S2` Medium) and [ergoplatform/ergo#3033](https://github.com/ergoplatform/ergo/issues/3033) (`S3` Low & `S4` Info).

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Protocol Architecture** | UTXO / ErgoScript (Sigma) L1 PoW (Autolykos v2 / NIPoPoW / AVL+, Scala) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Applicable Layers** | `L1`–`L10` |
| **S0/S1 Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)) — Sealed (`ERG-2026`, unlock `2027-01-23`) |
| **S2–S4 Disclosure Channel** | Public GitHub Issues ([#3032](https://github.com/ergoplatform/ergo/issues/3032), [#3033](https://github.com/ergoplatform/ergo/issues/3033)) & Companion PVR ([GHSA-qjg9-pvww-3gxw](https://github.com/ergoplatform/ergo/security/advisories/GHSA-qjg9-pvww-3gxw)) |
| **Total Verified Findings** | **33** (`7 S0` · `10 S1` · `12 S2` · `3 S3` · `1 S4`) |

## Sealed `S0`/`S1` Advisories (17 Encrypted Under `ERG-2026` · Unlockable `2027-01-23`)

| Finding ID | Severity | Layer(s) | Status | Plaintext SHA-256 (Prefix) | Envelope | Scope |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [`BBH-2026-0-000315`](../../../findings/BBH-2026-0-000315/REPORT.md) | `S0` Critical | `L1, L3, L4` | `reported_private` | `75d3fd64208365b9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000315/REPORT.enc.json) | Consensus / PoW Verification & Block Version Layer |
| [`BBH-2026-0-000316`](../../../findings/BBH-2026-0-000316/REPORT.md) | `S0` Critical | `L1, L5, L6` | `reported_private` | `861acf738dd46f15...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000316/REPORT.enc.json) | Consensus / System Parameters Validation Layer |
| [`BBH-2026-0-000317`](../../../findings/BBH-2026-0-000317/REPORT.md) | `S0` Critical | `L1, L2, L4` | `reported_private` | `7139dbf07ca22dea...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000317/REPORT.enc.json) | Consensus / Witness Commitment & Block Validity Layer |
| [`BBH-2026-0-000318`](../../../findings/BBH-2026-0-000318/REPORT.md) | `S0` Critical | `L1, L5, L6` | `reported_private` | `0399e2df351d1246...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000318/REPORT.enc.json) | Consensus / Soft-Fork Activation Governance Layer |
| [`BBH-2026-0-000319`](../../../findings/BBH-2026-0-000319/REPORT.md) | `S0` Critical | `L1, L2, L3, L7` | `reported_private` | `b0751b323b3d4db2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000319/REPORT.enc.json) | Consensus / Light-Client & Superblock Proof Verification Layer |
| [`BBH-2026-0-000320`](../../../findings/BBH-2026-0-000320/REPORT.md) | `S0` Critical | `L4, L7, L8` | `reported_private` | `09c26da9ca2074a1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000320/REPORT.enc.json) | P2P Serialization / Snapshot Deserialization Layer |
| [`BBH-2026-0-000321`](../../../findings/BBH-2026-0-000321/REPORT.md) | `S0` Critical | `L4, L7` | `reported_private` | `fc56ae0e51d468df...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000321/REPORT.enc.json) | P2P Framing / Inbound Buffer Resource Layer |
| [`BBH-2026-1-000322`](../../../findings/BBH-2026-1-000322/REPORT.md) | `S1` High | `L1, L6` | `reported_private` | `e8876258d64d1bb4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000322/REPORT.enc.json) | Consensus / Parameter Voting & Governance Layer |
| [`BBH-2026-1-000323`](../../../findings/BBH-2026-1-000323/REPORT.md) | `S1` High | `L1, L5` | `reported_private` | `b9dc7b2dcdc511f0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000323/REPORT.enc.json) | Consensus / Monetary & Re-Emission Enforcement Layer |
| [`BBH-2026-1-000324`](../../../findings/BBH-2026-1-000324/REPORT.md) | `S1` High | `L1, L4` | `reported_private` | `019978f71ce3eb01...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000324/REPORT.enc.json) | Consensus / Extension Deserialization & Size Accounting Layer |
| [`BBH-2026-1-000325`](../../../findings/BBH-2026-1-000325/REPORT.md) | `S1` High | `L1, L3, L8` | `reported_private` | `e3728a33568db43a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000325/REPORT.enc.json) | Consensus / Fork-Choice & Difficulty Retargeting Index Layer |
| [`BBH-2026-1-000326`](../../../findings/BBH-2026-1-000326/REPORT.md) | `S1` High | `L2, L7, L8` | `reported_private` | `6dd0aa3297d48aa4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000326/REPORT.enc.json) | State Bootstrap / Authenticated Data Structure Integrity Layer |
| [`BBH-2026-1-000327`](../../../findings/BBH-2026-1-000327/REPORT.md) | `S1` High | `L1, L8` | `reported_private` | `b45896bffac523ab...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000327/REPORT.enc.json) | State Bootstrap / Epoch Context Reconstruction Layer |
| [`BBH-2026-1-000328`](../../../findings/BBH-2026-1-000328/REPORT.md) | `S1` High | `L7, L9` | `reported_private` | `90c0c555678fbd06...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000328/REPORT.enc.json) | HTTP API / Unauthenticated Resource Bounds Layer |
| [`BBH-2026-1-000329`](../../../findings/BBH-2026-1-000329/REPORT.md) | `S1` High | `L7` | `reported_private` | `1088e209c9466347...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000329/REPORT.enc.json) | P2P / Sync & Modifier Delivery Tracking Layer |
| [`BBH-2026-1-000330`](../../../findings/BBH-2026-1-000330/REPORT.md) | `S1` High | `L7` | `reported_private` | `bb98eda895f8b1e1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000330/REPORT.enc.json) | P2P / Peer Reputation & Ban Enforcement Layer |
| [`BBH-2026-1-000331`](../../../findings/BBH-2026-1-000331/REPORT.md) | `S1` High | `L7, L8` | `reported_private` | `646c97093b87511a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000331/REPORT.enc.json) | P2P / Peer Database Management & Handshake Layer |

## Publicly Reported `S2`–`S4` Findings (16 Disclosed via GitHub Issues `#3032` & `#3033`)

| Finding ID | Severity | Layer(s) | Status | Upstream | Summary |
| :--- | :---: | :---: | :---: | :---: | :--- |
| [`BBH-2026-2-000332`](../../../findings/BBH-2026-2-000332/REPORT.md) | `S2` Medium | `L1, L8` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | avldb/state: VersionedLDBAVLStorage.rollback silently discards LDBVersionedStore.rollbackTo failures via unit-widening & Array[Byte] identity check (DigestState.rollbackTo calls store.clean before require fails) |
| [`BBH-2026-2-000333`](../../../findings/BBH-2026-2-000333/REPORT.md) | `S2` Medium | `L9, L10` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | http/api (ScriptApiRoute): Unauthenticated wallet public key disclosure (myPubKey_0..99) via /script/p2sAddress & /script/p2shAddress and caller-supplied costLimit in /script/executeWithContext |
| [`BBH-2026-2-000334`](../../../findings/BBH-2026-2-000334/REPORT.md) | `S2` Medium | `L1, L8` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | nodeView/state (UtxoState): UtxoState.applyModifier commits state to disk before verifying ADProofsRoot while keepVersions == 0, causing node crash and invalid-block persistence on restart |
| [`BBH-2026-2-000335`](../../../findings/BBH-2026-2-000335/REPORT.md) | `S2` Medium | `L1, L8` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | nodeView/state (DigestState): DigestState.validateTransactions silently discards ADProofs, stateRoot, and double-spend validation below checkpointHeight |
| [`BBH-2026-2-000336`](../../../findings/BBH-2026-2-000336/REPORT.md) | `S2` Medium | `L5, L7` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | nodeView/mempool: Mempool protocol logic defects (RBF Set.map weight collapse, stale double-spends retained, self-invalidating RBF, exponential updateFamily DFS, stats wipe on invalid tx) |
| [`BBH-2026-2-000337`](../../../findings/BBH-2026-2-000337/REPORT.md) | `S2` Medium | `L7, L8` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | local (MempoolAuditor): Permanent MempoolAuditor deadlock on any CleanupWorker Future failure |
| [`BBH-2026-2-000338`](../../../findings/BBH-2026-2-000338/REPORT.md) | `S2` Medium | `L5, L9` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | mining (CandidateGenerator): Crash & candidate wipe via unauthenticated /mining/solution, block-packing stall on invalid feeTx, and StorageRentClaimBuilder feeDust miscalculation |
| [`BBH-2026-2-000339`](../../../findings/BBH-2026-2-000339/REPORT.md) | `S2` Medium | `L8, L10` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | nodeView/wallet: Broken minConfirmations filter (missing state.fullHeight), non-atomic mining reward resolution lost on reorg, and premature WalletRegistry.cache mutation |
| [`BBH-2026-2-000340`](../../../findings/BBH-2026-2-000340/REPORT.md) | `S2` Medium | `L1, L8` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | nodeView/history: reportModifierIsInvalid drops validityRow in header-only branch, leaves stale heightIdsKey, omits Extension, and HistoryStorage.remove swallows errors |
| [`BBH-2026-2-000341`](../../../findings/BBH-2026-2-000341/REPORT.md) | `S2` Medium | `L9` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | http/api (Auth/CORS): corsAllowedOrigin ignored (* + Allow-Credentials: true), non-constant-time API key hash comparison, weak default mainnet apiKeyHash on 0.0.0.0:9053 |
| [`BBH-2026-2-000342`](../../../findings/BBH-2026-2-000342/REPORT.md) | `S2` Medium | `L7, L8, L9` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | network / state: Cross-thread data races on actor-owned mutable state (DeliveryTracker, ErgoSyncTracker, NetworkController.connections, UtxoSetSnapshotProcessor) |
| [`BBH-2026-2-000343`](../../../findings/BBH-2026-2-000343/REPORT.md) | `S2` Medium | `L7` | `issue_opened` | [#3032](https://github.com/ergoplatform/ergo/issues/3032) | network (ModifiersReq): Response amplification in modifiersReq via duplicate IDs and unbounded availableManifests / nipopowProviders maps |
| [`BBH-2026-3-000344`](../../../findings/BBH-2026-3-000344/REPORT.md) | `S3` Low | `L8` | `issue_opened` | [#3033](https://github.com/ergoplatform/ergo/issues/3033) | nodeView/state (SnapshotsDb): SnapshotsDb.pruneSnapshots deletes subtrees shared with non-latest retained snapshots |
| [`BBH-2026-3-000345`](../../../findings/BBH-2026-3-000345/REPORT.md) | `S3` Low | `L4, L6` | `issue_opened` | [#3033](https://github.com/ergoplatform/ergo/issues/3033) | ergo-core / avldb: Parameters.MaxBlockSizeMax omitted from Parameters.maxValues & infinite recursion in ByteArrayUtils.BYTE_ARRAY_COMPARATOR.compare |
| [`BBH-2026-3-000346`](../../../findings/BBH-2026-3-000346/REPORT.md) | `S3` Low | `L8, L10` | `issue_opened` | [#3033](https://github.com/ergoplatform/ergo/issues/3033) | ergo-wallet / avldb: Wallet keystore hardening & storage resource defects (cipherParams, FD/iterator leaks, 0644 permissions, key zeroing, addScan Short wrap, processSnapshot unlock) |
| [`BBH-2026-4-000347`](../../../findings/BBH-2026-4-000347/REPORT.md) | `S4` Info | `L5` | `issue_opened` | [#3033](https://github.com/ergoplatform/ergo/issues/3033) | ergo-wallet (Storage Rent): 32-bit signed Int overflow in ErgoInterpreter.checkExpiredBox positive-wrap discount (3,436-4,096 byte boxes) & StorageRentClaimBuilder feeDust VLQ under-estimation |

## Cryptographic Verification (`ERG-2026`)

All 17 sealed `S0`/`S1` advisories share the 128-byte `ERG-2026` master key (`SHA-256` fingerprint `6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6`) with per-finding `HKDF-SHA256` subkeys and AAD-bound `plaintext_sha256` commitments. Once `ERG-2026` is released on or after `2027-01-23` (or earlier upon official patch release), anyone can independently verify and decrypt the entire batch:

```bash
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```

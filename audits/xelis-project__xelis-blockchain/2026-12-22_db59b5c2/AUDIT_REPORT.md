# XELIS (`xelis-project/xelis-blockchain`) 10-Layer White-Box Security Audit Report

> **Defensive Security & Disclosure Notice**: Purely defensive 10-layer white-box security audit of `xelis-project/xelis-blockchain` at pinned commit `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`). All `14` live-mainnet `S0`/`S1` findings are submitted privately via GitHub Private Vulnerability Reporting (bundled by severity) and published here as **AES-256-GCM sealed ciphertexts** (`XEL-2026`, 128-byte key, 7-day coordinated disclosure window unlocking `2026-12-29`). The remaining `13` `S2`–`S4` findings are reported upstream via one constructive public GitHub Issue per severity and published defensively below.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) |
| **Pinned Commit** | `db59b5c246ab0e40386d6c241dcd77f0aea84b10` (`v1.25.0 (verified unfixed on dev d4486297)`) |
| **Protocol Architecture** | Privacy BlockDAG L1 PoW (XelisHash) / Twisted ElGamal / Bulletproofs+ / Smart Contract VM |
| **Audit Date** | `2026-12-22` |
| **Upstream PVR Status** | `private-vulnerability-reporting: true` |
| **Total Confirmed Findings** | **27** (`5 S0`, `9 S1`, `7 S2`, `6 S3`, `0 S4`) |

- **Branch / PR Cross-Check**: All 27 findings were audited at v1.25.0 (master db59b5c2) and cross-checked against origin/dev (d4486297, 2026-12-21); 3 bugs already fixed on dev (copy-by-value deposit drop, Sled scan_prefix_raw, Snapshot::is_empty) were excluded.

## Confirmed Findings Summary (Sorted by Severity)

| Finding ID | Severity | Layer(s) | Summary |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-0-000109`](../../../findings/BBH-2026-0-000109/REPORT.md) | `S0 Critical` | `L2, L3` | Encrypted S0 Critical Advisory — MultiSig & DAG Execution Layer (XEL-2026) |
| [`BBH-2026-0-000110`](../../../findings/BBH-2026-0-000110/REPORT.md) | `S0 Critical` | `L2, L3` | Encrypted S0 Critical Advisory — Transaction State Atomicity Layer (XEL-2026) |
| [`BBH-2026-0-000111`](../../../findings/BBH-2026-0-000111/REPORT.md) | `S0 Critical` | `L3` | Encrypted S0 Critical Advisory — BlockDAG Ordering & Validation Layer (XEL-2026) |
| [`BBH-2026-0-000112`](../../../findings/BBH-2026-0-000112/REPORT.md) | `S0 Critical` | `L4` | Encrypted S0 Critical Advisory — Fast Sync / Bootstrap State Integrity Layer (XEL-2026) |
| [`BBH-2026-0-000113`](../../../findings/BBH-2026-0-000113/REPORT.md) | `S0 Critical` | `L4` | Encrypted S0 Critical Advisory — P2P Chain Synchronization Liveness Layer (XEL-2026) |
| [`BBH-2026-1-000114`](../../../findings/BBH-2026-1-000114/REPORT.md) | `S1 High` | `L6, L7` | Encrypted S1 High Advisory — Smart Contract VM Storage Gas Metering Layer (XEL-2026) |
| [`BBH-2026-1-000115`](../../../findings/BBH-2026-1-000115/REPORT.md) | `S1 High` | `L2, L3` | Encrypted S1 High Advisory — DAG Traversal Complexity Layer (XEL-2026) |
| [`BBH-2026-1-000116`](../../../findings/BBH-2026-1-000116/REPORT.md) | `S1 High` | `L3` | Encrypted S1 High Advisory — BlockDAG Base Selection & Caching Layer (XEL-2026) |
| [`BBH-2026-1-000117`](../../../findings/BBH-2026-1-000117/REPORT.md) | `S1 High` | `L4` | Encrypted S1 High Advisory — P2P Peer Misbehavior Enforcement Layer (XEL-2026) |
| [`BBH-2026-1-000118`](../../../findings/BBH-2026-1-000118/REPORT.md) | `S1 High` | `L5` | Encrypted S1 High Advisory — Mempool Pre-Signature Validation & Lock Contention Layer (XEL-2026) |
| [`BBH-2026-1-000119`](../../../findings/BBH-2026-1-000119/REPORT.md) | `S1 High` | `L8` | Encrypted S1 High Advisory — Storage Snapshot Atomicity Layer (XEL-2026) |
| [`BBH-2026-1-000120`](../../../findings/BBH-2026-1-000120/REPORT.md) | `S1 High` | `L8` | Encrypted S1 High Advisory — Nested Snapshot & Cache Consistency Layer (XEL-2026) |
| [`BBH-2026-1-000121`](../../../findings/BBH-2026-1-000121/REPORT.md) | `S1 High` | `L9` | Encrypted S1 High Advisory — RPC Concurrency & Mining Endpoint Exposure Layer (XEL-2026) |
| [`BBH-2026-1-000122`](../../../findings/BBH-2026-1-000122/REPORT.md) | `S1 High` | `L10` | Encrypted S1 High Advisory — Wallet Reorg Integrity & XSWD Access Control Layer (XEL-2026) |
| [`BBH-2026-2-000123`](../../../findings/BBH-2026-2-000123/REPORT.md) | `S2 Medium` | `L3, L6` | xelis_daemon: cache-poisoning abort (BlockchainError::NoContractBalance) in get_contract_balance_for_gas when XELIS_ASSET is cached as None |
| [`BBH-2026-2-000124`](../../../findings/BBH-2026-2-000124/REPORT.md) | `S2 Medium` | `L2, L6` | xelis_daemon: same-block contract transfer + outgoing TX drops output_balance / BalanceType::Both, invalidating queued chained transactions |
| [`BBH-2026-2-000125`](../../../findings/BBH-2026-2-000125/REPORT.md) | `S2 Medium` | `L4` | xelis_daemon: P2P X25519 key exchange reuses ChaCha20-Poly1305 (key, nonce=0) across both peers, omits was_contributory check, and races on 1 GiB key rotation |
| [`BBH-2026-2-000126`](../../../findings/BBH-2026-2-000126/REPORT.md) | `S2 Medium` | `L5` | xelis_daemon: Mempool clean_up partial AccountCache desync, unsorted try_add_back_txs nonce drops on reorg, and inverted !orphan_event_tracked guard |
| [`BBH-2026-2-000127`](../../../findings/BBH-2026-2-000127/REPORT.md) | `S2 Medium` | `L9` | xelis_common / xelis_daemon: WebSocket X-Forwarded-For leftmost-IP limit bypass and inline notification backpressure stalling P2P and GetWork |
| [`BBH-2026-2-000128`](../../../findings/BBH-2026-2-000128/REPORT.md) | `S2 Medium` | `L10` | xelis_wallet: finalize_unsigned_transaction double-subtracts unconfirmed balance, leaves plaintext/ciphertext desynced, reuses nonce, and breaks non-multisig flows |
| [`BBH-2026-2-000129`](../../../findings/BBH-2026-2-000129/REPORT.md) | `S2 Medium` | `L10` | xelis_wallet: concurrent multi-asset nonce regression, contract-transfer double-counting, malicious-daemon infinite sync loops, non-CT BasicAuth & non-atomic set_password |
| [`BBH-2026-3-000130`](../../../findings/BBH-2026-3-000130/REPORT.md) | `S3 Low` | `L1, L6` | xelis_common: OpaqueRistrettoPoint violates Rust Eq/Hash contract across Compressed vs Decompressed representations |
| [`BBH-2026-3-000131`](../../../findings/BBH-2026-3-000131/REPORT.md) | `S3 Low` | `L6` | xelis_common: VM host-function return-type mismatches in ScheduledExecution::new_at_* and Contract::listen_event |
| [`BBH-2026-3-000132`](../../../findings/BBH-2026-3-000132/REPORT.md) | `S3 Low` | `L3, L6` | xelis_common / xelis_daemon: BTreeStore swapped empty-key validators and get_average_block_time_n timestamp underflow / div-by-zero |
| [`BBH-2026-3-000133`](../../../findings/BBH-2026-3-000133/REPORT.md) | `S3 Low` | `L10` | xelis_wallet: XSWD node_events disconnect task leak, pending-approval disconnect leak, and EncryptedStorage::search_transaction deserializing ciphertext |
| [`BBH-2026-3-000134`](../../../findings/BBH-2026-3-000134/REPORT.md) | `S3 Low` | `L8` | xelis_daemon: Sled delete_versioned_tree_below_topoheight key-slice bug & delete_block_by_hash column leaks |
| [`BBH-2026-3-000135`](../../../findings/BBH-2026-3-000135/REPORT.md) | `S3 Low` | `L9` | xelis_daemon / xelis_miner: RPC/GetWork/Miner operational bugs (last_invalid_block +=, non-shareable peer leak, unchecked supply subtraction, miner stats exit) |

## Verified Clean Highlights

- Ristretto255 canonical decompression & `Scalar::from_canonical_bytes` rejection of non-canonical scalars and identity keys.
- Sigma proofs & Bulletproofs+ `BatchCollector` verifier-random weighting, V2+ Merlin transcript binding, and `ArbitraryRangeProof` range checks.
- V7 gas allowance, `increase_gas_limit` pre-invoke balance check, `process_executions_at_block_end` recursion guard, Gamma rate filter fixed-point widths, and iterative bounded `ValueCell::read`.
- Wallet Argon2id (`128 MiB`, `p=4`, `t=16`) + XChaCha20-Poly1305 storage encryption, CRC32 mnemonic checksums, XSWD custom DB namespace prefixing, and RocksDB prefix iterator.

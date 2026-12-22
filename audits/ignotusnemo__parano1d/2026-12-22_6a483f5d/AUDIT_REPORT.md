# Parano1d / NOID (`ignotusnemo/parano1d`) Soundness & Security Audit Report

> **Defensive Security & Disclosure Notice**: Purely defensive 10-layer mathematical soundness and code security audit of `ignotusnemo/parano1d` at pinned commit `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`, ~485K LOC Rust). Both live-mainnet `S0` Critical findings (`BBH-2026-0-000064`, `BBH-2026-0-000065`) are submitted individually via GitHub Private Vulnerability Reporting and published here as **AES-256-GCM sealed ciphertexts** (`NOID-2026`, 128-byte key, 7-day coordinated disclosure window unlocking `2026-12-29`). The remaining 26 findings (`S1`–`S4`) are reported in a consolidated Private Vulnerability Report and published defensively below with concrete remediations (no weaponized exploit scripts or live-network attack payloads).

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Protocol Architecture** | Proof-Native L1 PoW / Binius-FRI / GKR / O(1) IVC / Native Finance |
| **Audit Date** | `2026-12-22` |
| **Applicable Layers** | `L1`–`L10` (all 10 layers applicable) |
| **Upstream PVR Status** | Enabled (`private-vulnerability-reporting: true`) |
| **Upstream Advisories** | `S0`: [`GHSA-7gq4-6hwv-2ffv`](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-7gq4-6hwv-2ffv) (`000064`), [`GHSA-hqgx-6w7m-8r68`](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-hqgx-6w7m-8r68) (`000065`); `S1`–`S4`: [`GHSA-gpjh-25x7-6qxh`](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) (`000066`–`000091`) |
| **Total Confirmed Findings** | **28** (`2 S0` sealed, `10 S1`, `6 S2`, `9 S3`, `1 S4`) |

## Confirmed Findings Summary (Sorted by Severity)

| Finding ID | Severity | Layer(s) | Summary |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-0-000064`](../../../findings/BBH-2026-0-000064/REPORT.md) | `S0 Critical` | `L1, L3` | Encrypted S0 Critical Advisory — Consensus & Difficulty Layer (NOID-2026) |
| [`BBH-2026-0-000065`](../../../findings/BBH-2026-0-000065/REPORT.md) | `S0 Critical` | `L4` | Encrypted S0 Critical Advisory — State Storage & Reorg Layer (NOID-2026) |
| [`BBH-2026-1-000066`](../../../findings/BBH-2026-1-000066/REPORT.md) | `S1 High` | `L6, L7` | noid_poseidon2b: GF(2^16) invariant subfield breaks active mainnet FeedForward Merkle compression in 2^16 calls and contradicts noid_soundness |
| [`BBH-2026-1-000067`](../../../findings/BBH-2026-1-000067/REPORT.md) | `S1 High` | `L7` | noid_recursive: unconstrained trade payout output ordering in sequential_trade/kernel.rs::bind_payout_actions causes IVC soundness break and consensus split |
| [`BBH-2026-1-000068`](../../../findings/BBH-2026-1-000068/REPORT.md) | `S1 High` | `L7` | noid_recursive: unconstrained trade funding input ordering in sequential_trade/kernel.rs::project_funding causes IVC soundness break and consensus split |
| [`BBH-2026-1-000069`](../../../findings/BBH-2026-1-000069/REPORT.md) | `S1 High` | `L7` | noid_recursive: missing amount != 0 constraints on ordinary inputs and change outputs in mainnet financial R1CS circuits (ops 48, 64, 65) |
| [`BBH-2026-1-000070`](../../../findings/BBH-2026-1-000070/REPORT.md) | `S1 High` | `L7` | noid_gkr / noid_recursive: missing inter-column batching challenge in verify_multi_batch_eval enables probability-1 forgery across all 8 exported killshot verifiers |
| [`BBH-2026-1-000071`](../../../findings/BBH-2026-1-000071/REPORT.md) | `S1 High` | `L5` | noid_node: permanent live-sync and mining livelock via forged TerminalObjectId pinning and unbounded Busy backoff |
| [`BBH-2026-1-000072`](../../../findings/BBH-2026-1-000072/REPORT.md) | `S1 High` | `L5` | noid_node: zero-PoW remote permanent mining halt via unvalidated FinalizedDivergence setting blocks_mining = true |
| [`BBH-2026-1-000073`](../../../findings/BBH-2026-1-000073/REPORT.md) | `S1 High` | `L5` | noid_p2p: global 64 MiB INBOUND_RESPONSE_BUDGET_BYTES starvation and honest-peer mass eviction via MempoolSyncCodec slow-loris |
| [`BBH-2026-1-000074`](../../../findings/BBH-2026-1-000074/REPORT.md) | `S1 High` | `L5, L8` | noid_node / noid_mempool: unbounded NewTx task spawning and zero-penalty CPU/heap/budget exhaustion via forged-proof spends of public UTXOs |
| [`BBH-2026-1-000075`](../../../findings/BBH-2026-1-000075/REPORT.md) | `S1 High` | `L8, L3` | noid_mempool / noid_miner / noid_chain: pending v2.1 financial NativeIntent survives fee-step decrease or domain expansion and stalls block template production |
| [`BBH-2026-2-000076`](../../../findings/BBH-2026-2-000076/REPORT.md) | `S2 Medium` | `L7, L10` | noid_gkr: historical mainnet V3 wallet authorization ZK leakage over GF(2^128) on reused pre-V2.1 addresses |
| [`BBH-2026-2-000077`](../../../findings/BBH-2026-2-000077/REPORT.md) | `S2 Medium` | `L8` | noid_mempool: dynamic FeeFloor contradicts exact financial fee equality, locking out token launches and NFT ops (48, 64, 65, 66) under congestion |
| [`BBH-2026-2-000078`](../../../findings/BBH-2026-2-000078/REPORT.md) | `S2 Medium` | `L8` | noid_mempool / noid_chain: zero-cost mempool exhaustion and transaction censorship via unmatchable TradeOwnerIntents (fee_rate = 0) and missing fee-based eviction |
| [`BBH-2026-2-000079`](../../../findings/BBH-2026-2-000079/REPORT.md) | `S2 Medium` | `L5` | noid_p2p: single-peer starvation of global 64 MiB OUTBOUND_RESPONSE_BUDGET_BYTES / ForkOriginTransfers and cross-topic GossipByteWindow block suppression |
| [`BBH-2026-2-000080`](../../../findings/BBH-2026-2-000080/REPORT.md) | `S2 Medium` | `L1, L3` | noid_chain: equal-work smaller-hash tie-break enables zero-proving-cost block stealing and selfish reorg attacks |
| [`BBH-2026-2-000081`](../../../findings/BBH-2026-2-000081/REPORT.md) | `S2 Medium` | `L9` | noid_rpc: external mining RPC predictable template_id, pre-PoW template destruction, and single-slot lockout enable griefing and prover CPU DoS |
| [`BBH-2026-3-000082`](../../../findings/BBH-2026-3-000082/REPORT.md) | `S3 Low` | `L9` | noid_gui: global 4-worker slow-loris and early 10 MiB pre-allocation in parano1d-media service |
| [`BBH-2026-3-000083`](../../../findings/BBH-2026-3-000083/REPORT.md) | `S3 Low` | `L9` | noid_rpc: unbounded concurrent TCP connections on non-loopback RPC listener and missing Host header validation |
| [`BBH-2026-3-000084`](../../../findings/BBH-2026-3-000084/REPORT.md) | `S3 Low` | `L5` | noid_p2p: unauthenticated snapshot export lease pinning (MAX_ACTIVE_SNAPSHOT_EXPORT_GENERATIONS = 4) |
| [`BBH-2026-3-000085`](../../../findings/BBH-2026-3-000085/REPORT.md) | `S3 Low` | `L2` | noid_tx / noid_recursive: zero-value ordinary and ABI 3 contract outputs permitted everywhere, contradicting contract lifecycle specification |
| [`BBH-2026-3-000086`](../../../findings/BBH-2026-3-000086/REPORT.md) | `S3 Low` | `L2` | noid_pruv: pruv verify omits committed ObjectRules policy from SMT feasibility query, marking permanently unspendable contracts as Verified |
| [`BBH-2026-3-000087`](../../../findings/BBH-2026-3-000087/REPORT.md) | `S3 Low` | `L6, L7` | noid_poseidon2b / noid_core: unframed sponge padding ambiguity, guaranteed OOB panic in tensor_prod_eq_ind_prepend, wrong variable in fold_lowest_packed, non-x86_64/aarch64 Flat basis corruption, and missing caps.avx2 check |
| [`BBH-2026-3-000088`](../../../findings/BBH-2026-3-000088/REPORT.md) | `S3 Low` | `L7` | noid_soundness / noid_gkr: parameter ledger discrepancies (omits FeedForward break, conflicting QROM bit targets, missing V2.1 third native class) |
| [`BBH-2026-3-000089`](../../../findings/BBH-2026-3-000089/REPORT.md) | `S3 Low` | `L3` | noid_extminer / noid_miner: 30-bit subsec_nanos() nonce start, post-reorg same-height stall, 29s unpolled PoW loop, and non-ASCII RPC slice panic |
| [`BBH-2026-3-000090`](../../../findings/BBH-2026-3-000090/REPORT.md) | `S3 Low` | `L4, L9` | noid_chain / noid_rpc: non-canonical trailing bytes in ParanoidReceipt::from_bytes, per-page RPC fee display mismatch, and suffix-apply linkage hardening |
| [`BBH-2026-4-000091`](../../../findings/BBH-2026-4-000091/REPORT.md) | `S4 Info` | `L10, L7` | noid_gui / noid_node / noid_fri / noid_ivc_core / noid_tx: photo-key spec mismatch & missing image limits/zeroize, WalletHandle unwrap panics, unnormalized OS URL launch, and dead unsound code |

## Verified Clean Highlights

- **Wallet V4/V5 ZK Hiding & PCS Randomness Consumption**: Fresh `OsRng` per authorization attempt, linear non-`Clone` PCS typestates, `Zeroizing` + `ZeroizeOnDrop` on `Poseidon2bSponge`, full `GF(2^256)` Libra + rank-2 dual-row terminal blinding + runtime hiding-rank certificates (`certify_zk_auth_joint_hiding_rank`).
- **Core Recursive Continuity, Ancestry & Retirement**: Previous-terminal C1 verification, one-hot arm selectors bound into `recording_duplex.rs`, retired-matrix certificates, semantic-header vs nonce-bearing PoW binding, and canonical length-free proof wire codecs verified sound.
- **Native Finance Core Conservation Math**: Token backing, burn-to-redeem `floor(R*q/S)`, bonding curve `C(q)` exact potential, AMM `floor(y*eff/(x+eff))` & `ceil(30*g/10000)` fee, k-invariant, multi-trade priority ordering, ABI 3 16-instruction VM & 6 built-in templates, and O(1) authenticated snapshot verification verified sound.

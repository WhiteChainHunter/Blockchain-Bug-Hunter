# Irium (`iriumlabs/irium`) 10-Layer White-Box Security Audit Report

> **Defensive Security & Disclosure Notice**: Purely defensive 10-layer white-box security audit of `iriumlabs/irium` at pinned commit `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`). All **33 verified findings** (`8 S0`, `12 S1`, `12 S2`, `1 S3`) are now **publicly disclosed** in full via one bundled GitHub Issue per severity (`#92` S0 Critical, `#93` S1 High, `#90` S2 Medium, `#91` S3 Low) and unlocked/verified from their original `IRM-2026` SHA-256 commitments below.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Protocol Architecture** | SHA-256d PoW / AuxPoW / PoAW-X Hybrid Consensus L1 with BTC/LTC SPV Atomic Swaps (Rust) |
| **Audit Date** | `2026-12-22` |
| **Upstream PVR Status** | `private-vulnerability-reporting: true` |
| **Total Confirmed Findings** | **33** (`8 S0`, `12 S1`, `12 S2`, `1 S3`, `0 S4`) |

- **Branch / PR Cross-Check**: Checked 0 open PRs and 0 open issues; all S0 findings verified active on mainnet (`network_id == 0`, tip > 66,400).

## Confirmed Findings Summary (Sorted by Severity)

| Finding ID | Severity | Layer(s) | Summary |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-0-000187`](../../../findings/BBH-2026-0-000187/REPORT.md) | `S0 Critical` | `L1, L2, L4` | btc_spv / ltc_spv / chain: zero-PoW BTC & LTC SPV header forgery at first post-anchor retarget + missing canonical ancestry check drain all HtlcBtcSwapV1 and HtlcLtcSwapV1 swaps |
| [`BBH-2026-0-000188`](../../../findings/BBH-2026-0-000188/REPORT.md) | `S0 Critical` | `L9, L10` | irium-explorer: unauthenticated public POST /agreement/fund proxies arbitrary JSON with privileged IRIUM_RPC_TOKEN to iriumd /rpc/fundagreement, draining the node hot wallet |
| [`BBH-2026-0-000189`](../../../findings/BBH-2026-0-000189/REPORT.md) | `S0 Critical` | `L1, L3, L5` | chain: non-exclusive proposer assignment (N1) lets unverified/ineligible receipts win block_proposer_rank VRF fork choice and inject up to 254 free Sybil keys per block into proposer_registry |
| [`BBH-2026-0-000190`](../../../findings/BBH-2026-0-000190/REPORT.md) | `S0 Critical` | `L1, L2, L3` | poawx_candidate / chain: unbound ticket_digest in role/pool VRF proofs + self-selected support committee + pre-finality registration ordering allow single-block finality forgery |
| [`BBH-2026-0-000191`](../../../findings/BBH-2026-0-000191/REPORT.md) | `S0 Critical` | `L1, L3` | chain: disconnect_tip_block unconditionally decrements self.finalized_height, enabling iterative reorg and double-spending of already-finalized mainnet blocks |
| [`BBH-2026-0-000192`](../../../findings/BBH-2026-0-000192/REPORT.md) | `S0 Critical` | `L1, L2, L5` | poawx_committed_admission / chain: free offline epoch seed grinding via self-contained precommit_root and FinalityProofV1 yields permanent 100% block-production monopoly |
| [`BBH-2026-0-000193`](../../../findings/BBH-2026-0-000193/REPORT.md) | `S0 Critical` | `L1, L2` | auxpow: validate_with_parent_hash omits coinbase_branch_index == 0, coinbase transaction parsing, and deterministic multi-chain Merkle slot binding |
| [`BBH-2026-0-000194`](../../../findings/BBH-2026-0-000194/REPORT.md) | `S0 Critical` | `L1, L4` | chain: SwapOrderV1 and LtcSwapOrderV1 covenants allow zero-signature multi-input ExpireSweep theft, zero-cost permanent FillSell freeze (timeout = u64::MAX), and 1-block FillBuy deposit theft |
| [`BBH-2026-1-000195`](../../../findings/BBH-2026-1-000195/REPORT.md) | `S1 High` | `L1, L4, L6` | tx / chain / iriumd: TxInput::serialize truncates script_sig.len() to u8, corrupting all >255-byte BTC/LTC swap claims and 4+-signature MPSOv1 spends on P2P and disk |
| [`BBH-2026-1-000196`](../../../findings/BBH-2026-1-000196/REPORT.md) | `S1 High` | `L6, L9` | tx / btc_tx_parse / iriumd: unchecked usize addition wraparound in decode_full_tx_at & parse_btc_tx_outputs plus u8 underflow in decode_compact_tx enable remote unauthenticated crashes |
| [`BBH-2026-1-000197`](../../../findings/BBH-2026-1-000197/REPORT.md) | `S1 High` | `L1, L4, L8` | chain: validate_and_apply_transactions mutates live BTC/LTC SPV relay maps before block validation completes without rollback on error, enabling targeted node splits |
| [`BBH-2026-1-000198`](../../../findings/BBH-2026-1-000198/REPORT.md) | `S1 High` | `L1, L6` | chain / p2p: add_header skips PoW and difficulty validation for AuxPoW headers while crediting full declared header.bits work (up to 2^255 per header), hijacking best_header_hash and exhausting memory |
| [`BBH-2026-1-000199`](../../../findings/BBH-2026-1-000199/REPORT.md) | `S1 High` | `L6` | p2p_wire: parse_headers_payload executes Vec::with_capacity(count as usize) on untrusted BTC/LTC P2P varint count, enabling 1-packet remote SIGABRT OOM crash |
| [`BBH-2026-1-000200`](../../../findings/BBH-2026-1-000200/REPORT.md) | `S1 High` | `L6` | sybil / p2p: SybilResistantHandshake::verify_proof ignores server challenge and trusts attacker difficulty/timestamp while inbound accept omits reputation.is_banned(&ip) |
| [`BBH-2026-1-000201`](../../../findings/BBH-2026-1-000201/REPORT.md) | `S1 High` | `L6` | p2p / network: unbounded 32 MiB gossip inboxes, pre-handshake 96 MiB allocations, non-deduplicated GetData amplification, and O(N^2) Peers directory lock-hold enable single-peer DoS/OOM |
| [`BBH-2026-1-000202`](../../../findings/BBH-2026-1-000202/REPORT.md) | `S1 High` | `L6, L8` | iriumd / p2p: P2P dispute resolution/escalation and offer-take handlers omit authorized-party and signature verification, enabling terminal dispute forgery, offer hijacking, and disk exhaustion |
| [`BBH-2026-1-000203`](../../../findings/BBH-2026-1-000203/REPORT.md) | `S1 High` | `L4, L5` | attestor_bond / irium-wallet: attestor bond locking, cooldown, and slashing rely solely on unvalidated zero-value OP_RETURN tags and local JSON with zero on-chain consensus enforcement |
| [`BBH-2026-1-000204`](../../../findings/BBH-2026-1-000204/REPORT.md) | `S1 High` | `L1, L5` | poawx_challenge / poawx_ticket / chain: ChainState.penalty is never queried by block validators (trusting self-reported penalty_status byte) and fraud_proof_enforced is disabled on mainnet |
| [`BBH-2026-1-000205`](../../../findings/BBH-2026-1-000205/REPORT.md) | `S1 High` | `L9` | iriumd: /explorer/agreements/:hash permits path traversal file-existence/JSON oracle and all five /explorer/* endpoints silently discard check_rate errors |
| [`BBH-2026-1-000206`](../../../findings/BBH-2026-1-000206/REPORT.md) | `S1 High` | `L9, L10` | irium-wallet-api: binds 0.0.0.0 by default, fails open when IRIUM_WALLET_API_TOKEN is unset, and omits api_authorized checks on 11 privileged mutating POST proxy routes |
| [`BBH-2026-2-000207`](../../../findings/BBH-2026-2-000207/REPORT.md) | `S2 Medium` | `L1, L2` | spv: NiPoPoW verifier omits interlink verification and difficulty bounds, allowing zero-work total proof forgery via unconstrained header.bits |
| [`BBH-2026-2-000208`](../../../findings/BBH-2026-2-000208/REPORT.md) | `S2 Medium` | `L1, L4` | chain: missing BIP30/BIP34 duplicate coinbase TXID protection allows UTXO overwrite and permanent coin destruction across reorgs |
| [`BBH-2026-2-000209`](../../../findings/BBH-2026-2-000209/REPORT.md) | `S2 Medium` | `L1, L4` | chain: consensus transaction validation omits tx.locktime enforcement and accepts zero-input non-coinbase transactions in blocks |
| [`BBH-2026-2-000210`](../../../findings/BBH-2026-2-000210/REPORT.md) | `S2 Medium` | `L6, L7` | mempool / p2p: zero-input zero-fee garbage header batches permanently censor BTC/LTC SPV relay mempool slot; P2P skips double-spend check, relays Inv for rejected txs, and persists unbounded RelayAddress |
| [`BBH-2026-2-000211`](../../../findings/BBH-2026-2-000211/REPORT.md) | `S2 Medium` | `L1, L8, L9` | anchors / iriumd: anchor checkpoint enforcement gaps (post-connect check without rollback & height > anchor bypass) plus ssh-keygen namespace replay and predictable /tmp files |
| [`BBH-2026-2-000212`](../../../findings/BBH-2026-2-000212/REPORT.md) | `S2 Medium` | `L1, L6` | poawx / block: env-overridable mainnet consensus parameters risk silent operator chain splits, and Block::deserialize_for_height hardcodes mainnet AuxPoW height while ignoring trailing bytes |
| [`BBH-2026-2-000213`](../../../findings/BBH-2026-2-000213/REPORT.md) | `S2 Medium` | `L9` | iriumd: WebSocket and SSE endpoints fail open when IRIUM_RPC_TOKEN is unset or empty despite 0.0.0.0:38300 default bind |
| [`BBH-2026-2-000214`](../../../findings/BBH-2026-2-000214/REPORT.md) | `S2 Medium` | `L6, L10` | p2p / irium-wallet: P2P-injected unvalidated feed URLs enable SSRF and OOM in irium-wallet feed-sync plus unbounded discovered_feeds.json growth |
| [`BBH-2026-2-000215`](../../../findings/BBH-2026-2-000215/REPORT.md) | `S2 Medium` | `L5, L9` | iriumd: unauthenticated POST /poawx/receipt allows pending-receipt queue eviction with 4-bit PoW and unbounded persisted payload bloat |
| [`BBH-2026-2-000216`](../../../findings/BBH-2026-2-000216/REPORT.md) | `S2 Medium` | `L9` | irium-explorer: unauthenticated GET /pool/account/:address?window=20000 triggers 20,000 sequential upstream /rpc/block HTTP calls per request |
| [`BBH-2026-2-000217`](../../../findings/BBH-2026-2-000217/REPORT.md) | `S2 Medium` | `L8, L10` | wallet_store / irium-wallet: non-atomic wallet key writes, post-write 0600 permission race, plaintext backup permissions, nonce-length panic, and missing secret zeroization |
| [`BBH-2026-2-000218`](../../../findings/BBH-2026-2-000218/REPORT.md) | `S2 Medium` | `L6` | network / poawx_gossip: IPv4-mapped IPv6 bypass in PeerDirectory::is_private_or_unroutable and unbounded unauthenticated PoawxRoleGossipCache on testnet/devnet |
| [`BBH-2026-3-000219`](../../../findings/BBH-2026-3-000219/REPORT.md) | `S3 Low` | `L2, L10` | wallet: public library API verify_der_signature double-hashes 32-byte digest and omits low-S enforcement |

## Verified Clean Highlights

- CVE-2017-12842 64-byte leaf-vs-node Merkle confusion in `HtlcBtcSwapV1::Claim` / `HtlcLtcSwapV1::Claim` ruled out (`src/chain.rs:6255-6296` enforces both P2PKH/P2WPKH output and 14-byte `OP_RETURN` binding output, guaranteeing `raw_tx.len() >= 107` bytes).
- Current wire `i64` output summation in `validate_transaction_internal` (`src/chain.rs:4259-4278`) is bounded below `i64::MAX` because `output_count` is `u8` (`255 * MAX_MONEY = 2.55e18 < 9.22e18`), though checked `u64` arithmetic is recommended before any varint upgrade.
- `OfferBroadcast` (`iriumd.rs:19500`) and `dispute_state_path` (`iriumd.rs:32180`) validate strict `[a-zA-Z0-9_-]` / 64-hex filename constraints; `src/qr.rs:41-42` clamps SVG `module_px` (`1..=64`) and `margin` (`0..=16`).

# z0 Network (`z0-Network/z0`) Soundness & Security Audit Report

> **Defensive Security & Disclosure Notice**: Purely defensive 10-layer mathematical soundness and code security audit of `z0-Network/z0` at pinned commit `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`). Because GitHub Private Vulnerability Reporting is disabled on the upstream repository (`private-vulnerability-reporting: false`), findings are disclosed defensively in this repository and reported directly via GitHub Issues (5 individual `S0` issues + 1 consolidated `S1`–`S4` issue) to help maintainers remediate promptly. No weaponized exploit scripts or live-network attack payloads are included.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Protocol Architecture** | Privacy L1 Multi-PoW (SHA256d/Scrypt/QPoW) / STARK-WHIR / Staking Finality |
| **Audit Date** | `2026-12-22` |
| **Applicable Layers** | `L1`–`L10` (all 10 layers applicable) |
| **Upstream PVR Status** | Disabled (`private-vulnerability-reporting: false`) |
| **Total Confirmed Findings** | **30** (`5 S0`, `10 S1`, `8 S2`, `6 S3`, `1 S4`) |

## Confirmed Findings Summary (Sorted by Severity)

| Finding ID | Severity | Layer(s) | Summary |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-0-000034`](../../../findings/BBH-2026-0-000034/REPORT.md) | `S0 Critical` | `L1, L3` | z0-mining: non-conservative stretched-knee ASERT difficulty ratchet collapses target to easiest_target |
| [`BBH-2026-0-000035`](../../../findings/BBH-2026-0-000035/REPORT.md) | `S0 Critical` | `L7` | stark-backend: insufficient reserve_rows (+2 instead of +D_EF) permanently breaks zero-knowledge on mainnet proofs |
| [`BBH-2026-0-000036`](../../../findings/BBH-2026-0-000036/REPORT.md) | `S0 Critical` | `L5, L7` | stark-backend / payment-air: unbounded Proof::decode_with_links ignores VK ProofLimits, enabling pre-verification OOM abort |
| [`BBH-2026-0-000037`](../../../findings/BBH-2026-0-000037/REPORT.md) | `S0 Critical` | `L5` | z0-node: four unauthenticated P2P integer overflows under release overflow-checks = true poison global daemon locks |
| [`BBH-2026-0-000038`](../../../findings/BBH-2026-0-000038/REPORT.md) | `S0 Critical` | `L2` | z0-ledger: unverified denomination in Ledger::evidence_key corrupts W_elig and quorum accounting under bond_forfeit |
| [`BBH-2026-1-000039`](../../../findings/BBH-2026-1-000039/REPORT.md) | `S1 High` | `L7` | payment-air: GcmCtrAir missing valid gating on BYTE_BUS multiplicity allows forging ciphertext bytes 0..16 and GCM tag bytes |
| [`BBH-2026-1-000040`](../../../findings/BBH-2026-1-000040/REPORT.md) | `S1 High` | `L7` | payment-air: KeyExpAir missing real gating on KW_BUS multiplicity breaks AES-256 key word 0 binding for output 0 and bond exits |
| [`BBH-2026-1-000041`](../../../findings/BBH-2026-1-000041/REPORT.md) | `S1 High` | `L3` | z0-qpow / z0-mining: unbounded QPoW::CurrentDifficulty and unverified state_root enable Quantus relay hijack and QPoW lane stall |
| [`BBH-2026-1-000042`](../../../findings/BBH-2026-1-000042/REPORT.md) | `S1 High` | `L10` | z0-wallet: receive_with and find_spends skip body_root verification of payment_statements, permitting zero-PoW fake deposit injection |
| [`BBH-2026-1-000043`](../../../findings/BBH-2026-1-000043/REPORT.md) | `S1 High` | `L1, L2` | z0-mining / z0-node: side_depth = 20 cap and PoW-only beats_tip discard stake-justified and finalized honest branches |
| [`BBH-2026-1-000044`](../../../findings/BBH-2026-1-000044/REPORT.md) | `S1 High` | `L2, L5` | z0-node: ConflictWatch::watch_votes runs on zero-PoW rejected blocks under Mutex<Node> without floor/order/ejection checks |
| [`BBH-2026-1-000045`](../../../findings/BBH-2026-1-000045/REPORT.md) | `S1 High` | `L5, L7` | stark-backend / z0-node: pre-validation log_height shift overflow, assumed_valid overflow, and missing Drop guard leak zombie peers without banning |
| [`BBH-2026-1-000046`](../../../findings/BBH-2026-1-000046/REPORT.md) | `S1 High` | `L5` | z0-node: single-IP exhaustion of global SERVE_QUEUE_BYTES deadlocks block serving and compact-block relay |
| [`BBH-2026-1-000047`](../../../findings/BBH-2026-1-000047/REPORT.md) | `S1 High` | `L2` | z0-ledger: non-deterministic local pruning vs bond_keys_from causes consensus split under bond_forfeit |
| [`BBH-2026-1-000048`](../../../findings/BBH-2026-1-000048/REPORT.md) | `S1 High` | `L9` | z0-explorer: GET /blocks?from=0 triggers 0u64 - 1u64 underflow panic on main HTTP thread |
| [`BBH-2026-2-000049`](../../../findings/BBH-2026-2-000049/REPORT.md) | `S2 Medium` | `L4` | z0-node: relay_batches and submit_parent_headers read genesis chain.anchoring() instead of tip_registry() |
| [`BBH-2026-2-000050`](../../../findings/BBH-2026-2-000050/REPORT.md) | `S2 Medium` | `L2` | z0-stake / z0-ledger: session-key front-running neutralizes honest stakers' voting weight with 1000:1 leverage |
| [`BBH-2026-2-000051`](../../../findings/BBH-2026-2-000051/REPORT.md) | `S2 Medium` | `L2` | z0-stake: under-constrained leave_epoch and off-by-one leave_epoch_in_range inflate W_elig for an extra epoch |
| [`BBH-2026-2-000052`](../../../findings/BBH-2026-2-000052/REPORT.md) | `S2 Medium` | `L10` | z0-wallet: premature prune_final in VoteDuty::step bypasses slashing-protection rollback detection |
| [`BBH-2026-2-000053`](../../../findings/BBH-2026-2-000053/REPORT.md) | `S2 Medium` | `L10` | z0-wallet: missing or 'dev-native' verifier field silently transmits plaintext staking witness over RPC |
| [`BBH-2026-2-000054`](../../../findings/BBH-2026-2-000054/REPORT.md) | `S2 Medium` | `L10` | z0-wallet: unchecked RPC arithmetic and pre-PoW unbounded follow_fork header buffering allow public-node crash/OOM |
| [`BBH-2026-2-000055`](../../../findings/BBH-2026-2-000055/REPORT.md) | `S2 Medium` | `L7` | payment-air: P2CommitAir missing canonical < p check allows 2^32 to 3^32 non-canonical owner_binding digests per key |
| [`BBH-2026-2-000056`](../../../findings/BBH-2026-2-000056/REPORT.md) | `S2 Medium` | `L9` | z0-node: public RPC gettxstatus full-chain lock-held scan, unbounded CACHE, and 256 KiB connection thread stack risk |
| [`BBH-2026-3-000057`](../../../findings/BBH-2026-3-000057/REPORT.md) | `S3 Low` | `L2` | z0-ledger: inverted !p.bond_forfeit guard skips session-key ejection on kind 4 slashing |
| [`BBH-2026-3-000058`](../../../findings/BBH-2026-3-000058/REPORT.md) | `S3 Low` | `L2` | z0-ledger / z0-stake: claim == 0 rejection blocks session-key registrations once staking emission decays/ends |
| [`BBH-2026-3-000059`](../../../findings/BBH-2026-3-000059/REPORT.md) | `S3 Low` | `L4` | z0-ledger: same-block Cancel not applied to earlier before validating subsequent governance updates |
| [`BBH-2026-3-000060`](../../../findings/BBH-2026-3-000060/REPORT.md) | `S3 Low` | `L5` | z0-node: infinite zero-payload continuation records bypass transport message cap and pin reader threads |
| [`BBH-2026-3-000061`](../../../findings/BBH-2026-3-000061/REPORT.md) | `S3 Low` | `L10` | z0-wallet: HttpNode default ureq redirect policy permits HTTPS downgrade and SSRF |
| [`BBH-2026-3-000062`](../../../findings/BBH-2026-3-000062/REPORT.md) | `S3 Low` | `L1, L3, L5` | z0-mining / z0-node: check_seal finality guard, MAX_DETACHED interior eviction, VotePool::batches prefix sizing, and U320 edge-case panics |
| [`BBH-2026-4-000063`](../../../findings/BBH-2026-4-000063/REPORT.md) | `S4 Info` | `L7` | payment-air: ungated padding-row bus writes in RejNttDsaAir, SampleNttAir, and PublicBytesAir targeting reserved id 0 |

## Verified Clean Highlights

- **Extension Fields (`p3-baby-bear` / `p3-monty-31` `z0-pq-ext`)**: Irreducibility of `X^6 - 22` and `X^10 - 11`, primitive roots `EXT_GENERATOR`, `DTH_ROOT`, `TWO_ADIC_EXTENSION_GENERATORS`, `dot_product` (`u128`), and canonical `< p` deserialization verified mathematically sound.
- **Core Value Conservation & PQ Primitives (`payment-air`, `stake-air`, `z0-crypto`, `z0-address`)**: `ConservationAir`, `MaturityAir`, ML-DSA-87 verification AIRs (`NttAir`, `ZDecodeAir`, `HintAir`, `UseHintAir`), ML-KEM-1024 encapsulation AIRs, `TagAir` (`GF(2^255-19)`), Keccak GKR sign/limb binding, ML-KEM-1024 envelope encryption, and Bech32m/ZIP-316 address codec verified sound.
- **Known-Limitations Filtering**: All items already disclosed in `docs/known-limitations.md` were excluded.

# Security Audit Report — `Tenrai-Technologies-Official/tenrai` (`v0.1.0-mainnet.20261217`)

- **Target Repository**: [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai)
- **Live Mainnet Tag**: `v0.1.0-mainnet.20261217` (`7eaf023`)
- **Audited Commit (`main`)**: `0c01efbb51b8e722c16a3d825731cb686eb8a154`
- **Chain Type**: TRAIDAG Hybrid PoW (TenQ) / PoS Finality L1 + ML-DSA-65 + TSP-2 Stwo ZK Privacy (Rust)
- **Audit Date**: `2026-12-23`
- **Upstream Issue**: [Tenrai-Technologies-Official/tenrai#2](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) *(bundled public disclosure; repository had no GitHub PVR / `SECURITY.md` enabled)*
- **Findings Summary**: **12 unique source-verified findings** — **3 `S0` Critical · 3 `S1` High · 4 `S2` Medium · 2 `S3` Low**

> **Defensive Policy**: All advisories strictly contain root-cause analysis, exact source citations, invariant violations, and concrete remediation patches — no exploit scripts or weaponized payloads.

## Findings Index

| ID | Severity | Layers | Summary |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-0-000303`](../../../findings/BBH-2026-0-000303/REPORT.md) | `S0` Critical | L2, L6, L7 | traidag/patricia + snapshot_bridge: unchecked Node::Branch depth (>= KEY_BITS) triggers out-of-bounds key_bit panic (panic = abort / SIGABRT) before root or certificate verification |
| [`BBH-2026-0-000304`](../../../findings/BBH-2026-0-000304/REPORT.md) | `S0` Critical | L1, L4, L5 | traidag/ordered_index + pos: incremental OrderedIndexOverlay::UpdateLimit (8,192 nodes) checked before reachability pruning enables permanent mainnet consensus halt in PendingExitQueue |
| [`BBH-2026-0-000305`](../../../findings/BBH-2026-0-000305/REPORT.md) | `S0` Critical | L7, L8 | node/p2p/validator_address: legacy testnet MAX_DIGEST_ENTRIES (128) & u8 length overflow panic (panic = abort) break discovery above 128 validators and deterministically abort every node at 256 validators |
| [`BBH-2026-1-000306`](../../../findings/BBH-2026-1-000306/REPORT.md) | `S1` High | L7, L8 | node/p2p/swarm/relay: unpenalized inbound PeerMessage::Cut (Position::Ahead) starves singleton cut_apply semaphore, contends on EngineLock::read, and mutates observe_remote pre-verification |
| [`BBH-2026-1-000307`](../../../findings/BBH-2026-1-000307/REPORT.md) | `S1` High | L6, L7, L8 | traidag/tsp2 + node/private_stage: Tsp2ArtifactError::Anchor misclassification in Tsp2AdmittedEnter::admit runs ML-DSA-65 checks before schedule limits and ignores invalid signatures with zero peer penalty |
| [`BBH-2026-1-000308`](../../../findings/BBH-2026-1-000308/REPORT.md) | `S1` High | L1, L4 | traidag/pos/inactivity: u8 overflow on ValidatorInactivityUpdate.newly_jailed permanently halts epoch boundary on a full 256-validator mainnet committee |
| [`BBH-2026-2-000309`](../../../findings/BBH-2026-2-000309/REPORT.md) | `S2` Medium | L7, L8, L9 | node/api + private_stage: shared singleton self.stage.verification try_lock() mutex lets unauthenticated HTTP /v1/private/* traffic starve P2P private admission and stall cut sync |
| [`BBH-2026-2-000310`](../../../findings/BBH-2026-2-000310/REPORT.md) | `S2` Medium | L1, L3 | traidag/daa: asymmetric zero-block non-decay (contribution(0) == 0) combined with 4x FULL_RUN_EXTRA_GAIN enables prolonged difficulty freeze and throughput starvation after hashrate spikes |
| [`BBH-2026-2-000311`](../../../findings/BBH-2026-2-000311/REPORT.md) | `S2` Medium | L5, L8 | traidag-storage/bootstrap: BootstrapContinuation 1 GiB limit (RETENTION_CONTINUATION_BYTES) exhausted by ~550-850 distinct stake exit checkpoints per epoch, breaking snapshot export |
| [`BBH-2026-2-000312`](../../../findings/BBH-2026-2-000312/REPORT.md) | `S2` Medium | L8, L9 | bins/stratum-bridge: client-selected fixed minimum difficulty (d=50) combined with valid-share budget refund and proven bypass saturates TenQ verification pool |
| [`BBH-2026-3-000313`](../../../findings/BBH-2026-3-000313/REPORT.md) | `S3` Low | L6, L10 | traidag/tsp2: PrivateEnter frame decoder vs. schedule wire_bytes limit mismatch and unsorted input ordering before inputs_digest in wallet builder |
| [`BBH-2026-3-000314`](../../../findings/BBH-2026-3-000314/REPORT.md) | `S3` Low | L6, L10 | crates/multisig: MultisigPackage::validate bounds only aggregate signature count (inputs * threshold) rather than per-input count, allowing over-signing to block completion |

## Verified-Clean Subsystems

- **TSP-2 Stwo ZK Circuits & Verifier (`crates/tsp2/`, vendored `stwo`)**: 128-bit limb balance conservation, carry/range checks, nullifier derivation/uniqueness, Merkle membership, ML-KEM-768 capsule AEAD/KDF/AAD, pinned verifier keys & statement digest binding, `bincode` caps, and Stwo PCS/FRI checks verified sound.
- **Emission, 50/50 Reward Split & Value Conservation (`crates/traidag/src/{economics,settlement,pos}`)**: Exact transparent/private/bonded/reserve/burn conservation verified in `EmissionAccounting::validate_value_domain`, integer-only rounding, and domain-separated equivocation proofs.
- **Native UTXO Locks (`AuthProfile::NativeV1`) & Threshold Multisig Consensus (`crates/wire`, `crates/multisig`, `crates/primitives`)**: Strictly disjoint HTLC claim/refund intervals, full sighash field commitment, ascending unique multisig members, and pre-bounded `Vec::with_capacity` wire decoding.
- **Transport, Validator Overlay & RocksDB Atomicity (`crates/transport`, `crates/node/src/p2p`, `crates/traidag-storage`)**: TLS 1.3 `X25519MLKEM768`, ML-DSA-65 channel-bound auth, WAL-synced signing journal, and atomic `WriteBatch` cut installation. *(Defense-in-depth note: `rocks/reads.rs:654-656` `write_sync_holding` clears `self.logged` before checking `!batch.is_empty()` — unreachable today because all callers pass non-empty batches, recommended to guard for future refactors.)*

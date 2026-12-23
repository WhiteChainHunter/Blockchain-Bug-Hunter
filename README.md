# Blockchain-Bug-Hunter

> Independent, purely defensive **10-Layer Mathematical Soundness & Consensus Security Research** for open-source blockchain protocols.

[![Live Observatory](https://img.shields.io/badge/Live_Dashboard-GitHub_Pages-0ea5e9?style=for-the-badge)](https://whitechainhunter.github.io/Blockchain-Bug-Hunter/)
[![Disclosure Policy](https://img.shields.io/badge/Policy-Responsible_Disclosure-10b981?style=for-the-badge)](./DISCLOSURE_POLICY.md)
[![License](https://img.shields.io/badge/License-MIT-6366f1?style=for-the-badge)](./LICENSE)

---

## Mission & Defensive Boundary

**Blockchain-Bug-Hunter** audits Layer-1 / Layer-2 / UTXO-DAG / PoW / PoS / ZK-Rollup protocols against a structured 10-layer mathematical invariant framework, verifies every finding offline against pinned commits, and works constructively with protocol maintainers to harden open-source networks.

- **Strictly Defensive**: No mainnet exploit scripts, arbitrage bots, or weaponized payloads are ever authored or published.
- **Public Information Only**: Every file committed to this repository contains strictly public technical data—zero private credentials, personal contact information, or unpatched 0-day exploit details.
- **Human-in-the-Loop + Zero-Hallucination Gate**: Automated prechecks and white-box audits are reviewed by a human researcher and verified offline via reproducible unit/mutation tests before any formal ID is minted.

---

## Bug Numbering Specification (`BBH-YYYY-S-NNNNNN`)

Every confirmed and offline-verified finding is assigned an immutable identifier:

```text
BBH-<YYYY>-<S>-<NNNNNN>
 │     │    │    └── Globally unique 6-digit sequence ID across all severities (000001, 000002, ...)
 │     │    └─────── 0-indexed severity code (0 = most severe)
 │     └──────────── Discovery year (UTC)
 └────────────────── Blockchain-Bug-Hunter prefix
```

Example: **`BBH-2026-0-000001`** = First globally verified finding in 2026, Severity `0` (Critical).

> **Anti-Churn Rule**: Pre-confirmation audit candidates use temporary local draft IDs (`DRAFT-<project>-<NN>`). Formal `BBH-YYYY-S-NNNNNN` IDs are minted **only after** human review, first-hand source verification, defense-in-depth checks, and offline reproduction.

### Severity Scale (`0` = Most Severe)

| Code | Label | Economic / Consensus Risk Profile | Mainnet Disclosure Route |
| :---: | :--- | :--- | :--- |
| **`0`** | **Critical (`S0`)** | Direct fund theft, infinite mint / supply inflation, low-cost double-spend or fork dominance, zero/low-cost full-network halt | **Private Coordinated Disclosure** (+ redacted placeholder here until patched) |
| **`1`** | **High (`S1`)** | Hashrate/block-production/lottery arbitrage, conditional double-spend, snapshot hijack, high-impact consensus anomaly | **Private Coordinated Disclosure** (+ redacted placeholder here until patched) |
| **`2`** | **Medium (`S2`)** | Thresholded remote DoS, state-machine boundary defects, non-mainnet / folded-genesis / kill-chain components | **Public Report + Upstream GitHub Issue** *(private if active mainnet kill chain)* |
| **`3`** | **Low (`S3`)** | Minor resource exhaustion, non-canonical encoding edges, minor configuration or engineering weaknesses | **Public Report + Upstream GitHub Issue** |
| **`4`** | **Info (`S4`)** | Defense-in-depth hardening and architectural observations | **Public Report** *(upstream issue optional)* |

---

## Responsible Disclosure & Workflow

1. **Automated 10-Layer Soundness Audit (`L1`–`L10`)** against a pinned commit in an isolated local workspace.
2. **Human Review & Confirmation** of candidate findings before any public action.
3. **Offline Verification** via deterministic unit tests, mathematical counterexamples, or mutation checks.
4. **Tiered Responsible Disclosure**:
   - **Live Mainnet `S0` / `S1`**: Privately reported via GitHub Private Vulnerability Reporting or `SECURITY.md`; only a redacted status placeholder is published here until patched (90-day standard window). See [DISCLOSURE_POLICY.md](./DISCLOSURE_POLICY.md).
   - **Non-Mainnet / `S2` (non-asset-loss) / `S3` / `S4`**: Published in `findings/<BUG-ID>/` with offline regression tests and filed constructively as an upstream GitHub Issue so maintainers can patch quickly.
5. **Continuous Tracking**: Every audited project and finding is indexed in `registry/` and visualized live on the [Blockchain-Bug-Hunter Observatory](https://whitechainhunter.github.io/Blockchain-Bug-Hunter/).

---

## Repository Architecture

```text
Blockchain-Bug-Hunter/
├── README.md                  # Overview & auto-rendered audit dashboard
├── DISCLOSURE_POLICY.md       # Tiered responsible disclosure rules
├── docs/                      # GitHub Pages interactive visualization site
├── registry/                  # Single source of truth (counter.json, projects.json, findings.json)
├── audits/                    # Full 10-layer protocol audit reports by <org>__<repo>/<date>_<sha>/
├── findings/                  # Individual verified finding dossiers by <BBH-YYYY-S-NNNNNN>/
├── templates/                 # JSON schema, report, upstream issue, and redacted advisory templates
└── tools/                     # Automation CLI (allocate_id, validate_repo, render_site, submit_upstream)
```

---

<!-- BEGIN_AUTO_DASHBOARD -->
## Live Audit & Findings Dashboard

| Audited Projects | Total Verified Findings | `S0` Critical | `S1` High | `S2` Medium | `S3` Low | `S4` Info | Fixed (Official) | Acknowledged | Fixed / Disclosed |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **31** | **664** | **70** | **172** | **227** | **166** | **29** | **14** | **33** | **158** |

### Audited Protocols

| Protocol | Chain Type | Audited Commit | Repo Updated | Audit Date | Status | Report / Official Fix |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| [lunfardo314/proxima](https://github.com/lunfardo314/proxima) | UTXO-DAG / PoS | `a5ef8c4b92` | 2026-12-22 | 2026-12-21 | `audited` | [Audit Report](./audits/lunfardo314__proxima/2026-12-21_a5ef8c4b/AUDIT_REPORT.md) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/releases/tag/v1.9.7) |
| [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) | Privacy L1 PoW / STARK / Mutator Set | `ebfeacf388` | 2026-12-22 | 2026-12-22 | `audited` | [Audit Report](./audits/Neptune-Crypto__neptune-core/2026-12-22_ebfeacf3/AUDIT_REPORT.md) |
| [z0-Network/z0](https://github.com/z0-Network/z0) | Privacy L1 Multi-PoW (SHA256d/Scrypt/QPoW) / STARK-WHIR / Staking Finality | `d3c5f2315e` | 2026-12-20 | 2026-12-22 | `audited` | [Audit Report](./audits/z0-Network__z0/2026-12-22_d3c5f231/AUDIT_REPORT.md) |
| [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) | Proof-Native L1 PoW / Binius-FRI / GKR / O(1) IVC / Native Finance | `6a483f5d95` | 2026-12-09 | 2026-12-22 | `audited` | [Audit Report](./audits/ignotusnemo__parano1d/2026-12-22_6a483f5d/AUDIT_REPORT.md) |
| [soqucoin/soqucoin](https://github.com/soqucoin/soqucoin) | Post-Quantum L1 PoW (Scrypt AuxPoW) / ML-DSA-44 / PAT / USDSOQ-BTCSOQ | `e7328e85e6` | 2026-12-23 | 2026-12-22 | `audited` | [Audit Report](./audits/soqucoin__soqucoin/2026-12-22_e7328e85/AUDIT_REPORT.md) |
| [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) | Privacy BlockDAG L1 PoW (XelisHash) / Twisted ElGamal / Bulletproofs+ / Smart Contract VM | `db59b5c246` | 2026-12-22 | 2026-12-22 | `audited` | [Audit Report](./audits/xelis-project__xelis-blockchain/2026-12-22_db59b5c2/AUDIT_REPORT.md) |
| [lataris-network/lataris](https://github.com/lataris-network/lataris) | Post-Quantum L1 PoW (RandomX-LTR + ASERT) / ML-DSA-65 / Hybrid ML-KEM-768+X25519 P2P / Atomic Swaps | `30b7fd23e0` | 2026-12-21 | 2026-12-22 | `audited` | [Audit Report](./audits/lataris-network__lataris/2026-12-22_30b7fd23/AUDIT_REPORT.md) |
| [warthog-network/core](https://github.com/warthog-network/core) | Account-Based L1 PoBW (Janushash CPUxGPU) / BlitzSync / C++23 From-Scratch Node | `96faef49d4` | 2026-12-22 | 2026-12-22 | `audited` | [Audit Report](./audits/warthog-network__core/2026-12-22_96faef49/AUDIT_REPORT.md) |
| [scruple-money/scruple](https://github.com/scruple-money/scruple) | Post-Quantum UTXO L1 PoW (RandomX + LWMA-60) / SQIsign / Multisig Vaults / eCash | `10c44fbd9c` | 2026-12-22 | 2026-12-22 | `audited` | [Audit Report](./audits/scruple-money__scruple/2026-12-22_10c44fbd/AUDIT_REPORT.md) |
| [iriumlabs/irium](https://github.com/iriumlabs/irium) | SHA-256d PoW / AuxPoW / PoAW-X Hybrid Consensus L1 with BTC/LTC SPV Atomic Swaps (Rust) | `f125a7793d` | 2026-10-26 | 2026-12-22 | `audited` | [Audit Report](./audits/iriumlabs__irium/2026-12-22_f125a779/AUDIT_REPORT.md) |
| [initia-labs/initia](https://github.com/initia-labs/initia) | Cosmos SDK + MoveVM Hybrid L1 (ABCI++ / Enshrined Liquidity / Multi-Denom Staking, Go) | `4fbd602e21` | 2026-11-06 | 2026-12-22 | `audited` | [Audit Report](./audits/initia-labs__initia/2026-12-22_4fbd602e/AUDIT_REPORT.md) |
| [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) | ZK-PoW (Plonky2/Starky V4 FP8) + XMSS Post-Quantum + BIP 360 P2MR UTXO L1 (Go / Rust) | `18ef9a0f79` | 2026-12-22 | 2026-12-22 | `audited` | [Audit Report](./audits/pearl-research-labs__pearl/2026-12-22_18ef9a0f/AUDIT_REPORT.md) |
| [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) | TRAIDAG Hybrid PoW (TenQ) / PoS Finality L1 + ML-DSA-65 + TSP-2 Stwo ZK Privacy (Rust) | `0c01efbb51` | 2026-12-22 | 2026-12-23 | `audited` | [Audit Report](./audits/Tenrai-Technologies-Official__tenrai/2026-12-23_0c01efbb/AUDIT_REPORT.md) |
| [theQRL/go-qrl](https://github.com/theQRL/go-qrl) | Post-Quantum EVM L1 (QRL 2.0 / Zond) / ML-DSA-87 / XMSS | `7fc5375036` | 2026-12-23 | 2026-12-22 | `audited` | [Audit Report](./audits/theQRL__go-qrl/2026-12-22_7fc53750/AUDIT_REPORT.md) |
| [ergoplatform/ergo](https://github.com/ergoplatform/ergo) | UTXO / ErgoScript (Sigma) L1 PoW (Autolykos v2 / NIPoPoW / AVL+, Scala) | `c1a69f65df` | 2026-12-17 | 2026-12-22 | `audited` | [Audit Report](./audits/ergoplatform__ergo/2026-12-22_c1a69f65/AUDIT_REPORT.md) |
| [alephium/alephium](https://github.com/alephium/alephium) | Sharded UTXO / Stateful Smart-Contract L1 PoW (BlockFlow Double-BLAKE3 / Ralph VM, Scala) | `29da7fe23c` | 2026-12-10 | 2026-12-22 | `audited` | [Audit Report](./audits/alephium__alephium/2026-12-22_29da7fe2/AUDIT_REPORT.md) |
| [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) | UTXO Cell-Model L1 PoW (NC-Max / Eaglesong / RISC-V CKB-VM v2, Rust) | `81a9785065` | 2026-12-22 | 2026-12-22 | `audited` | [Audit Report](./audits/nervosnetwork__ckb/2026-12-22_81a97850/AUDIT_REPORT.md) |
| [nockchain/nockchain](https://github.com/nockchain/nockchain) | ZK-PoW / AI-PoW L1 (Nock / Hoon / STARK-FRI, Rust & Hoon) | `9caa041cc1` | 2026-12-17 | 2026-12-22 | `audited` | [Audit Report](./audits/nockchain__nockchain/2026-12-22_9caa041c/AUDIT_REPORT.md) |
| [Conflux-Chain/conflux-rust](https://github.com/Conflux-Chain/conflux-rust) | Tree-Graph Hybrid PoW (Octopus) / PoS Finality EVM L1 (Rust) | `642b974a6d` | 2026-12-23 | 2026-12-22 | `audited` | [Audit Report](./audits/Conflux-Chain__conflux-rust/2026-12-22_642b974a/AUDIT_REPORT.md) |
| [kaspanet/rusty-kaspa](https://github.com/kaspanet/rusty-kaspa) | UTXO BlockDAG L1 PoW (GHOSTDAG / kHeavyHash, Rust) | `2607c4629f` | 2026-12-21 | 2026-12-22 | `audited` | [Audit Report](./audits/kaspanet__rusty-kaspa/2026-12-22_2607c462/AUDIT_REPORT.md) |
| [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) | Bitcoin L2 / PoX-5 Nakamoto Consensus / Clarity VM (Rust) | `6f78a6186f` | 2026-12-22 | 2026-12-22 | `audited` | [Audit Report](./audits/stacks-network__stacks-core/2026-12-22_6f78a618/AUDIT_REPORT.md) |
| [availproject/avail](https://github.com/availproject/avail) | Modular Data Availability L1 (BABE/GRANDPA / KZG Kate Commitments / Vector Bridge, Rust) | `c2501a130b` | 2026-12-15 | 2026-12-22 | `audited` | [Audit Report](./audits/availproject__avail/2026-12-22_c2501a13/AUDIT_REPORT.md) |
| [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) | Bitcoin-Secured Cosmos SDK / CometBFT PoS L1 (BLS Checkpointing / BTC Staking, Go) | `174ea32c95` | 2026-12-22 | 2026-12-22 | `audited` | [Audit Report](./audits/babylonlabs-io__babylon/2026-12-22_174ea32c/AUDIT_REPORT.md) |
| [category-labs/monad-bft](https://github.com/category-labs/monad-bft) | Parallel EVM L1 PoS (MonadBFT / RaptorCast / MonadDB C++, Rust & C++) | `50fa9b49bc` | 2026-12-22 | 2026-12-22 | `audited` | [Audit Report](./audits/category-labs__monad-bft/2026-12-22_50fa9b49/AUDIT_REPORT.md) |
| [sei-protocol/sei-chain](https://github.com/sei-protocol/sei-chain) | Parallelized EVM + Cosmos SDK L1 (Twin-Turbo / Giga Executor / SeiDB, Go) | `ffdd5766e4` | 2026-12-23 | 2026-12-22 | `audited` | [Audit Report](./audits/sei-protocol__sei-chain/2026-12-22_ffdd5766/AUDIT_REPORT.md) |
| [tari-project/tari](https://github.com/tari-project/tari) | Mimblewimble Privacy L1 Multi-PoW (Sha3x / RandomXM / RandomXT / Cuckaroo29, Rust) | `170ffc80a4` | 2026-12-21 | 2026-12-22 | `audited` | [Audit Report](./audits/tari-project__tari/2026-12-22_170ffc80/AUDIT_REPORT.md) |
| [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) | Bitcoin ZK Rollup / Sovereign SDK EVM (RISC0 / Clementine Bridge, Rust & Solidity) | `03d739f3e3` | 2026-12-18 | 2026-12-22 | `audited` | [Audit Report](./audits/chainwayxyz__citrea/2026-12-22_03d739f3/AUDIT_REPORT.md) |
| [piplabs/story](https://github.com/piplabs/story) | IP-Native EVM + CometBFT L1 PoS (Engine API CL/EL, Go & Solidity) | `6629ed11b5` | 2026-11-17 | 2026-12-22 | `audited` | [Audit Report](./audits/piplabs__story/2026-12-22_6629ed11/AUDIT_REPORT.md) |
| [berachain/beacon-kit](https://github.com/berachain/beacon-kit) | Proof-of-Liquidity EVM + CometBFT Modular Consensus L1 (BeaconKit, Go) | `bde089a033` | 2026-12-14 | 2026-12-22 | `audited` | [Audit Report](./audits/berachain__beacon-kit/2026-12-22_bde089a0/AUDIT_REPORT.md) |
| [aleo-labs-protocol/snarkOS](https://github.com/aleo-labs-protocol/snarkOS) | Zero-Knowledge L1 PoS/BFT (Narwhal-Bullshark / snarkVM, Rust) | `6333e04110` | 2026-12-23 | 2026-12-22 | `audited` | [Audit Report](./audits/aleo-labs-protocol__snarkOS/2026-12-22_6333e041/AUDIT_REPORT.md) |
| [Quantova/Quantova-Chain](https://github.com/Quantova/Quantova-Chain) | Post-Quantum L1 PoS/BFT (ML-DSA / EVM / Cross-Chain Bridge, Rust) | `8e5c22896c` | 2026-12-22 | 2026-12-22 | `audited` | [Audit Report](./audits/Quantova__Quantova-Chain/2026-12-22_8e5c2289/AUDIT_REPORT.md) |

### Verified Findings Index

| ID | Severity | Protocol | Layer(s) | Mainnet | Disclosure | Status | Upstream |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| [`BBH-2026-0-000006`](./findings/BBH-2026-0-000006/REPORT.md) | `S0` Critical | `lunfardo314/proxima` | L1 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/219ac81eb8e758a73a49502eb7c5d3c2887be5d5) |
| [`BBH-2026-0-000007`](./findings/BBH-2026-0-000007/REPORT.md) | `S0` Critical | `lunfardo314/proxima` | L1, L4 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/219ac81eb8e758a73a49502eb7c5d3c2887be5d5) |
| [`BBH-2026-0-000008`](./findings/BBH-2026-0-000008/REPORT.md) | `S0` Critical | `lunfardo314/proxima` | L4 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/219ac81eb8e758a73a49502eb7c5d3c2887be5d5) |
| [`BBH-2026-0-000016`](./findings/BBH-2026-0-000016/REPORT.md) | `S0` Critical | `Neptune-Crypto/neptune-core` | — | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-5v9g-5w86-mv4h) |
| [`BBH-2026-0-000017`](./findings/BBH-2026-0-000017/REPORT.md) | `S0` Critical | `Neptune-Crypto/neptune-core` | — | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-8vgc-xcm3-77pv) |
| [`BBH-2026-0-000034`](./findings/BBH-2026-0-000034/REPORT.md) | `S0` Critical | `z0-Network/z0` | L1, L3 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/5) |
| [`BBH-2026-0-000035`](./findings/BBH-2026-0-000035/REPORT.md) | `S0` Critical | `z0-Network/z0` | L7 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/6) |
| [`BBH-2026-0-000036`](./findings/BBH-2026-0-000036/REPORT.md) | `S0` Critical | `z0-Network/z0` | L5, L7 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/7) |
| [`BBH-2026-0-000037`](./findings/BBH-2026-0-000037/REPORT.md) | `S0` Critical | `z0-Network/z0` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/8) |
| [`BBH-2026-0-000038`](./findings/BBH-2026-0-000038/REPORT.md) | `S0` Critical | `z0-Network/z0` | L2 | No | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/9) |
| [`BBH-2026-0-000064`](./findings/BBH-2026-0-000064/REPORT.md) | `S0` Critical | `ignotusnemo/parano1d` | — | Yes | Encrypted (`NOID-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-7gq4-6hwv-2ffv) |
| [`BBH-2026-0-000065`](./findings/BBH-2026-0-000065/REPORT.md) | `S0` Critical | `ignotusnemo/parano1d` | — | Yes | Encrypted (`NOID-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-hqgx-6w7m-8r68) |
| [`BBH-2026-0-000092`](./findings/BBH-2026-0-000092/REPORT.md) | `S0` Critical | `soqucoin/soqucoin` | — | No | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-hh9f-xmjf-xqp9) |
| [`BBH-2026-0-000093`](./findings/BBH-2026-0-000093/REPORT.md) | `S0` Critical | `soqucoin/soqucoin` | — | No | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-4wqw-8xq3-f89x) |
| [`BBH-2026-0-000109`](./findings/BBH-2026-0-000109/REPORT.md) | `S0` Critical | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |
| [`BBH-2026-0-000110`](./findings/BBH-2026-0-000110/REPORT.md) | `S0` Critical | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |
| [`BBH-2026-0-000111`](./findings/BBH-2026-0-000111/REPORT.md) | `S0` Critical | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |
| [`BBH-2026-0-000112`](./findings/BBH-2026-0-000112/REPORT.md) | `S0` Critical | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |
| [`BBH-2026-0-000113`](./findings/BBH-2026-0-000113/REPORT.md) | `S0` Critical | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |
| [`BBH-2026-0-000136`](./findings/BBH-2026-0-000136/REPORT.md) | `S0` Critical | `lataris-network/lataris` | — | Yes | Encrypted (`LTR-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/lataris-network/lataris/security/advisories/GHSA-jm6c-6vgj-2ff4) |
| [`BBH-2026-0-000153`](./findings/BBH-2026-0-000153/REPORT.md) | `S0` Critical | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000154`](./findings/BBH-2026-0-000154/REPORT.md) | `S0` Critical | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000155`](./findings/BBH-2026-0-000155/REPORT.md) | `S0` Critical | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000156`](./findings/BBH-2026-0-000156/REPORT.md) | `S0` Critical | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000157`](./findings/BBH-2026-0-000157/REPORT.md) | `S0` Critical | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000158`](./findings/BBH-2026-0-000158/REPORT.md) | `S0` Critical | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000159`](./findings/BBH-2026-0-000159/REPORT.md) | `S0` Critical | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000160`](./findings/BBH-2026-0-000160/REPORT.md) | `S0` Critical | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000161`](./findings/BBH-2026-0-000161/REPORT.md) | `S0` Critical | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000187`](./findings/BBH-2026-0-000187/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L2, L4 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000188`](./findings/BBH-2026-0-000188/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L9, L10 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000189`](./findings/BBH-2026-0-000189/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L3, L5 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000190`](./findings/BBH-2026-0-000190/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L2, L3 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000191`](./findings/BBH-2026-0-000191/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L3 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000192`](./findings/BBH-2026-0-000192/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L2, L5 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000193`](./findings/BBH-2026-0-000193/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L2 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000194`](./findings/BBH-2026-0-000194/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L4 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000220`](./findings/BBH-2026-0-000220/REPORT.md) | `S0` Critical | `initia-labs/initia` | — | Yes | Encrypted (`INIT-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/initia-labs/initia/security/advisories/GHSA-7xhx-94vq-r7ph) |
| [`BBH-2026-0-000221`](./findings/BBH-2026-0-000221/REPORT.md) | `S0` Critical | `initia-labs/initia` | — | Yes | Encrypted (`INIT-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/initia-labs/initia/security/advisories/GHSA-48x2-hpjg-jfpr) |
| [`BBH-2026-0-000303`](./findings/BBH-2026-0-000303/REPORT.md) | `S0` Critical | `Tenrai-Technologies-Official/tenrai` | L2, L6, L7 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-0-000304`](./findings/BBH-2026-0-000304/REPORT.md) | `S0` Critical | `Tenrai-Technologies-Official/tenrai` | L1, L4, L5 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-0-000305`](./findings/BBH-2026-0-000305/REPORT.md) | `S0` Critical | `Tenrai-Technologies-Official/tenrai` | L7, L8 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-0-000315`](./findings/BBH-2026-0-000315/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000316`](./findings/BBH-2026-0-000316/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000317`](./findings/BBH-2026-0-000317/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000318`](./findings/BBH-2026-0-000318/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000319`](./findings/BBH-2026-0-000319/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000320`](./findings/BBH-2026-0-000320/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000321`](./findings/BBH-2026-0-000321/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000348`](./findings/BBH-2026-0-000348/REPORT.md) | `S0` Critical | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000349`](./findings/BBH-2026-0-000349/REPORT.md) | `S0` Critical | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000350`](./findings/BBH-2026-0-000350/REPORT.md) | `S0` Critical | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000351`](./findings/BBH-2026-0-000351/REPORT.md) | `S0` Critical | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000352`](./findings/BBH-2026-0-000352/REPORT.md) | `S0` Critical | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000353`](./findings/BBH-2026-0-000353/REPORT.md) | `S0` Critical | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000386`](./findings/BBH-2026-0-000386/REPORT.md) | `S0` Critical | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000387`](./findings/BBH-2026-0-000387/REPORT.md) | `S0` Critical | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000388`](./findings/BBH-2026-0-000388/REPORT.md) | `S0` Critical | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000389`](./findings/BBH-2026-0-000389/REPORT.md) | `S0` Critical | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000417`](./findings/BBH-2026-0-000417/REPORT.md) | `S0` Critical | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000418`](./findings/BBH-2026-0-000418/REPORT.md) | `S0` Critical | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000419`](./findings/BBH-2026-0-000419/REPORT.md) | `S0` Critical | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000442`](./findings/BBH-2026-0-000442/REPORT.md) | `S0` Critical | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000443`](./findings/BBH-2026-0-000443/REPORT.md) | `S0` Critical | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000444`](./findings/BBH-2026-0-000444/REPORT.md) | `S0` Critical | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000479`](./findings/BBH-2026-0-000479/REPORT.md) | `S0` Critical | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-0-000504`](./findings/BBH-2026-0-000504/REPORT.md) | `S0` Critical | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000529`](./findings/BBH-2026-0-000529/REPORT.md) | `S0` Critical | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000530`](./findings/BBH-2026-0-000530/REPORT.md) | `S0` Critical | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-0-000544`](./findings/BBH-2026-0-000544/REPORT.md) | `S0` Critical | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000009`](./findings/BBH-2026-1-000009/REPORT.md) | `S1` High | `lunfardo314/proxima` | L3 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/20a6f3a0b5117925641883e3be1ad6d07c19b000) |
| [`BBH-2026-1-000010`](./findings/BBH-2026-1-000010/REPORT.md) | `S1` High | `lunfardo314/proxima` | L3 | Yes | Public | `wontfix` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-1-000011`](./findings/BBH-2026-1-000011/REPORT.md) | `S1` High | `lunfardo314/proxima` | L2 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/8feb84f6c9a22f3b66bed13823a8e7ba0c77e1cd) |
| [`BBH-2026-1-000012`](./findings/BBH-2026-1-000012/REPORT.md) | `S1` High | `lunfardo314/proxima` | L5 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/9e3b72fa3693a87a5b9f15a67feab150cd6d6db6) |
| [`BBH-2026-1-000013`](./findings/BBH-2026-1-000013/REPORT.md) | `S1` High | `lunfardo314/proxima` | L2, L4, L5 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/9e3b72fa3693a87a5b9f15a67feab150cd6d6db6) |
| [`BBH-2026-1-000014`](./findings/BBH-2026-1-000014/REPORT.md) | `S1` High | `lunfardo314/proxima` | L1, L5 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/9e3b72fa3693a87a5b9f15a67feab150cd6d6db6) |
| [`BBH-2026-1-000018`](./findings/BBH-2026-1-000018/REPORT.md) | `S1` High | `Neptune-Crypto/neptune-core` | — | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-vhpw-4pc5-m9m9) |
| [`BBH-2026-1-000019`](./findings/BBH-2026-1-000019/REPORT.md) | `S1` High | `Neptune-Crypto/neptune-core` | — | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-c83h-rg6h-vpcg) |
| [`BBH-2026-1-000020`](./findings/BBH-2026-1-000020/REPORT.md) | `S1` High | `Neptune-Crypto/neptune-core` | — | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-rhpv-r8gh-rjf7) |
| [`BBH-2026-1-000039`](./findings/BBH-2026-1-000039/REPORT.md) | `S1` High | `z0-Network/z0` | L7 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-1-000040`](./findings/BBH-2026-1-000040/REPORT.md) | `S1` High | `z0-Network/z0` | L7 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-1-000041`](./findings/BBH-2026-1-000041/REPORT.md) | `S1` High | `z0-Network/z0` | L3 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-1-000042`](./findings/BBH-2026-1-000042/REPORT.md) | `S1` High | `z0-Network/z0` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-1-000043`](./findings/BBH-2026-1-000043/REPORT.md) | `S1` High | `z0-Network/z0` | L1, L2 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-1-000044`](./findings/BBH-2026-1-000044/REPORT.md) | `S1` High | `z0-Network/z0` | L2, L5 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-1-000045`](./findings/BBH-2026-1-000045/REPORT.md) | `S1` High | `z0-Network/z0` | L5, L7 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-1-000046`](./findings/BBH-2026-1-000046/REPORT.md) | `S1` High | `z0-Network/z0` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-1-000047`](./findings/BBH-2026-1-000047/REPORT.md) | `S1` High | `z0-Network/z0` | L2 | No | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-1-000048`](./findings/BBH-2026-1-000048/REPORT.md) | `S1` High | `z0-Network/z0` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-1-000066`](./findings/BBH-2026-1-000066/REPORT.md) | `S1` High | `ignotusnemo/parano1d` | L6, L7 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-1-000067`](./findings/BBH-2026-1-000067/REPORT.md) | `S1` High | `ignotusnemo/parano1d` | L7 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-1-000068`](./findings/BBH-2026-1-000068/REPORT.md) | `S1` High | `ignotusnemo/parano1d` | L7 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-1-000069`](./findings/BBH-2026-1-000069/REPORT.md) | `S1` High | `ignotusnemo/parano1d` | L7 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-1-000070`](./findings/BBH-2026-1-000070/REPORT.md) | `S1` High | `ignotusnemo/parano1d` | L7 | No | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-1-000071`](./findings/BBH-2026-1-000071/REPORT.md) | `S1` High | `ignotusnemo/parano1d` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-1-000072`](./findings/BBH-2026-1-000072/REPORT.md) | `S1` High | `ignotusnemo/parano1d` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-1-000073`](./findings/BBH-2026-1-000073/REPORT.md) | `S1` High | `ignotusnemo/parano1d` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-1-000074`](./findings/BBH-2026-1-000074/REPORT.md) | `S1` High | `ignotusnemo/parano1d` | L5, L8 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-1-000075`](./findings/BBH-2026-1-000075/REPORT.md) | `S1` High | `ignotusnemo/parano1d` | L8, L3 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-1-000094`](./findings/BBH-2026-1-000094/REPORT.md) | `S1` High | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-1-000095`](./findings/BBH-2026-1-000095/REPORT.md) | `S1` High | `soqucoin/soqucoin` | — | No | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-1-000096`](./findings/BBH-2026-1-000096/REPORT.md) | `S1` High | `soqucoin/soqucoin` | — | No | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-1-000097`](./findings/BBH-2026-1-000097/REPORT.md) | `S1` High | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-1-000098`](./findings/BBH-2026-1-000098/REPORT.md) | `S1` High | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-1-000114`](./findings/BBH-2026-1-000114/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000115`](./findings/BBH-2026-1-000115/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000116`](./findings/BBH-2026-1-000116/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000117`](./findings/BBH-2026-1-000117/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000118`](./findings/BBH-2026-1-000118/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000119`](./findings/BBH-2026-1-000119/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000120`](./findings/BBH-2026-1-000120/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000121`](./findings/BBH-2026-1-000121/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000122`](./findings/BBH-2026-1-000122/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | — | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000137`](./findings/BBH-2026-1-000137/REPORT.md) | `S1` High | `lataris-network/lataris` | — | Yes | Encrypted (`LTR-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/lataris-network/lataris/security/advisories/GHSA-45vf-gg5j-q7pq) |
| [`BBH-2026-1-000138`](./findings/BBH-2026-1-000138/REPORT.md) | `S1` High | `lataris-network/lataris` | — | Yes | Encrypted (`LTR-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/lataris-network/lataris/security/advisories/GHSA-45vf-gg5j-q7pq) |
| [`BBH-2026-1-000139`](./findings/BBH-2026-1-000139/REPORT.md) | `S1` High | `lataris-network/lataris` | — | Yes | Encrypted (`LTR-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/lataris-network/lataris/security/advisories/GHSA-45vf-gg5j-q7pq) |
| [`BBH-2026-1-000140`](./findings/BBH-2026-1-000140/REPORT.md) | `S1` High | `lataris-network/lataris` | — | Yes | Encrypted (`LTR-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/lataris-network/lataris/security/advisories/GHSA-45vf-gg5j-q7pq) |
| [`BBH-2026-1-000162`](./findings/BBH-2026-1-000162/REPORT.md) | `S1` High | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000163`](./findings/BBH-2026-1-000163/REPORT.md) | `S1` High | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000164`](./findings/BBH-2026-1-000164/REPORT.md) | `S1` High | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000165`](./findings/BBH-2026-1-000165/REPORT.md) | `S1` High | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000166`](./findings/BBH-2026-1-000166/REPORT.md) | `S1` High | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000167`](./findings/BBH-2026-1-000167/REPORT.md) | `S1` High | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000168`](./findings/BBH-2026-1-000168/REPORT.md) | `S1` High | `warthog-network/core` | — | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000179`](./findings/BBH-2026-1-000179/REPORT.md) | `S1` High | `scruple-money/scruple` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/scruple-money/scruple/issues/56) |
| [`BBH-2026-1-000180`](./findings/BBH-2026-1-000180/REPORT.md) | `S1` High | `scruple-money/scruple` | L1, L3, L5 | Yes | Public | `disclosed` | [Link](https://github.com/scruple-money/scruple/issues/56) |
| [`BBH-2026-1-000181`](./findings/BBH-2026-1-000181/REPORT.md) | `S1` High | `scruple-money/scruple` | L2, L5, L8 | Yes | Public | `disclosed` | [Link](https://github.com/scruple-money/scruple/issues/56) |
| [`BBH-2026-1-000195`](./findings/BBH-2026-1-000195/REPORT.md) | `S1` High | `iriumlabs/irium` | L1, L4, L6 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000196`](./findings/BBH-2026-1-000196/REPORT.md) | `S1` High | `iriumlabs/irium` | L6, L9 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000197`](./findings/BBH-2026-1-000197/REPORT.md) | `S1` High | `iriumlabs/irium` | L1, L4, L8 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000198`](./findings/BBH-2026-1-000198/REPORT.md) | `S1` High | `iriumlabs/irium` | L1, L6 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000199`](./findings/BBH-2026-1-000199/REPORT.md) | `S1` High | `iriumlabs/irium` | L6 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000200`](./findings/BBH-2026-1-000200/REPORT.md) | `S1` High | `iriumlabs/irium` | L6 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000201`](./findings/BBH-2026-1-000201/REPORT.md) | `S1` High | `iriumlabs/irium` | L6 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000202`](./findings/BBH-2026-1-000202/REPORT.md) | `S1` High | `iriumlabs/irium` | L6, L8 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000203`](./findings/BBH-2026-1-000203/REPORT.md) | `S1` High | `iriumlabs/irium` | L4, L5 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000204`](./findings/BBH-2026-1-000204/REPORT.md) | `S1` High | `iriumlabs/irium` | L1, L5 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000205`](./findings/BBH-2026-1-000205/REPORT.md) | `S1` High | `iriumlabs/irium` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000206`](./findings/BBH-2026-1-000206/REPORT.md) | `S1` High | `iriumlabs/irium` | L9, L10 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/93) |
| [`BBH-2026-1-000278`](./findings/BBH-2026-1-000278/REPORT.md) | `S1` High | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-1-000279`](./findings/BBH-2026-1-000279/REPORT.md) | `S1` High | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-1-000280`](./findings/BBH-2026-1-000280/REPORT.md) | `S1` High | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-1-000281`](./findings/BBH-2026-1-000281/REPORT.md) | `S1` High | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-1-000282`](./findings/BBH-2026-1-000282/REPORT.md) | `S1` High | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-1-000292`](./findings/BBH-2026-1-000292/REPORT.md) | `S1` High | `pearl-research-labs/pearl` | — | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-6rv8-mfpm-xgvw) |
| [`BBH-2026-1-000293`](./findings/BBH-2026-1-000293/REPORT.md) | `S1` High | `pearl-research-labs/pearl` | — | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-frc2-m4hq-3vq5) |
| [`BBH-2026-1-000294`](./findings/BBH-2026-1-000294/REPORT.md) | `S1` High | `pearl-research-labs/pearl` | — | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-wqv9-xq2v-333f) |
| [`BBH-2026-1-000306`](./findings/BBH-2026-1-000306/REPORT.md) | `S1` High | `Tenrai-Technologies-Official/tenrai` | L7, L8 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-1-000307`](./findings/BBH-2026-1-000307/REPORT.md) | `S1` High | `Tenrai-Technologies-Official/tenrai` | L6, L7, L8 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-1-000308`](./findings/BBH-2026-1-000308/REPORT.md) | `S1` High | `Tenrai-Technologies-Official/tenrai` | L1, L4 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-1-000322`](./findings/BBH-2026-1-000322/REPORT.md) | `S1` High | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000323`](./findings/BBH-2026-1-000323/REPORT.md) | `S1` High | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000324`](./findings/BBH-2026-1-000324/REPORT.md) | `S1` High | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000325`](./findings/BBH-2026-1-000325/REPORT.md) | `S1` High | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000326`](./findings/BBH-2026-1-000326/REPORT.md) | `S1` High | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000327`](./findings/BBH-2026-1-000327/REPORT.md) | `S1` High | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000328`](./findings/BBH-2026-1-000328/REPORT.md) | `S1` High | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000329`](./findings/BBH-2026-1-000329/REPORT.md) | `S1` High | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000330`](./findings/BBH-2026-1-000330/REPORT.md) | `S1` High | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000331`](./findings/BBH-2026-1-000331/REPORT.md) | `S1` High | `ergoplatform/ergo` | — | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000354`](./findings/BBH-2026-1-000354/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000355`](./findings/BBH-2026-1-000355/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000356`](./findings/BBH-2026-1-000356/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000357`](./findings/BBH-2026-1-000357/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000358`](./findings/BBH-2026-1-000358/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000359`](./findings/BBH-2026-1-000359/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000360`](./findings/BBH-2026-1-000360/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000361`](./findings/BBH-2026-1-000361/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000362`](./findings/BBH-2026-1-000362/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000363`](./findings/BBH-2026-1-000363/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000364`](./findings/BBH-2026-1-000364/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000365`](./findings/BBH-2026-1-000365/REPORT.md) | `S1` High | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000390`](./findings/BBH-2026-1-000390/REPORT.md) | `S1` High | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000391`](./findings/BBH-2026-1-000391/REPORT.md) | `S1` High | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000392`](./findings/BBH-2026-1-000392/REPORT.md) | `S1` High | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000393`](./findings/BBH-2026-1-000393/REPORT.md) | `S1` High | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000394`](./findings/BBH-2026-1-000394/REPORT.md) | `S1` High | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000420`](./findings/BBH-2026-1-000420/REPORT.md) | `S1` High | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000421`](./findings/BBH-2026-1-000421/REPORT.md) | `S1` High | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000422`](./findings/BBH-2026-1-000422/REPORT.md) | `S1` High | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000423`](./findings/BBH-2026-1-000423/REPORT.md) | `S1` High | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000424`](./findings/BBH-2026-1-000424/REPORT.md) | `S1` High | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000425`](./findings/BBH-2026-1-000425/REPORT.md) | `S1` High | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000426`](./findings/BBH-2026-1-000426/REPORT.md) | `S1` High | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000445`](./findings/BBH-2026-1-000445/REPORT.md) | `S1` High | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000446`](./findings/BBH-2026-1-000446/REPORT.md) | `S1` High | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000447`](./findings/BBH-2026-1-000447/REPORT.md) | `S1` High | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000448`](./findings/BBH-2026-1-000448/REPORT.md) | `S1` High | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000449`](./findings/BBH-2026-1-000449/REPORT.md) | `S1` High | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000450`](./findings/BBH-2026-1-000450/REPORT.md) | `S1` High | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000451`](./findings/BBH-2026-1-000451/REPORT.md) | `S1` High | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000452`](./findings/BBH-2026-1-000452/REPORT.md) | `S1` High | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000480`](./findings/BBH-2026-1-000480/REPORT.md) | `S1` High | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-1-000481`](./findings/BBH-2026-1-000481/REPORT.md) | `S1` High | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-1-000482`](./findings/BBH-2026-1-000482/REPORT.md) | `S1` High | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-1-000483`](./findings/BBH-2026-1-000483/REPORT.md) | `S1` High | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-1-000484`](./findings/BBH-2026-1-000484/REPORT.md) | `S1` High | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-1-000485`](./findings/BBH-2026-1-000485/REPORT.md) | `S1` High | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-1-000486`](./findings/BBH-2026-1-000486/REPORT.md) | `S1` High | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-1-000487`](./findings/BBH-2026-1-000487/REPORT.md) | `S1` High | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-1-000505`](./findings/BBH-2026-1-000505/REPORT.md) | `S1` High | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000506`](./findings/BBH-2026-1-000506/REPORT.md) | `S1` High | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000507`](./findings/BBH-2026-1-000507/REPORT.md) | `S1` High | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000508`](./findings/BBH-2026-1-000508/REPORT.md) | `S1` High | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000509`](./findings/BBH-2026-1-000509/REPORT.md) | `S1` High | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000510`](./findings/BBH-2026-1-000510/REPORT.md) | `S1` High | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000531`](./findings/BBH-2026-1-000531/REPORT.md) | `S1` High | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000532`](./findings/BBH-2026-1-000532/REPORT.md) | `S1` High | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000533`](./findings/BBH-2026-1-000533/REPORT.md) | `S1` High | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000545`](./findings/BBH-2026-1-000545/REPORT.md) | `S1` High | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000546`](./findings/BBH-2026-1-000546/REPORT.md) | `S1` High | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000560`](./findings/BBH-2026-1-000560/REPORT.md) | `S1` High | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000561`](./findings/BBH-2026-1-000561/REPORT.md) | `S1` High | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000562`](./findings/BBH-2026-1-000562/REPORT.md) | `S1` High | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000563`](./findings/BBH-2026-1-000563/REPORT.md) | `S1` High | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000587`](./findings/BBH-2026-1-000587/REPORT.md) | `S1` High | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000588`](./findings/BBH-2026-1-000588/REPORT.md) | `S1` High | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000589`](./findings/BBH-2026-1-000589/REPORT.md) | `S1` High | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000590`](./findings/BBH-2026-1-000590/REPORT.md) | `S1` High | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000605`](./findings/BBH-2026-1-000605/REPORT.md) | `S1` High | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000606`](./findings/BBH-2026-1-000606/REPORT.md) | `S1` High | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000607`](./findings/BBH-2026-1-000607/REPORT.md) | `S1` High | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000608`](./findings/BBH-2026-1-000608/REPORT.md) | `S1` High | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000609`](./findings/BBH-2026-1-000609/REPORT.md) | `S1` High | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000622`](./findings/BBH-2026-1-000622/REPORT.md) | `S1` High | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000639`](./findings/BBH-2026-1-000639/REPORT.md) | `S1` High | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000673`](./findings/BBH-2026-1-000673/REPORT.md) | `S1` High | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000674`](./findings/BBH-2026-1-000674/REPORT.md) | `S1` High | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000675`](./findings/BBH-2026-1-000675/REPORT.md) | `S1` High | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000676`](./findings/BBH-2026-1-000676/REPORT.md) | `S1` High | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000677`](./findings/BBH-2026-1-000677/REPORT.md) | `S1` High | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000678`](./findings/BBH-2026-1-000678/REPORT.md) | `S1` High | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000679`](./findings/BBH-2026-1-000679/REPORT.md) | `S1` High | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000680`](./findings/BBH-2026-1-000680/REPORT.md) | `S1` High | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000681`](./findings/BBH-2026-1-000681/REPORT.md) | `S1` High | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000682`](./findings/BBH-2026-1-000682/REPORT.md) | `S1` High | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000701`](./findings/BBH-2026-1-000701/REPORT.md) | `S1` High | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000702`](./findings/BBH-2026-1-000702/REPORT.md) | `S1` High | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000703`](./findings/BBH-2026-1-000703/REPORT.md) | `S1` High | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000704`](./findings/BBH-2026-1-000704/REPORT.md) | `S1` High | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000705`](./findings/BBH-2026-1-000705/REPORT.md) | `S1` High | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-1-000706`](./findings/BBH-2026-1-000706/REPORT.md) | `S1` High | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000001`](./findings/BBH-2026-2-000001/REPORT.md) | `S2` Medium | `lunfardo314/proxima` | L1 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/72) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/ed1524aa5d081e96e656d490d24c453e96ec20a5) |
| [`BBH-2026-2-000015`](./findings/BBH-2026-2-000015/REPORT.md) | `S2` Medium | `lunfardo314/proxima` | L3, L5 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/9e3b72fa3693a87a5b9f15a67feab150cd6d6db6) |
| [`BBH-2026-2-000049`](./findings/BBH-2026-2-000049/REPORT.md) | `S2` Medium | `z0-Network/z0` | L4 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-2-000050`](./findings/BBH-2026-2-000050/REPORT.md) | `S2` Medium | `z0-Network/z0` | L2 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-2-000051`](./findings/BBH-2026-2-000051/REPORT.md) | `S2` Medium | `z0-Network/z0` | L2 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-2-000052`](./findings/BBH-2026-2-000052/REPORT.md) | `S2` Medium | `z0-Network/z0` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-2-000053`](./findings/BBH-2026-2-000053/REPORT.md) | `S2` Medium | `z0-Network/z0` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-2-000054`](./findings/BBH-2026-2-000054/REPORT.md) | `S2` Medium | `z0-Network/z0` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-2-000055`](./findings/BBH-2026-2-000055/REPORT.md) | `S2` Medium | `z0-Network/z0` | L7 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-2-000056`](./findings/BBH-2026-2-000056/REPORT.md) | `S2` Medium | `z0-Network/z0` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-2-000076`](./findings/BBH-2026-2-000076/REPORT.md) | `S2` Medium | `ignotusnemo/parano1d` | L7, L10 | No | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-2-000077`](./findings/BBH-2026-2-000077/REPORT.md) | `S2` Medium | `ignotusnemo/parano1d` | L8 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-2-000078`](./findings/BBH-2026-2-000078/REPORT.md) | `S2` Medium | `ignotusnemo/parano1d` | L8 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-2-000079`](./findings/BBH-2026-2-000079/REPORT.md) | `S2` Medium | `ignotusnemo/parano1d` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-2-000080`](./findings/BBH-2026-2-000080/REPORT.md) | `S2` Medium | `ignotusnemo/parano1d` | L1, L3 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-2-000081`](./findings/BBH-2026-2-000081/REPORT.md) | `S2` Medium | `ignotusnemo/parano1d` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-2-000099`](./findings/BBH-2026-2-000099/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000100`](./findings/BBH-2026-2-000100/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000101`](./findings/BBH-2026-2-000101/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000102`](./findings/BBH-2026-2-000102/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000103`](./findings/BBH-2026-2-000103/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000104`](./findings/BBH-2026-2-000104/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000123`](./findings/BBH-2026-2-000123/REPORT.md) | `S2` Medium | `xelis-project/xelis-blockchain` | L3, L6 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/156) |
| [`BBH-2026-2-000124`](./findings/BBH-2026-2-000124/REPORT.md) | `S2` Medium | `xelis-project/xelis-blockchain` | L2, L6 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/156) |
| [`BBH-2026-2-000125`](./findings/BBH-2026-2-000125/REPORT.md) | `S2` Medium | `xelis-project/xelis-blockchain` | L4 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/156) |
| [`BBH-2026-2-000126`](./findings/BBH-2026-2-000126/REPORT.md) | `S2` Medium | `xelis-project/xelis-blockchain` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/156) |
| [`BBH-2026-2-000127`](./findings/BBH-2026-2-000127/REPORT.md) | `S2` Medium | `xelis-project/xelis-blockchain` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/156) |
| [`BBH-2026-2-000128`](./findings/BBH-2026-2-000128/REPORT.md) | `S2` Medium | `xelis-project/xelis-blockchain` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/156) |
| [`BBH-2026-2-000129`](./findings/BBH-2026-2-000129/REPORT.md) | `S2` Medium | `xelis-project/xelis-blockchain` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/156) |
| [`BBH-2026-2-000141`](./findings/BBH-2026-2-000141/REPORT.md) | `S2` Medium | `lataris-network/lataris` | L3, L7 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/18) |
| [`BBH-2026-2-000142`](./findings/BBH-2026-2-000142/REPORT.md) | `S2` Medium | `lataris-network/lataris` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/18) |
| [`BBH-2026-2-000143`](./findings/BBH-2026-2-000143/REPORT.md) | `S2` Medium | `lataris-network/lataris` | L8 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/18) |
| [`BBH-2026-2-000144`](./findings/BBH-2026-2-000144/REPORT.md) | `S2` Medium | `lataris-network/lataris` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/18) |
| [`BBH-2026-2-000145`](./findings/BBH-2026-2-000145/REPORT.md) | `S2` Medium | `lataris-network/lataris` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/18) |
| [`BBH-2026-2-000146`](./findings/BBH-2026-2-000146/REPORT.md) | `S2` Medium | `lataris-network/lataris` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/18) |
| [`BBH-2026-2-000169`](./findings/BBH-2026-2-000169/REPORT.md) | `S2` Medium | `warthog-network/core` | L1 | Yes | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/79) |
| [`BBH-2026-2-000170`](./findings/BBH-2026-2-000170/REPORT.md) | `S2` Medium | `warthog-network/core` | L2, L4, L10 | Yes | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/79) |
| [`BBH-2026-2-000171`](./findings/BBH-2026-2-000171/REPORT.md) | `S2` Medium | `warthog-network/core` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/79) |
| [`BBH-2026-2-000172`](./findings/BBH-2026-2-000172/REPORT.md) | `S2` Medium | `warthog-network/core` | L8 | Yes | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/79) |
| [`BBH-2026-2-000173`](./findings/BBH-2026-2-000173/REPORT.md) | `S2` Medium | `warthog-network/core` | L5, L9 | Yes | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/79) |
| [`BBH-2026-2-000174`](./findings/BBH-2026-2-000174/REPORT.md) | `S2` Medium | `warthog-network/core` | L4, L10 | Yes | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/79) |
| [`BBH-2026-2-000182`](./findings/BBH-2026-2-000182/REPORT.md) | `S2` Medium | `scruple-money/scruple` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/scruple-money/scruple/issues/57) |
| [`BBH-2026-2-000183`](./findings/BBH-2026-2-000183/REPORT.md) | `S2` Medium | `scruple-money/scruple` | L9, L10 | Yes | Public | `disclosed` | [Link](https://github.com/scruple-money/scruple/issues/57) |
| [`BBH-2026-2-000207`](./findings/BBH-2026-2-000207/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L1, L2 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000208`](./findings/BBH-2026-2-000208/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L1, L4 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000209`](./findings/BBH-2026-2-000209/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L1, L4 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000210`](./findings/BBH-2026-2-000210/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L6, L7 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000211`](./findings/BBH-2026-2-000211/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L1, L8, L9 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000212`](./findings/BBH-2026-2-000212/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L1, L6 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000213`](./findings/BBH-2026-2-000213/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000214`](./findings/BBH-2026-2-000214/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L6, L10 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000215`](./findings/BBH-2026-2-000215/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L5, L9 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000216`](./findings/BBH-2026-2-000216/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000217`](./findings/BBH-2026-2-000217/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L8, L10 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000218`](./findings/BBH-2026-2-000218/REPORT.md) | `S2` Medium | `iriumlabs/irium` | L6 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/90) |
| [`BBH-2026-2-000283`](./findings/BBH-2026-2-000283/REPORT.md) | `S2` Medium | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-2-000284`](./findings/BBH-2026-2-000284/REPORT.md) | `S2` Medium | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-2-000285`](./findings/BBH-2026-2-000285/REPORT.md) | `S2` Medium | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-2-000286`](./findings/BBH-2026-2-000286/REPORT.md) | `S2` Medium | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-2-000295`](./findings/BBH-2026-2-000295/REPORT.md) | `S2` Medium | `pearl-research-labs/pearl` | — | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-2-000296`](./findings/BBH-2026-2-000296/REPORT.md) | `S2` Medium | `pearl-research-labs/pearl` | — | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-2-000297`](./findings/BBH-2026-2-000297/REPORT.md) | `S2` Medium | `pearl-research-labs/pearl` | — | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-2-000298`](./findings/BBH-2026-2-000298/REPORT.md) | `S2` Medium | `pearl-research-labs/pearl` | — | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-2-000299`](./findings/BBH-2026-2-000299/REPORT.md) | `S2` Medium | `pearl-research-labs/pearl` | — | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-2-000309`](./findings/BBH-2026-2-000309/REPORT.md) | `S2` Medium | `Tenrai-Technologies-Official/tenrai` | L7, L8, L9 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-2-000310`](./findings/BBH-2026-2-000310/REPORT.md) | `S2` Medium | `Tenrai-Technologies-Official/tenrai` | L1, L3 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-2-000311`](./findings/BBH-2026-2-000311/REPORT.md) | `S2` Medium | `Tenrai-Technologies-Official/tenrai` | L5, L8 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-2-000312`](./findings/BBH-2026-2-000312/REPORT.md) | `S2` Medium | `Tenrai-Technologies-Official/tenrai` | L8, L9 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-2-000332`](./findings/BBH-2026-2-000332/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L1, L8 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000333`](./findings/BBH-2026-2-000333/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L9, L10 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000334`](./findings/BBH-2026-2-000334/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L1, L8 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000335`](./findings/BBH-2026-2-000335/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L1, L8 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000336`](./findings/BBH-2026-2-000336/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L5, L7 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000337`](./findings/BBH-2026-2-000337/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L7, L8 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000338`](./findings/BBH-2026-2-000338/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L5, L9 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000339`](./findings/BBH-2026-2-000339/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L8, L10 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000340`](./findings/BBH-2026-2-000340/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L1, L8 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000341`](./findings/BBH-2026-2-000341/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L9 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000342`](./findings/BBH-2026-2-000342/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L7, L8, L9 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000343`](./findings/BBH-2026-2-000343/REPORT.md) | `S2` Medium | `ergoplatform/ergo` | L7 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3032) |
| [`BBH-2026-2-000366`](./findings/BBH-2026-2-000366/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000367`](./findings/BBH-2026-2-000367/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000368`](./findings/BBH-2026-2-000368/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000369`](./findings/BBH-2026-2-000369/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000370`](./findings/BBH-2026-2-000370/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000371`](./findings/BBH-2026-2-000371/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000372`](./findings/BBH-2026-2-000372/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000373`](./findings/BBH-2026-2-000373/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000374`](./findings/BBH-2026-2-000374/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000375`](./findings/BBH-2026-2-000375/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000376`](./findings/BBH-2026-2-000376/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000377`](./findings/BBH-2026-2-000377/REPORT.md) | `S2` Medium | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000395`](./findings/BBH-2026-2-000395/REPORT.md) | `S2` Medium | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000396`](./findings/BBH-2026-2-000396/REPORT.md) | `S2` Medium | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000397`](./findings/BBH-2026-2-000397/REPORT.md) | `S2` Medium | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000398`](./findings/BBH-2026-2-000398/REPORT.md) | `S2` Medium | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000399`](./findings/BBH-2026-2-000399/REPORT.md) | `S2` Medium | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000400`](./findings/BBH-2026-2-000400/REPORT.md) | `S2` Medium | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000401`](./findings/BBH-2026-2-000401/REPORT.md) | `S2` Medium | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000402`](./findings/BBH-2026-2-000402/REPORT.md) | `S2` Medium | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000403`](./findings/BBH-2026-2-000403/REPORT.md) | `S2` Medium | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000427`](./findings/BBH-2026-2-000427/REPORT.md) | `S2` Medium | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000428`](./findings/BBH-2026-2-000428/REPORT.md) | `S2` Medium | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000429`](./findings/BBH-2026-2-000429/REPORT.md) | `S2` Medium | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000430`](./findings/BBH-2026-2-000430/REPORT.md) | `S2` Medium | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000431`](./findings/BBH-2026-2-000431/REPORT.md) | `S2` Medium | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000432`](./findings/BBH-2026-2-000432/REPORT.md) | `S2` Medium | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000433`](./findings/BBH-2026-2-000433/REPORT.md) | `S2` Medium | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000434`](./findings/BBH-2026-2-000434/REPORT.md) | `S2` Medium | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000435`](./findings/BBH-2026-2-000435/REPORT.md) | `S2` Medium | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000436`](./findings/BBH-2026-2-000436/REPORT.md) | `S2` Medium | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000453`](./findings/BBH-2026-2-000453/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000454`](./findings/BBH-2026-2-000454/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000455`](./findings/BBH-2026-2-000455/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000456`](./findings/BBH-2026-2-000456/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000457`](./findings/BBH-2026-2-000457/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000458`](./findings/BBH-2026-2-000458/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000459`](./findings/BBH-2026-2-000459/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000460`](./findings/BBH-2026-2-000460/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000461`](./findings/BBH-2026-2-000461/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000462`](./findings/BBH-2026-2-000462/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000463`](./findings/BBH-2026-2-000463/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000464`](./findings/BBH-2026-2-000464/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000465`](./findings/BBH-2026-2-000465/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000466`](./findings/BBH-2026-2-000466/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000467`](./findings/BBH-2026-2-000467/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000468`](./findings/BBH-2026-2-000468/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000469`](./findings/BBH-2026-2-000469/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000470`](./findings/BBH-2026-2-000470/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000471`](./findings/BBH-2026-2-000471/REPORT.md) | `S2` Medium | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000488`](./findings/BBH-2026-2-000488/REPORT.md) | `S2` Medium | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-2-000489`](./findings/BBH-2026-2-000489/REPORT.md) | `S2` Medium | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-2-000490`](./findings/BBH-2026-2-000490/REPORT.md) | `S2` Medium | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-2-000491`](./findings/BBH-2026-2-000491/REPORT.md) | `S2` Medium | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-2-000492`](./findings/BBH-2026-2-000492/REPORT.md) | `S2` Medium | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-2-000493`](./findings/BBH-2026-2-000493/REPORT.md) | `S2` Medium | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-2-000494`](./findings/BBH-2026-2-000494/REPORT.md) | `S2` Medium | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-2-000495`](./findings/BBH-2026-2-000495/REPORT.md) | `S2` Medium | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-2-000496`](./findings/BBH-2026-2-000496/REPORT.md) | `S2` Medium | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-2-000497`](./findings/BBH-2026-2-000497/REPORT.md) | `S2` Medium | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-2-000511`](./findings/BBH-2026-2-000511/REPORT.md) | `S2` Medium | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000512`](./findings/BBH-2026-2-000512/REPORT.md) | `S2` Medium | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000513`](./findings/BBH-2026-2-000513/REPORT.md) | `S2` Medium | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000514`](./findings/BBH-2026-2-000514/REPORT.md) | `S2` Medium | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000515`](./findings/BBH-2026-2-000515/REPORT.md) | `S2` Medium | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000516`](./findings/BBH-2026-2-000516/REPORT.md) | `S2` Medium | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000517`](./findings/BBH-2026-2-000517/REPORT.md) | `S2` Medium | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000518`](./findings/BBH-2026-2-000518/REPORT.md) | `S2` Medium | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000519`](./findings/BBH-2026-2-000519/REPORT.md) | `S2` Medium | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000534`](./findings/BBH-2026-2-000534/REPORT.md) | `S2` Medium | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000535`](./findings/BBH-2026-2-000535/REPORT.md) | `S2` Medium | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000536`](./findings/BBH-2026-2-000536/REPORT.md) | `S2` Medium | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000537`](./findings/BBH-2026-2-000537/REPORT.md) | `S2` Medium | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000538`](./findings/BBH-2026-2-000538/REPORT.md) | `S2` Medium | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000539`](./findings/BBH-2026-2-000539/REPORT.md) | `S2` Medium | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000540`](./findings/BBH-2026-2-000540/REPORT.md) | `S2` Medium | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000547`](./findings/BBH-2026-2-000547/REPORT.md) | `S2` Medium | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000548`](./findings/BBH-2026-2-000548/REPORT.md) | `S2` Medium | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000549`](./findings/BBH-2026-2-000549/REPORT.md) | `S2` Medium | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000550`](./findings/BBH-2026-2-000550/REPORT.md) | `S2` Medium | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000551`](./findings/BBH-2026-2-000551/REPORT.md) | `S2` Medium | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000564`](./findings/BBH-2026-2-000564/REPORT.md) | `S2` Medium | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000565`](./findings/BBH-2026-2-000565/REPORT.md) | `S2` Medium | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000566`](./findings/BBH-2026-2-000566/REPORT.md) | `S2` Medium | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000567`](./findings/BBH-2026-2-000567/REPORT.md) | `S2` Medium | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000568`](./findings/BBH-2026-2-000568/REPORT.md) | `S2` Medium | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000569`](./findings/BBH-2026-2-000569/REPORT.md) | `S2` Medium | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000570`](./findings/BBH-2026-2-000570/REPORT.md) | `S2` Medium | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000571`](./findings/BBH-2026-2-000571/REPORT.md) | `S2` Medium | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000591`](./findings/BBH-2026-2-000591/REPORT.md) | `S2` Medium | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000592`](./findings/BBH-2026-2-000592/REPORT.md) | `S2` Medium | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000593`](./findings/BBH-2026-2-000593/REPORT.md) | `S2` Medium | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000594`](./findings/BBH-2026-2-000594/REPORT.md) | `S2` Medium | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000595`](./findings/BBH-2026-2-000595/REPORT.md) | `S2` Medium | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000596`](./findings/BBH-2026-2-000596/REPORT.md) | `S2` Medium | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000597`](./findings/BBH-2026-2-000597/REPORT.md) | `S2` Medium | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000598`](./findings/BBH-2026-2-000598/REPORT.md) | `S2` Medium | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000610`](./findings/BBH-2026-2-000610/REPORT.md) | `S2` Medium | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000611`](./findings/BBH-2026-2-000611/REPORT.md) | `S2` Medium | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000612`](./findings/BBH-2026-2-000612/REPORT.md) | `S2` Medium | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000613`](./findings/BBH-2026-2-000613/REPORT.md) | `S2` Medium | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000614`](./findings/BBH-2026-2-000614/REPORT.md) | `S2` Medium | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000615`](./findings/BBH-2026-2-000615/REPORT.md) | `S2` Medium | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000616`](./findings/BBH-2026-2-000616/REPORT.md) | `S2` Medium | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000617`](./findings/BBH-2026-2-000617/REPORT.md) | `S2` Medium | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000623`](./findings/BBH-2026-2-000623/REPORT.md) | `S2` Medium | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000624`](./findings/BBH-2026-2-000624/REPORT.md) | `S2` Medium | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000625`](./findings/BBH-2026-2-000625/REPORT.md) | `S2` Medium | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000626`](./findings/BBH-2026-2-000626/REPORT.md) | `S2` Medium | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000627`](./findings/BBH-2026-2-000627/REPORT.md) | `S2` Medium | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000628`](./findings/BBH-2026-2-000628/REPORT.md) | `S2` Medium | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000629`](./findings/BBH-2026-2-000629/REPORT.md) | `S2` Medium | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000640`](./findings/BBH-2026-2-000640/REPORT.md) | `S2` Medium | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000641`](./findings/BBH-2026-2-000641/REPORT.md) | `S2` Medium | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000652`](./findings/BBH-2026-2-000652/REPORT.md) | `S2` Medium | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000653`](./findings/BBH-2026-2-000653/REPORT.md) | `S2` Medium | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000654`](./findings/BBH-2026-2-000654/REPORT.md) | `S2` Medium | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000655`](./findings/BBH-2026-2-000655/REPORT.md) | `S2` Medium | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000656`](./findings/BBH-2026-2-000656/REPORT.md) | `S2` Medium | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000657`](./findings/BBH-2026-2-000657/REPORT.md) | `S2` Medium | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000658`](./findings/BBH-2026-2-000658/REPORT.md) | `S2` Medium | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000659`](./findings/BBH-2026-2-000659/REPORT.md) | `S2` Medium | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000660`](./findings/BBH-2026-2-000660/REPORT.md) | `S2` Medium | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000661`](./findings/BBH-2026-2-000661/REPORT.md) | `S2` Medium | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000683`](./findings/BBH-2026-2-000683/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000684`](./findings/BBH-2026-2-000684/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000685`](./findings/BBH-2026-2-000685/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000686`](./findings/BBH-2026-2-000686/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000687`](./findings/BBH-2026-2-000687/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000688`](./findings/BBH-2026-2-000688/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000689`](./findings/BBH-2026-2-000689/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000690`](./findings/BBH-2026-2-000690/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000691`](./findings/BBH-2026-2-000691/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000692`](./findings/BBH-2026-2-000692/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000693`](./findings/BBH-2026-2-000693/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000694`](./findings/BBH-2026-2-000694/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000695`](./findings/BBH-2026-2-000695/REPORT.md) | `S2` Medium | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000707`](./findings/BBH-2026-2-000707/REPORT.md) | `S2` Medium | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000708`](./findings/BBH-2026-2-000708/REPORT.md) | `S2` Medium | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000709`](./findings/BBH-2026-2-000709/REPORT.md) | `S2` Medium | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000710`](./findings/BBH-2026-2-000710/REPORT.md) | `S2` Medium | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000711`](./findings/BBH-2026-2-000711/REPORT.md) | `S2` Medium | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000712`](./findings/BBH-2026-2-000712/REPORT.md) | `S2` Medium | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000713`](./findings/BBH-2026-2-000713/REPORT.md) | `S2` Medium | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000714`](./findings/BBH-2026-2-000714/REPORT.md) | `S2` Medium | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000715`](./findings/BBH-2026-2-000715/REPORT.md) | `S2` Medium | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-2-000716`](./findings/BBH-2026-2-000716/REPORT.md) | `S2` Medium | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000002`](./findings/BBH-2026-3-000002/REPORT.md) | `S3` Low | `lunfardo314/proxima` | L4 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/73) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/ed1524aa5d081e96e656d490d24c453e96ec20a5) |
| [`BBH-2026-3-000003`](./findings/BBH-2026-3-000003/REPORT.md) | `S3` Low | `lunfardo314/proxima` | L1 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/74) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/ed1524aa5d081e96e656d490d24c453e96ec20a5) |
| [`BBH-2026-3-000004`](./findings/BBH-2026-3-000004/REPORT.md) | `S3` Low | `lunfardo314/proxima` | L1, L4 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/75) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/8feb84f6c9a22f3b66bed13823a8e7ba0c77e1cd) |
| [`BBH-2026-3-000005`](./findings/BBH-2026-3-000005/REPORT.md) | `S3` Low | `lunfardo314/proxima` | L4 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/76) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/ed1524aa5d081e96e656d490d24c453e96ec20a5) |
| [`BBH-2026-3-000028`](./findings/BBH-2026-3-000028/REPORT.md) | `S3` Low | `Neptune-Crypto/neptune-core` | L4 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1008) |
| [`BBH-2026-3-000029`](./findings/BBH-2026-3-000029/REPORT.md) | `S3` Low | `Neptune-Crypto/neptune-core` | L1, L5 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1008) |
| [`BBH-2026-3-000030`](./findings/BBH-2026-3-000030/REPORT.md) | `S3` Low | `Neptune-Crypto/neptune-core` | L4 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1008) |
| [`BBH-2026-3-000031`](./findings/BBH-2026-3-000031/REPORT.md) | `S3` Low | `Neptune-Crypto/neptune-core` | L1, L4 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1008) |
| [`BBH-2026-3-000032`](./findings/BBH-2026-3-000032/REPORT.md) | `S3` Low | `Neptune-Crypto/neptune-core` | L1, L4 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1008) |
| [`BBH-2026-3-000057`](./findings/BBH-2026-3-000057/REPORT.md) | `S3` Low | `z0-Network/z0` | L2 | No | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-3-000058`](./findings/BBH-2026-3-000058/REPORT.md) | `S3` Low | `z0-Network/z0` | L2 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-3-000059`](./findings/BBH-2026-3-000059/REPORT.md) | `S3` Low | `z0-Network/z0` | L4 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-3-000060`](./findings/BBH-2026-3-000060/REPORT.md) | `S3` Low | `z0-Network/z0` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-3-000061`](./findings/BBH-2026-3-000061/REPORT.md) | `S3` Low | `z0-Network/z0` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-3-000062`](./findings/BBH-2026-3-000062/REPORT.md) | `S3` Low | `z0-Network/z0` | L1, L3, L5 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-3-000082`](./findings/BBH-2026-3-000082/REPORT.md) | `S3` Low | `ignotusnemo/parano1d` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-3-000083`](./findings/BBH-2026-3-000083/REPORT.md) | `S3` Low | `ignotusnemo/parano1d` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-3-000084`](./findings/BBH-2026-3-000084/REPORT.md) | `S3` Low | `ignotusnemo/parano1d` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-3-000085`](./findings/BBH-2026-3-000085/REPORT.md) | `S3` Low | `ignotusnemo/parano1d` | L2 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-3-000086`](./findings/BBH-2026-3-000086/REPORT.md) | `S3` Low | `ignotusnemo/parano1d` | L2 | No | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-3-000087`](./findings/BBH-2026-3-000087/REPORT.md) | `S3` Low | `ignotusnemo/parano1d` | L6, L7 | No | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-3-000088`](./findings/BBH-2026-3-000088/REPORT.md) | `S3` Low | `ignotusnemo/parano1d` | L7 | No | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-3-000089`](./findings/BBH-2026-3-000089/REPORT.md) | `S3` Low | `ignotusnemo/parano1d` | L3 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-3-000090`](./findings/BBH-2026-3-000090/REPORT.md) | `S3` Low | `ignotusnemo/parano1d` | L4, L9 | Yes | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-3-000105`](./findings/BBH-2026-3-000105/REPORT.md) | `S3` Low | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-3-000106`](./findings/BBH-2026-3-000106/REPORT.md) | `S3` Low | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-3-000107`](./findings/BBH-2026-3-000107/REPORT.md) | `S3` Low | `soqucoin/soqucoin` | — | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-3-000130`](./findings/BBH-2026-3-000130/REPORT.md) | `S3` Low | `xelis-project/xelis-blockchain` | L1, L6 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/157) |
| [`BBH-2026-3-000131`](./findings/BBH-2026-3-000131/REPORT.md) | `S3` Low | `xelis-project/xelis-blockchain` | L6 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/157) |
| [`BBH-2026-3-000132`](./findings/BBH-2026-3-000132/REPORT.md) | `S3` Low | `xelis-project/xelis-blockchain` | L3, L6 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/157) |
| [`BBH-2026-3-000133`](./findings/BBH-2026-3-000133/REPORT.md) | `S3` Low | `xelis-project/xelis-blockchain` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/157) |
| [`BBH-2026-3-000134`](./findings/BBH-2026-3-000134/REPORT.md) | `S3` Low | `xelis-project/xelis-blockchain` | L8 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/157) |
| [`BBH-2026-3-000135`](./findings/BBH-2026-3-000135/REPORT.md) | `S3` Low | `xelis-project/xelis-blockchain` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/xelis-project/xelis-blockchain/issues/157) |
| [`BBH-2026-3-000147`](./findings/BBH-2026-3-000147/REPORT.md) | `S3` Low | `lataris-network/lataris` | L1, L3, L7 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/19) |
| [`BBH-2026-3-000148`](./findings/BBH-2026-3-000148/REPORT.md) | `S3` Low | `lataris-network/lataris` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/19) |
| [`BBH-2026-3-000149`](./findings/BBH-2026-3-000149/REPORT.md) | `S3` Low | `lataris-network/lataris` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/19) |
| [`BBH-2026-3-000150`](./findings/BBH-2026-3-000150/REPORT.md) | `S3` Low | `lataris-network/lataris` | L9 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/19) |
| [`BBH-2026-3-000151`](./findings/BBH-2026-3-000151/REPORT.md) | `S3` Low | `lataris-network/lataris` | L8 | Yes | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/19) |
| [`BBH-2026-3-000175`](./findings/BBH-2026-3-000175/REPORT.md) | `S3` Low | `warthog-network/core` | L2, L3 | Yes | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/80) |
| [`BBH-2026-3-000176`](./findings/BBH-2026-3-000176/REPORT.md) | `S3` Low | `warthog-network/core` | L1, L2, L9 | Yes | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/80) |
| [`BBH-2026-3-000177`](./findings/BBH-2026-3-000177/REPORT.md) | `S3` Low | `warthog-network/core` | L4 | No | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/80) |
| [`BBH-2026-3-000184`](./findings/BBH-2026-3-000184/REPORT.md) | `S3` Low | `scruple-money/scruple` | L9, L10 | Yes | Public | `disclosed` | [Link](https://github.com/scruple-money/scruple/issues/58) |
| [`BBH-2026-3-000185`](./findings/BBH-2026-3-000185/REPORT.md) | `S3` Low | `scruple-money/scruple` | L10 | Yes | Public | `disclosed` | [Link](https://github.com/scruple-money/scruple/issues/58) |
| [`BBH-2026-3-000219`](./findings/BBH-2026-3-000219/REPORT.md) | `S3` Low | `iriumlabs/irium` | L2, L10 | No | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/91) |
| [`BBH-2026-3-000287`](./findings/BBH-2026-3-000287/REPORT.md) | `S3` Low | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-3-000288`](./findings/BBH-2026-3-000288/REPORT.md) | `S3` Low | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-3-000289`](./findings/BBH-2026-3-000289/REPORT.md) | `S3` Low | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-3-000290`](./findings/BBH-2026-3-000290/REPORT.md) | `S3` Low | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-3-000291`](./findings/BBH-2026-3-000291/REPORT.md) | `S3` Low | `theQRL/go-qrl` | — | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported_private` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-3-000300`](./findings/BBH-2026-3-000300/REPORT.md) | `S3` Low | `pearl-research-labs/pearl` | — | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-3-000301`](./findings/BBH-2026-3-000301/REPORT.md) | `S3` Low | `pearl-research-labs/pearl` | — | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-3-000313`](./findings/BBH-2026-3-000313/REPORT.md) | `S3` Low | `Tenrai-Technologies-Official/tenrai` | L6, L10 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-3-000314`](./findings/BBH-2026-3-000314/REPORT.md) | `S3` Low | `Tenrai-Technologies-Official/tenrai` | L6, L10 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-3-000344`](./findings/BBH-2026-3-000344/REPORT.md) | `S3` Low | `ergoplatform/ergo` | L8 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3033) |
| [`BBH-2026-3-000345`](./findings/BBH-2026-3-000345/REPORT.md) | `S3` Low | `ergoplatform/ergo` | L4, L6 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3033) |
| [`BBH-2026-3-000346`](./findings/BBH-2026-3-000346/REPORT.md) | `S3` Low | `ergoplatform/ergo` | L8, L10 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3033) |
| [`BBH-2026-3-000378`](./findings/BBH-2026-3-000378/REPORT.md) | `S3` Low | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000379`](./findings/BBH-2026-3-000379/REPORT.md) | `S3` Low | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000380`](./findings/BBH-2026-3-000380/REPORT.md) | `S3` Low | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000381`](./findings/BBH-2026-3-000381/REPORT.md) | `S3` Low | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000382`](./findings/BBH-2026-3-000382/REPORT.md) | `S3` Low | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000383`](./findings/BBH-2026-3-000383/REPORT.md) | `S3` Low | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000384`](./findings/BBH-2026-3-000384/REPORT.md) | `S3` Low | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000404`](./findings/BBH-2026-3-000404/REPORT.md) | `S3` Low | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000405`](./findings/BBH-2026-3-000405/REPORT.md) | `S3` Low | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000406`](./findings/BBH-2026-3-000406/REPORT.md) | `S3` Low | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000407`](./findings/BBH-2026-3-000407/REPORT.md) | `S3` Low | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000408`](./findings/BBH-2026-3-000408/REPORT.md) | `S3` Low | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000409`](./findings/BBH-2026-3-000409/REPORT.md) | `S3` Low | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000410`](./findings/BBH-2026-3-000410/REPORT.md) | `S3` Low | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000411`](./findings/BBH-2026-3-000411/REPORT.md) | `S3` Low | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000437`](./findings/BBH-2026-3-000437/REPORT.md) | `S3` Low | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000438`](./findings/BBH-2026-3-000438/REPORT.md) | `S3` Low | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000439`](./findings/BBH-2026-3-000439/REPORT.md) | `S3` Low | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000440`](./findings/BBH-2026-3-000440/REPORT.md) | `S3` Low | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000441`](./findings/BBH-2026-3-000441/REPORT.md) | `S3` Low | `nockchain/nockchain` | — | Yes | Encrypted (`NOCK-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000472`](./findings/BBH-2026-3-000472/REPORT.md) | `S3` Low | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000473`](./findings/BBH-2026-3-000473/REPORT.md) | `S3` Low | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000474`](./findings/BBH-2026-3-000474/REPORT.md) | `S3` Low | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000475`](./findings/BBH-2026-3-000475/REPORT.md) | `S3` Low | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000476`](./findings/BBH-2026-3-000476/REPORT.md) | `S3` Low | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000477`](./findings/BBH-2026-3-000477/REPORT.md) | `S3` Low | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000478`](./findings/BBH-2026-3-000478/REPORT.md) | `S3` Low | `Conflux-Chain/conflux-rust` | — | Yes | Encrypted (`CFX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000498`](./findings/BBH-2026-3-000498/REPORT.md) | `S3` Low | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-3-000499`](./findings/BBH-2026-3-000499/REPORT.md) | `S3` Low | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-3-000500`](./findings/BBH-2026-3-000500/REPORT.md) | `S3` Low | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-3-000501`](./findings/BBH-2026-3-000501/REPORT.md) | `S3` Low | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-3-000502`](./findings/BBH-2026-3-000502/REPORT.md) | `S3` Low | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-3-000503`](./findings/BBH-2026-3-000503/REPORT.md) | `S3` Low | `kaspanet/rusty-kaspa` | — | Yes | Encrypted (`KASPA-2026` · 2027-06-23) | `reported_private` | [Link](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9) |
| [`BBH-2026-3-000520`](./findings/BBH-2026-3-000520/REPORT.md) | `S3` Low | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000521`](./findings/BBH-2026-3-000521/REPORT.md) | `S3` Low | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000522`](./findings/BBH-2026-3-000522/REPORT.md) | `S3` Low | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000523`](./findings/BBH-2026-3-000523/REPORT.md) | `S3` Low | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000524`](./findings/BBH-2026-3-000524/REPORT.md) | `S3` Low | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000525`](./findings/BBH-2026-3-000525/REPORT.md) | `S3` Low | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000526`](./findings/BBH-2026-3-000526/REPORT.md) | `S3` Low | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000541`](./findings/BBH-2026-3-000541/REPORT.md) | `S3` Low | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000542`](./findings/BBH-2026-3-000542/REPORT.md) | `S3` Low | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000552`](./findings/BBH-2026-3-000552/REPORT.md) | `S3` Low | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000553`](./findings/BBH-2026-3-000553/REPORT.md) | `S3` Low | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000554`](./findings/BBH-2026-3-000554/REPORT.md) | `S3` Low | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000555`](./findings/BBH-2026-3-000555/REPORT.md) | `S3` Low | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000556`](./findings/BBH-2026-3-000556/REPORT.md) | `S3` Low | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000557`](./findings/BBH-2026-3-000557/REPORT.md) | `S3` Low | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000558`](./findings/BBH-2026-3-000558/REPORT.md) | `S3` Low | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000572`](./findings/BBH-2026-3-000572/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000573`](./findings/BBH-2026-3-000573/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000574`](./findings/BBH-2026-3-000574/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000575`](./findings/BBH-2026-3-000575/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000576`](./findings/BBH-2026-3-000576/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000577`](./findings/BBH-2026-3-000577/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000578`](./findings/BBH-2026-3-000578/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000579`](./findings/BBH-2026-3-000579/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000580`](./findings/BBH-2026-3-000580/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000581`](./findings/BBH-2026-3-000581/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000582`](./findings/BBH-2026-3-000582/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000583`](./findings/BBH-2026-3-000583/REPORT.md) | `S3` Low | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000599`](./findings/BBH-2026-3-000599/REPORT.md) | `S3` Low | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000600`](./findings/BBH-2026-3-000600/REPORT.md) | `S3` Low | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000601`](./findings/BBH-2026-3-000601/REPORT.md) | `S3` Low | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000602`](./findings/BBH-2026-3-000602/REPORT.md) | `S3` Low | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000603`](./findings/BBH-2026-3-000603/REPORT.md) | `S3` Low | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000604`](./findings/BBH-2026-3-000604/REPORT.md) | `S3` Low | `sei-protocol/sei-chain` | — | Yes | Encrypted (`SEI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000618`](./findings/BBH-2026-3-000618/REPORT.md) | `S3` Low | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000619`](./findings/BBH-2026-3-000619/REPORT.md) | `S3` Low | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000620`](./findings/BBH-2026-3-000620/REPORT.md) | `S3` Low | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000621`](./findings/BBH-2026-3-000621/REPORT.md) | `S3` Low | `tari-project/tari` | — | Yes | Encrypted (`TARI-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000630`](./findings/BBH-2026-3-000630/REPORT.md) | `S3` Low | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000631`](./findings/BBH-2026-3-000631/REPORT.md) | `S3` Low | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000632`](./findings/BBH-2026-3-000632/REPORT.md) | `S3` Low | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000633`](./findings/BBH-2026-3-000633/REPORT.md) | `S3` Low | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000634`](./findings/BBH-2026-3-000634/REPORT.md) | `S3` Low | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000635`](./findings/BBH-2026-3-000635/REPORT.md) | `S3` Low | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000636`](./findings/BBH-2026-3-000636/REPORT.md) | `S3` Low | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000637`](./findings/BBH-2026-3-000637/REPORT.md) | `S3` Low | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000642`](./findings/BBH-2026-3-000642/REPORT.md) | `S3` Low | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000643`](./findings/BBH-2026-3-000643/REPORT.md) | `S3` Low | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000644`](./findings/BBH-2026-3-000644/REPORT.md) | `S3` Low | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000645`](./findings/BBH-2026-3-000645/REPORT.md) | `S3` Low | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000646`](./findings/BBH-2026-3-000646/REPORT.md) | `S3` Low | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000647`](./findings/BBH-2026-3-000647/REPORT.md) | `S3` Low | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000648`](./findings/BBH-2026-3-000648/REPORT.md) | `S3` Low | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000662`](./findings/BBH-2026-3-000662/REPORT.md) | `S3` Low | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000663`](./findings/BBH-2026-3-000663/REPORT.md) | `S3` Low | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000664`](./findings/BBH-2026-3-000664/REPORT.md) | `S3` Low | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000665`](./findings/BBH-2026-3-000665/REPORT.md) | `S3` Low | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000666`](./findings/BBH-2026-3-000666/REPORT.md) | `S3` Low | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000667`](./findings/BBH-2026-3-000667/REPORT.md) | `S3` Low | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000668`](./findings/BBH-2026-3-000668/REPORT.md) | `S3` Low | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000669`](./findings/BBH-2026-3-000669/REPORT.md) | `S3` Low | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000696`](./findings/BBH-2026-3-000696/REPORT.md) | `S3` Low | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000697`](./findings/BBH-2026-3-000697/REPORT.md) | `S3` Low | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000698`](./findings/BBH-2026-3-000698/REPORT.md) | `S3` Low | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000699`](./findings/BBH-2026-3-000699/REPORT.md) | `S3` Low | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000700`](./findings/BBH-2026-3-000700/REPORT.md) | `S3` Low | `aleo-labs-protocol/snarkOS` | — | Yes | Encrypted (`ALEO-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000717`](./findings/BBH-2026-3-000717/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000718`](./findings/BBH-2026-3-000718/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000719`](./findings/BBH-2026-3-000719/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000720`](./findings/BBH-2026-3-000720/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000721`](./findings/BBH-2026-3-000721/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000722`](./findings/BBH-2026-3-000722/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000723`](./findings/BBH-2026-3-000723/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000724`](./findings/BBH-2026-3-000724/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000725`](./findings/BBH-2026-3-000725/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000726`](./findings/BBH-2026-3-000726/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-3-000727`](./findings/BBH-2026-3-000727/REPORT.md) | `S3` Low | `Quantova/Quantova-Chain` | — | Yes | Encrypted (`QTV-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000033`](./findings/BBH-2026-4-000033/REPORT.md) | `S4` Info | `Neptune-Crypto/neptune-core` | L4, L9 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1009) |
| [`BBH-2026-4-000063`](./findings/BBH-2026-4-000063/REPORT.md) | `S4` Info | `z0-Network/z0` | L7 | No | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-4-000091`](./findings/BBH-2026-4-000091/REPORT.md) | `S4` Info | `ignotusnemo/parano1d` | L10, L7 | No | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-4-000108`](./findings/BBH-2026-4-000108/REPORT.md) | `S4` Info | `soqucoin/soqucoin` | — | No | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-4-000152`](./findings/BBH-2026-4-000152/REPORT.md) | `S4` Info | `lataris-network/lataris` | L1 | No | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/20) |
| [`BBH-2026-4-000178`](./findings/BBH-2026-4-000178/REPORT.md) | `S4` Info | `warthog-network/core` | L1, L4 | No | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/81) |
| [`BBH-2026-4-000186`](./findings/BBH-2026-4-000186/REPORT.md) | `S4` Info | `scruple-money/scruple` | L1, L5 | No | Public | `disclosed` | [Link](https://github.com/scruple-money/scruple/issues/59) |
| [`BBH-2026-4-000302`](./findings/BBH-2026-4-000302/REPORT.md) | `S4` Info | `pearl-research-labs/pearl` | — | No | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-4-000347`](./findings/BBH-2026-4-000347/REPORT.md) | `S4` Info | `ergoplatform/ergo` | L5 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3033) |
| [`BBH-2026-4-000385`](./findings/BBH-2026-4-000385/REPORT.md) | `S4` Info | `alephium/alephium` | — | Yes | Encrypted (`ALPH-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000412`](./findings/BBH-2026-4-000412/REPORT.md) | `S4` Info | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000413`](./findings/BBH-2026-4-000413/REPORT.md) | `S4` Info | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000414`](./findings/BBH-2026-4-000414/REPORT.md) | `S4` Info | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000415`](./findings/BBH-2026-4-000415/REPORT.md) | `S4` Info | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000416`](./findings/BBH-2026-4-000416/REPORT.md) | `S4` Info | `nervosnetwork/ckb` | — | Yes | Encrypted (`CKB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000527`](./findings/BBH-2026-4-000527/REPORT.md) | `S4` Info | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000528`](./findings/BBH-2026-4-000528/REPORT.md) | `S4` Info | `stacks-network/stacks-core` | — | Yes | Encrypted (`STX-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000543`](./findings/BBH-2026-4-000543/REPORT.md) | `S4` Info | `availproject/avail` | — | Yes | Encrypted (`AVL-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000559`](./findings/BBH-2026-4-000559/REPORT.md) | `S4` Info | `babylonlabs-io/babylon` | — | Yes | Encrypted (`BAB-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000584`](./findings/BBH-2026-4-000584/REPORT.md) | `S4` Info | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000585`](./findings/BBH-2026-4-000585/REPORT.md) | `S4` Info | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000586`](./findings/BBH-2026-4-000586/REPORT.md) | `S4` Info | `category-labs/monad-bft` | — | Yes | Encrypted (`MON-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000638`](./findings/BBH-2026-4-000638/REPORT.md) | `S4` Info | `chainwayxyz/citrea` | — | Yes | Encrypted (`CIT-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000649`](./findings/BBH-2026-4-000649/REPORT.md) | `S4` Info | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000650`](./findings/BBH-2026-4-000650/REPORT.md) | `S4` Info | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000651`](./findings/BBH-2026-4-000651/REPORT.md) | `S4` Info | `piplabs/story` | — | Yes | Encrypted (`STR-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000670`](./findings/BBH-2026-4-000670/REPORT.md) | `S4` Info | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000671`](./findings/BBH-2026-4-000671/REPORT.md) | `S4` Info | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |
| [`BBH-2026-4-000672`](./findings/BBH-2026-4-000672/REPORT.md) | `S4` Info | `berachain/beacon-kit` | — | Yes | Encrypted (`BERA-2026` · 2027-06-23) | `embargoed` | Pending |

<!-- END_AUTO_DASHBOARD -->

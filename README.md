# Blockchain-Bug-Hunter

> Independent, purely defensive **8-Layer Mathematical Soundness & Consensus Security Research** for open-source blockchain protocols.

[![Live Observatory](https://img.shields.io/badge/Live_Dashboard-GitHub_Pages-0ea5e9?style=for-the-badge)](https://whitechainhunter.github.io/Blockchain-Bug-Hunter/)
[![Disclosure Policy](https://img.shields.io/badge/Policy-Responsible_Disclosure-10b981?style=for-the-badge)](./DISCLOSURE_POLICY.md)
[![License](https://img.shields.io/badge/License-MIT-6366f1?style=for-the-badge)](./LICENSE)

## Mission & Defensive Boundary

- **Strictly Defensive**: Purely defensive white-box soundness audits (`L1`–`L8`) against pinned commits; zero exploit scripts, arbitrage bots, or weaponized payloads.
- **Public Information Only**: Every committed file contains strictly public technical data—no credentials, personal contact details, or unpatched mainnet 0-day details.
- **Offline Verification Gate**: Formal `BBH-YYYY-S-NNNNNN` IDs (e.g., `BBH-2026-0-000001`, `0` = Critical → `4` = Info) are minted only after first-hand source verification and offline unit-test reproduction or formal mathematical proof.

## 8-Layer Audit Scope

Our **8-Layer (`L1`–`L8`)** audit covers ledger state transitions and value conservation, cryptographic commitments and canonical encoding, DAA difficulty drift, timestamp and fork-choice security, formal Lean 4 PoW work-to-hash soundness, node runtime resilience (storage/reorg, P2P, mempool, mining, and RPC), full-pipeline computation precision and entropy, post-quantum cryptography (PQC) soundness, and ZK/STARK proof systems.

## Severity & Disclosure Policy

| Code | Label | Risk Profile | Mainnet Disclosure Route |
| :---: | :--- | :--- | :--- |
| **`S0`** | **Critical** | Coin inflation / infinite mint, direct coin theft, PoW hashrate amplification, low-cost double-spend or fork dominance, full-network halt | **Private Disclosure + AES-256-GCM Sealed Advisory** (**15-day default**, extended case-by-case) |
| **`S1`** | **High** | Hashrate/lottery arbitrage, conditional double-spend, snapshot hijack, high-impact consensus anomaly | **Private Disclosure + AES-256-GCM Sealed Advisory** (**15-day default**, extended case-by-case) |
| **`S2`** | **Medium** | Thresholded DoS, state-machine boundary defects, non-mainnet / kill-chain components | **Public Report + Upstream Issue** *(sealed if bundled in a private disclosure)* |
| **`S3`** | **Low** | Minor resource exhaustion, encoding edge cases, minor engineering weaknesses | **Public Report + Upstream Issue** |
| **`S4`** | **Info** | Defense-in-depth hardening and architectural observations | **Public Report** |

- **Default 15-Day Sealed Window (`S0` / `S1`)**: Live mainnet `S0` / `S1` findings (and bundled private reports) are submitted privately via GitHub PVR / `SECURITY.md` and committed here as authenticated **AES-256-GCM** ciphertexts (`REPORT.enc.json` + SHA-256 plaintext commitment) with a **15-day default disclosure window**.
- **Discretionary Extension**: For specific projects—such as teams actively coordinating fixes, complex consensus upgrades, or high-impact protocols—the sealed window is **extended at our discretion on a case-by-case basis**. Full rules: [DISCLOSURE_POLICY.md](./DISCLOSURE_POLICY.md).

## Repository Layout

- `docs/` — Interactive [GitHub Pages Observatory](https://whitechainhunter.github.io/Blockchain-Bug-Hunter/) (full search, severity/status filters, fix commits)
- `audits/` — Per-protocol 8-layer audit reports (`<org>__<repo>/<date>_<sha>/AUDIT_REPORT.md`)
- `findings/` — Individual verified finding dossiers (`BBH-YYYY-S-NNNNNN/REPORT.md` + `meta.json` / `REPORT.enc.json`)
- `registry/` — Machine-readable single source of truth (`projects.json`, `findings.json`, `counter.json`)
- `tools/` & `templates/` — ID allocation, `AES-256-GCM` sealing/unlocking, hygiene validation, and site rendering

<!-- BEGIN_AUTO_DASHBOARD -->
## Live Audit Summary

| Projects | Findings | `S0` Critical | `S1` High | `S2` Medium | `S3` Low | `S4` Info | Fixed | Acknowledged | Sealed |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **64** | **1138** | **149** | **332** | **381** | **236** | **40** | **102** | **118** | **942** |

> Browse, search, and filter all **1138 findings** (including per-commit fix links · **15** upstream-disputed · **1** false positive) on the **[Live Observatory](https://whitechainhunter.github.io/Blockchain-Bug-Hunter/)** or in [`registry/findings.json`](./registry/findings.json).

### Audited Protocols

| Protocol | Commit | Findings | Status / Disclosure | Report & Fix |
| :--- | :---: | :---: | :--- | :--- |
| [lunfardo314/proxima](https://github.com/lunfardo314/proxima) | `a5ef8c4b` | **15** (`S0:3 S1:6`) | **14 Fixed** · 1 Intended | [Report](./audits/lunfardo314__proxima/2026-12-21_a5ef8c4b/AUDIT_REPORT.md) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/releases/tag/v1.9.7) |
| [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) | `ebfeacf3` | **11** (`S0:2 S1:3`) | 5 Sealed (`2026-12-29`) | [Report](./audits/Neptune-Crypto__neptune-core/2026-12-22_ebfeacf3/AUDIT_REPORT.md) |
| [z0-Network/z0](https://github.com/z0-Network/z0) | `d3c5f231` | **30** (`S0:5 S1:10`) | Public | [Report](./audits/z0-Network__z0/2026-12-22_d3c5f231/AUDIT_REPORT.md) |
| [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) | `6a483f5d` | **28** (`S0:2 S1:10`) | 2 Sealed (`2026-12-29`) | [Report](./audits/ignotusnemo__parano1d/2026-12-22_6a483f5d/AUDIT_REPORT.md) |
| [soqucoin/soqucoin](https://github.com/soqucoin/soqucoin) | `e7328e85` | **17** (`S0:2 S1:5`) | **1 Fixed** · 16 Ack · Sealed (`2027-01-15`) | [Report](./audits/soqucoin__soqucoin/2026-12-22_e7328e85/AUDIT_REPORT.md) |
| [xelis-project/xelis-blockchain](https://github.com/xelis-project/xelis-blockchain) | `db59b5c2` | **27** (`S0:5 S1:9`) | 14 Sealed (`2026-12-29`) | [Report](./audits/xelis-project__xelis-blockchain/2026-12-22_db59b5c2/AUDIT_REPORT.md) |
| [lataris-network/lataris](https://github.com/lataris-network/lataris) | `30b7fd23` | **17** (`S0:1 S1:4`) | **17 Fixed** · 5 Sealed (`2026-12-29`) | [Report](./audits/lataris-network__lataris/2026-12-22_30b7fd23/AUDIT_REPORT.md) · [Fix `v0.1.1 (patch 6 + 9)`](https://github.com/lataris-network/lataris/releases/tag/v0.1.1) |
| [warthog-network/core](https://github.com/warthog-network/core) | `96faef49` | **26** (`S0:9 S1:7`) | 16 Ack · 16 Sealed (`2026-12-29`) | [Report](./audits/warthog-network__core/2026-12-22_96faef49/AUDIT_REPORT.md) |
| [scruple-money/scruple](https://github.com/scruple-money/scruple) | `10c44fbd` | **8** (`S1:3`) | **8 Fixed** | [Report](./audits/scruple-money__scruple/2026-12-22_10c44fbd/AUDIT_REPORT.md) · [Fix `v0.1.1`](https://github.com/scruple-money/scruple/releases/tag/v0.1.1) |
| [iriumlabs/irium](https://github.com/iriumlabs/irium) | `f125a779` | **33** (`S0:8 S1:12`) | Public | [Report](./audits/iriumlabs__irium/2026-12-22_f125a779/AUDIT_REPORT.md) |
| [initia-labs/initia](https://github.com/initia-labs/initia) | `4fbd602e` | **2** (`S0:2`) | Sealed (`2026-12-29`) | [Report](./audits/initia-labs__initia/2026-12-22_4fbd602e/AUDIT_REPORT.md) |
| [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) | `18ef9a0f` | **11** (`S1:3`) | 6 Ack · 5 Intended · Sealed (`2027-01-15`) | [Report](./audits/pearl-research-labs__pearl/2026-12-22_18ef9a0f/AUDIT_REPORT.md) |
| [Tenrai-Technologies-Official/tenrai](https://github.com/Tenrai-Technologies-Official/tenrai) | `0c01efbb` | **12** (`S0:3 S1:3`) | **11 Fixed** · 1 FP | [Report](./audits/Tenrai-Technologies-Official__tenrai/2026-12-23_0c01efbb/AUDIT_REPORT.md) · [Fix `v0.1.1`](https://github.com/Tenrai-Technologies-Official/tenrai/releases/tag/v0.1.1) |
| [theQRL/go-qrl](https://github.com/theQRL/go-qrl) | `7fc53750` | **14** (`S1:5`) | Sealed (`2027-01-10`) | [Report](./audits/theQRL__go-qrl/2026-12-22_7fc53750/AUDIT_REPORT.md) |
| [ergoplatform/ergo](https://github.com/ergoplatform/ergo) | `c1a69f65` | **33** (`S0:7 S1:10`) | 17 Sealed (`2027-01-23`) | [Report](./audits/ergoplatform__ergo/2026-12-22_c1a69f65/AUDIT_REPORT.md) |
| [alephium/alephium](https://github.com/alephium/alephium) | `29da7fe2` | **38** (`S0:6 S1:12`) | Sealed (`2027-06-23`) | [Report](./audits/alephium__alephium/2026-12-22_29da7fe2/AUDIT_REPORT.md) |
| [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) | `81a97850` | **31** (`S0:4 S1:5`) | **11 Fixed** · Sealed (`2027-01-07`) | [Report](./audits/nervosnetwork__ckb/2026-12-22_81a97850/AUDIT_REPORT.md) · [Fix `v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) |
| [nockchain/nockchain](https://github.com/nockchain/nockchain) | `9caa041c` | **25** (`S0:3 S1:7`) | **8 Fixed** · Sealed (`2027-06-23`) | [Report](./audits/nockchain__nockchain/2026-12-22_9caa041c/AUDIT_REPORT.md) · [Fix `PR #247`](https://github.com/nockchain/nockchain/pull/247) |
| [Conflux-Chain/conflux-rust](https://github.com/Conflux-Chain/conflux-rust) | `642b974a` | **37** (`S0:3 S1:8`) | Sealed (`2027-06-23`) | [Report](./audits/Conflux-Chain__conflux-rust/2026-12-22_642b974a/AUDIT_REPORT.md) |
| [kaspanet/rusty-kaspa](https://github.com/kaspanet/rusty-kaspa) | `2607c462` | **25** (`S0:1 S1:8`) | Sealed (`2027-06-23`) | [Report](./audits/kaspanet__rusty-kaspa/2026-12-22_2607c462/AUDIT_REPORT.md) |
| [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) | `6f78a618` | **25** (`S0:1 S1:6`) | Sealed (`2027-06-23`) | [Report](./audits/stacks-network__stacks-core/2026-12-22_6f78a618/AUDIT_REPORT.md) |
| [availproject/avail](https://github.com/availproject/avail) | `c2501a13` | **15** (`S0:2 S1:3`) | 15 Ack · Disputed · Public | [Report](./audits/availproject__avail/2026-12-22_c2501a13/AUDIT_REPORT.md) |
| [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) | `174ea32c` | **16** (`S0:1 S1:2`) | Sealed (`2027-06-23`) | [Report](./audits/babylonlabs-io__babylon/2026-12-22_174ea32c/AUDIT_REPORT.md) |
| [category-labs/monad-bft](https://github.com/category-labs/monad-bft) | `50fa9b49` | **27** (`S1:4`) | Sealed (`2027-06-23`) | [Report](./audits/category-labs__monad-bft/2026-12-22_50fa9b49/AUDIT_REPORT.md) |
| [sei-protocol/sei-chain](https://github.com/sei-protocol/sei-chain) | `ffdd5766` | **18** (`S1:4`) | Sealed (`2027-06-23`) | [Report](./audits/sei-protocol__sei-chain/2026-12-22_ffdd5766/AUDIT_REPORT.md) |
| [tari-project/tari](https://github.com/tari-project/tari) | `170ffc80` | **17** (`S1:5`) | Sealed (`2027-06-23`) | [Report](./audits/tari-project__tari/2026-12-22_170ffc80/AUDIT_REPORT.md) |
| [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) | `03d739f3` | **17** (`S1:1`) | Sealed (`2027-06-23`) | [Report](./audits/chainwayxyz__citrea/2026-12-22_03d739f3/AUDIT_REPORT.md) |
| [piplabs/story](https://github.com/piplabs/story) | `6629ed11` | **13** (`S1:1`) | Sealed (`2027-06-23`) | [Report](./audits/piplabs__story/2026-12-22_6629ed11/AUDIT_REPORT.md) |
| [berachain/beacon-kit](https://github.com/berachain/beacon-kit) | `bde089a0` | **21** | Sealed (`2027-06-23`) | [Report](./audits/berachain__beacon-kit/2026-12-22_bde089a0/AUDIT_REPORT.md) |
| [aleo-labs-protocol/snarkOS](https://github.com/aleo-labs-protocol/snarkOS) | `6333e041` | **28** (`S1:10`) | Sealed (`2027-06-23`) | [Report](./audits/aleo-labs-protocol__snarkOS/2026-12-22_6333e041/AUDIT_REPORT.md) |
| [Quantova/Quantova-Chain](https://github.com/Quantova/Quantova-Chain) | `8e5c2289` | **27** (`S1:6`) | Sealed (`2027-06-23`) | [Report](./audits/Quantova__Quantova-Chain/2026-12-22_8e5c2289/AUDIT_REPORT.md) |
| [SilasEigen/neb](https://github.com/SilasEigen/neb) | `3950ddad` | **26** (`S0:2 S1:6`) | Sealed (`2027-01-07`) | [Report](./audits/SilasEigen__neb/2026-12-23_3950ddad/AUDIT_REPORT.md) |
| [blocknetprivacy/core](https://github.com/blocknetprivacy/core) | `79b763a5` | **29** (`S0:4 S1:8`) | Sealed (`2027-01-07`) | [Report](./audits/blocknetprivacy__core/2026-12-23_79b763a5/AUDIT_REPORT.md) |
| [btcqproof/bitcoin](https://github.com/btcqproof/bitcoin) | `2ae9b37c` | **15** (`S1:3`) | **4 Fixed** · 2 Ack · Sealed (`2027-01-07`) | [Report](./audits/btcqproof__bitcoin/2026-12-23_2ae9b37c/AUDIT_REPORT.md) · [Fix `562ed653 (partial)`](https://github.com/btcqproof/bitcoin/commit/562ed6539c9ebefd0e8540a00dfb0e3b8de579d1) |
| [rime-network/rime](https://github.com/rime-network/rime) | `2a8a98fe` | **18** (`S1:6`) | Sealed (`2027-01-07`) | [Report](./audits/rime-network__rime/2026-12-23_2a8a98fe/AUDIT_REPORT.md) |
| [bimbochainnetwork-gif/BimboChain-Node-Miner](https://github.com/bimbochainnetwork-gif/BimboChain-Node-Miner) | `58cdf3eb` | **18** (`S0:5 S1:5`) | Sealed (`2027-01-07`) | [Report](./audits/bimbochainnetwork-gif__BimboChain-Node-Miner/2026-12-23_58cdf3eb/AUDIT_REPORT.md) |
| [neuralblockco/neuralblock](https://github.com/neuralblockco/neuralblock) | `c09b93f5` | **25** (`S0:6 S1:5`) | Sealed (`2027-01-07`) | [Report](./audits/neuralblockco__neuralblock/2026-12-23_c09b93f5/AUDIT_REPORT.md) |
| [CrimsonLuckyLabs/Canary-Coin](https://github.com/CrimsonLuckyLabs/Canary-Coin) | `b42f5666` | **18** (`S0:4 S1:5`) | **5 Fixed** · 13 Ack · Sealed (`2027-01-21`) | [Report](./audits/CrimsonLuckyLabs__Canary-Coin/2026-12-23_b42f5666/AUDIT_REPORT.md) · [Fix `PR #31/#42/#44 (partial)`](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/44) |
| [powmachina/powmachina](https://github.com/powmachina/powmachina) | `0e37311c` | **25** (`S0:2 S1:7`) | **15 Fixed** · 2 Ack · Sealed (`2027-02-28`) | [Report](./audits/powmachina__powmachina/2026-12-23_0e37311c/AUDIT_REPORT.md) · [Fix `v1.0.8`](https://github.com/powmachina/powmachina/releases/tag/v1.0.8) |
| [armaxcoincore/armax-coin](https://github.com/armaxcoincore/armax-coin) | `2e2da96a` | **13** (`S0:1 S1:3`) | **8 Fixed** · 4 Ack · 1 Intended · Sealed (`2027-01-31`) | [Report](./audits/armaxcoincore__armax-coin/2026-12-27_2e2da96a/AUDIT_REPORT.md) |
| [Quantus-Network/chain](https://github.com/Quantus-Network/chain) | `2415b81d` | **21** (`S1:6`) | Sealed (`2027-01-24`) | [Report](./audits/Quantus-Network__chain/2026-12-24_2415b81d/AUDIT_REPORT.md) |
| [tensorcash/bcore](https://git.tensorcash.org/tensorcash/bcore) | `089f4030` | **30** (`S0:9 S1:13`) | 30 Ack · Sealed (`2027-01-08`) | [Report](./audits/tensorcash__bcore/2026-12-24_089f4030/AUDIT_REPORT.md) |
| [super-quantum/qubitcoin](https://github.com/super-quantum/qubitcoin) | `6c4f95a4` | **10** (`S0:2 S1:5`) | Sealed (`2027-01-24`) | [Report](./audits/super-quantum__qubitcoin/2026-12-24_6c4f95a4/AUDIT_REPORT.md) |
| [nexa/nexa](https://gitlab.com/nexa/nexa) | `da0262d4` | **28** (`S0:4 S1:8`) | Sealed (`2027-01-24`) | [Report](./audits/nexa__nexa/2026-12-24_da0262d4/AUDIT_REPORT.md) |
| [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) | `5c7db929` | **19** (`S1:9`) | Sealed (`2027-01-24`) | [Report](./audits/VerusCoin__VerusCoin/2026-12-24_5c7db929/AUDIT_REPORT.md) |
| [gonka-ai/gonka](https://github.com/gonka-ai/gonka) | `214728f7` | **24** (`S0:5 S1:7`) | Sealed (`2027-01-24`) | [Report](./audits/gonka-ai__gonka/2026-12-24_214728f7/AUDIT_REPORT.md) |
| [zecnero/zecnerod](https://gitlab.com/zecnero/zecnerod) | `55528353` | **14** (`S0:1 S1:3`) | 14 Ack · Sealed (`2027-01-15`) | [Report](./audits/zecnero__zecnerod/2026-12-25_55528353/AUDIT_REPORT.md) |
| [ZcashFoundation/zebra](https://github.com/ZcashFoundation/zebra) | `42a0218c` | **4** (`S1:2`) | Sealed (`2027-01-25`) | [Report](./audits/ZcashFoundation__zebra/2026-12-25_42a0218c/AUDIT_REPORT.md) |
| [etclabscore/core-geth](https://github.com/etclabscore/core-geth) | `3d6f5039` | **5** (`S1:2`) | Sealed (`2027-01-25`) | [Report](./audits/etclabscore__core-geth/2026-12-25_3d6f5039/AUDIT_REPORT.md) |
| [dashpay/dash](https://github.com/dashpay/dash) | `042fd8e5` | **5** | Sealed (`2027-01-25`) | [Report](./audits/dashpay__dash/2026-12-25_042fd8e5/AUDIT_REPORT.md) |
| [decred/dcrd](https://github.com/decred/dcrd) | `fb1f4b70` | **5** (`S1:3`) | Sealed (`2027-01-25`) | [Report](./audits/decred__dcrd/2026-12-25_fb1f4b70/AUDIT_REPORT.md) |
| [DigiByte-Core/digibyte](https://github.com/DigiByte-Core/digibyte) | `c5449487` | **4** (`S0:1 S1:2`) | Sealed (`2027-01-25`) | [Report](./audits/DigiByte-Core__digibyte/2026-12-25_c5449487/AUDIT_REPORT.md) |
| [qubic/core](https://github.com/qubic/core) | `9078b911` | **10** (`S0:6 S1:4`) | Sealed (`2027-01-25`) | [Report](./audits/qubic__core/2026-12-25_9078b911/AUDIT_REPORT.md) |
| [SiaFoundation/core](https://github.com/SiaFoundation/core) | `c88061c7` | **12** (`S0:2 S1:6`) | Sealed (`2027-01-25`) | [Report](./audits/SiaFoundation__core/2026-12-25_c88061c7/AUDIT_REPORT.md) |
| [firoorg/firo](https://github.com/firoorg/firo) | `001f74e4` | **5** (`S0:3 S1:2`) | Sealed (`2027-01-25`) | [Report](./audits/firoorg__firo/2026-12-25_001f74e4/AUDIT_REPORT.md) |
| [dominant-strategies/go-quai](https://github.com/dominant-strategies/go-quai) | `6561a9f8` | **7** (`S0:1 S1:4`) | Sealed (`2027-01-25`) | [Report](./audits/dominant-strategies__go-quai/2026-12-25_6561a9f8/AUDIT_REPORT.md) |
| [pqabelian/abec](https://github.com/pqabelian/abec) | `35799bed` | **7** (`S1:5`) | Sealed (`2027-01-25`) | [Report](./audits/pqabelian__abec/2026-12-25_35799bed/AUDIT_REPORT.md) |
| [tidecoin/tidecoin](https://github.com/tidecoin/tidecoin) | `e4d42b37` | **7** (`S0:1 S1:1`) | Sealed (`2027-01-25`) | [Report](./audits/tidecoin__tidecoin/2026-12-25_e4d42b37/AUDIT_REPORT.md) |
| [BeamMW/beam](https://github.com/BeamMW/beam) | `86a60bd5` | **6** (`S0:1 S1:4`) | Sealed (`2027-01-25`) | [Report](./audits/BeamMW__beam/2026-12-25_86a60bd5/AUDIT_REPORT.md) |
| [HathorNetwork/hathor-core](https://github.com/HathorNetwork/hathor-core) | `4c66c73c` | **8** (`S0:4 S1:2`) | Sealed (`2027-01-25`) | [Report](./audits/HathorNetwork__hathor-core/2026-12-25_4c66c73c/AUDIT_REPORT.md) |
| [Tarcoin/tarcoin](https://github.com/Tarcoin/tarcoin) | `c37f9eb3` | **14** (`S0:6 S1:5`) | Sealed (`2027-01-07`) | [Report](./audits/Tarcoin__tarcoin/2026-12-31_c37f9eb3/AUDIT_REPORT.md) |
| [XDagger/xdagj](https://github.com/XDagger/xdagj) | `ac2c1457` | **12** (`S0:5 S1:6`) | Sealed (`2027-01-15`) | [Report](./audits/XDagger__xdagj/2026-12-31_ac2c1457/AUDIT_REPORT.md) |
| [btxchain/btx](https://github.com/btxchain/btx) | `e03d4799` | **17** (`S0:2 S1:7`) | Sealed (`2027-01-08`) | [Report](./audits/btxchain__btx/2027-01-01_e03d4799/AUDIT_REPORT.md) |
| [shaicoin/shaicoin](https://github.com/shaicoin/shaicoin) | `08797d2a` | **13** (`S0:2 S1:6`) | Sealed (`2027-01-17`) | [Report](./audits/shaicoin__shaicoin/2027-01-02_08797d2a/AUDIT_REPORT.md) |

### Full Findings Index

To keep this README concise as coverage scales, the full per-finding table is maintained in the **[Interactive Dashboard](https://whitechainhunter.github.io/Blockchain-Bug-Hunter/)**, per-protocol `AUDIT_REPORT.md` files under [`audits/`](./audits/), individual dossiers under [`findings/`](./findings/), and [`registry/findings.json`](./registry/findings.json).

<!-- END_AUTO_DASHBOARD -->

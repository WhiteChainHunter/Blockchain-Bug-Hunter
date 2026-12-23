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
| **15** | **284** | **49** | **90** | **80** | **56** | **9** | **14** | **33** | **158** |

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

### Verified Findings Index

| ID | Severity | Protocol | Layer(s) | Mainnet | Disclosure | Status | Upstream |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| [`BBH-2026-0-000006`](./findings/BBH-2026-0-000006/REPORT.md) | `S0` Critical | `lunfardo314/proxima` | L1 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/219ac81eb8e758a73a49502eb7c5d3c2887be5d5) |
| [`BBH-2026-0-000007`](./findings/BBH-2026-0-000007/REPORT.md) | `S0` Critical | `lunfardo314/proxima` | L1, L4 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/219ac81eb8e758a73a49502eb7c5d3c2887be5d5) |
| [`BBH-2026-0-000008`](./findings/BBH-2026-0-000008/REPORT.md) | `S0` Critical | `lunfardo314/proxima` | L4 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/219ac81eb8e758a73a49502eb7c5d3c2887be5d5) |
| [`BBH-2026-0-000016`](./findings/BBH-2026-0-000016/REPORT.md) | `S0` Critical | `Neptune-Crypto/neptune-core` | L1, L4 | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-5v9g-5w86-mv4h) |
| [`BBH-2026-0-000017`](./findings/BBH-2026-0-000017/REPORT.md) | `S0` Critical | `Neptune-Crypto/neptune-core` | L1, L5 | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-8vgc-xcm3-77pv) |
| [`BBH-2026-0-000034`](./findings/BBH-2026-0-000034/REPORT.md) | `S0` Critical | `z0-Network/z0` | L1, L3 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/5) |
| [`BBH-2026-0-000035`](./findings/BBH-2026-0-000035/REPORT.md) | `S0` Critical | `z0-Network/z0` | L7 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/6) |
| [`BBH-2026-0-000036`](./findings/BBH-2026-0-000036/REPORT.md) | `S0` Critical | `z0-Network/z0` | L5, L7 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/7) |
| [`BBH-2026-0-000037`](./findings/BBH-2026-0-000037/REPORT.md) | `S0` Critical | `z0-Network/z0` | L5 | Yes | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/8) |
| [`BBH-2026-0-000038`](./findings/BBH-2026-0-000038/REPORT.md) | `S0` Critical | `z0-Network/z0` | L2 | No | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/9) |
| [`BBH-2026-0-000064`](./findings/BBH-2026-0-000064/REPORT.md) | `S0` Critical | `ignotusnemo/parano1d` | L1, L3 | Yes | Encrypted (`NOID-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-7gq4-6hwv-2ffv) |
| [`BBH-2026-0-000065`](./findings/BBH-2026-0-000065/REPORT.md) | `S0` Critical | `ignotusnemo/parano1d` | L4 | Yes | Encrypted (`NOID-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-hqgx-6w7m-8r68) |
| [`BBH-2026-0-000092`](./findings/BBH-2026-0-000092/REPORT.md) | `S0` Critical | `soqucoin/soqucoin` | L6, L7 | No | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-hh9f-xmjf-xqp9) |
| [`BBH-2026-0-000093`](./findings/BBH-2026-0-000093/REPORT.md) | `S0` Critical | `soqucoin/soqucoin` | L3, L6, L7 | No | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-4wqw-8xq3-f89x) |
| [`BBH-2026-0-000109`](./findings/BBH-2026-0-000109/REPORT.md) | `S0` Critical | `xelis-project/xelis-blockchain` | L2, L3 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |
| [`BBH-2026-0-000110`](./findings/BBH-2026-0-000110/REPORT.md) | `S0` Critical | `xelis-project/xelis-blockchain` | L2, L3 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |
| [`BBH-2026-0-000111`](./findings/BBH-2026-0-000111/REPORT.md) | `S0` Critical | `xelis-project/xelis-blockchain` | L3 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |
| [`BBH-2026-0-000112`](./findings/BBH-2026-0-000112/REPORT.md) | `S0` Critical | `xelis-project/xelis-blockchain` | L4 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |
| [`BBH-2026-0-000113`](./findings/BBH-2026-0-000113/REPORT.md) | `S0` Critical | `xelis-project/xelis-blockchain` | L4 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-6wwm-369v-cc2r) |
| [`BBH-2026-0-000136`](./findings/BBH-2026-0-000136/REPORT.md) | `S0` Critical | `lataris-network/lataris` | L8 | Yes | Encrypted (`LTR-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/lataris-network/lataris/security/advisories/GHSA-jm6c-6vgj-2ff4) |
| [`BBH-2026-0-000153`](./findings/BBH-2026-0-000153/REPORT.md) | `S0` Critical | `warthog-network/core` | L1, L2, L6 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000154`](./findings/BBH-2026-0-000154/REPORT.md) | `S0` Critical | `warthog-network/core` | L1, L3, L4, L5, L6 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000155`](./findings/BBH-2026-0-000155/REPORT.md) | `S0` Critical | `warthog-network/core` | L4, L5 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000156`](./findings/BBH-2026-0-000156/REPORT.md) | `S0` Critical | `warthog-network/core` | L4, L5 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000157`](./findings/BBH-2026-0-000157/REPORT.md) | `S0` Critical | `warthog-network/core` | L5 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000158`](./findings/BBH-2026-0-000158/REPORT.md) | `S0` Critical | `warthog-network/core` | L4, L5 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000159`](./findings/BBH-2026-0-000159/REPORT.md) | `S0` Critical | `warthog-network/core` | L4, L5 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000160`](./findings/BBH-2026-0-000160/REPORT.md) | `S0` Critical | `warthog-network/core` | L4, L10 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000161`](./findings/BBH-2026-0-000161/REPORT.md) | `S0` Critical | `warthog-network/core` | L4, L10 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |
| [`BBH-2026-0-000187`](./findings/BBH-2026-0-000187/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L2, L4 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000188`](./findings/BBH-2026-0-000188/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L9, L10 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000189`](./findings/BBH-2026-0-000189/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L3, L5 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000190`](./findings/BBH-2026-0-000190/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L2, L3 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000191`](./findings/BBH-2026-0-000191/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L3 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000192`](./findings/BBH-2026-0-000192/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L2, L5 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000193`](./findings/BBH-2026-0-000193/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L2 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000194`](./findings/BBH-2026-0-000194/REPORT.md) | `S0` Critical | `iriumlabs/irium` | L1, L4 | Yes | Public | `disclosed` | [Link](https://github.com/iriumlabs/irium/issues/92) |
| [`BBH-2026-0-000220`](./findings/BBH-2026-0-000220/REPORT.md) | `S0` Critical | `initia-labs/initia` | L1, L7 | Yes | Encrypted (`INIT-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/initia-labs/initia/security/advisories/GHSA-7xhx-94vq-r7ph) |
| [`BBH-2026-0-000221`](./findings/BBH-2026-0-000221/REPORT.md) | `S0` Critical | `initia-labs/initia` | L3, L4 | Yes | Encrypted (`INIT-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/initia-labs/initia/security/advisories/GHSA-48x2-hpjg-jfpr) |
| [`BBH-2026-0-000303`](./findings/BBH-2026-0-000303/REPORT.md) | `S0` Critical | `Tenrai-Technologies-Official/tenrai` | L2, L6, L7 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-0-000304`](./findings/BBH-2026-0-000304/REPORT.md) | `S0` Critical | `Tenrai-Technologies-Official/tenrai` | L1, L4, L5 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-0-000305`](./findings/BBH-2026-0-000305/REPORT.md) | `S0` Critical | `Tenrai-Technologies-Official/tenrai` | L7, L8 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-0-000315`](./findings/BBH-2026-0-000315/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | L1, L3, L4 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000316`](./findings/BBH-2026-0-000316/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | L1, L5, L6 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000317`](./findings/BBH-2026-0-000317/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | L1, L2, L4 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000318`](./findings/BBH-2026-0-000318/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | L1, L5, L6 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000319`](./findings/BBH-2026-0-000319/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | L1, L2, L3, L7 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000320`](./findings/BBH-2026-0-000320/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | L4, L7, L8 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-0-000321`](./findings/BBH-2026-0-000321/REPORT.md) | `S0` Critical | `ergoplatform/ergo` | L4, L7 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000009`](./findings/BBH-2026-1-000009/REPORT.md) | `S1` High | `lunfardo314/proxima` | L3 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/20a6f3a0b5117925641883e3be1ad6d07c19b000) |
| [`BBH-2026-1-000010`](./findings/BBH-2026-1-000010/REPORT.md) | `S1` High | `lunfardo314/proxima` | L3 | Yes | Public | `wontfix` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-1-000011`](./findings/BBH-2026-1-000011/REPORT.md) | `S1` High | `lunfardo314/proxima` | L2 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/8feb84f6c9a22f3b66bed13823a8e7ba0c77e1cd) |
| [`BBH-2026-1-000012`](./findings/BBH-2026-1-000012/REPORT.md) | `S1` High | `lunfardo314/proxima` | L5 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/9e3b72fa3693a87a5b9f15a67feab150cd6d6db6) |
| [`BBH-2026-1-000013`](./findings/BBH-2026-1-000013/REPORT.md) | `S1` High | `lunfardo314/proxima` | L2, L4, L5 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/9e3b72fa3693a87a5b9f15a67feab150cd6d6db6) |
| [`BBH-2026-1-000014`](./findings/BBH-2026-1-000014/REPORT.md) | `S1` High | `lunfardo314/proxima` | L1, L5 | Yes | Public | `fixed` | [Link](https://github.com/lunfardo314/proxima/issues/77) · [Fix `v1.9.7`](https://github.com/lunfardo314/proxima/commit/9e3b72fa3693a87a5b9f15a67feab150cd6d6db6) |
| [`BBH-2026-1-000018`](./findings/BBH-2026-1-000018/REPORT.md) | `S1` High | `Neptune-Crypto/neptune-core` | L5 | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-vhpw-4pc5-m9m9) |
| [`BBH-2026-1-000019`](./findings/BBH-2026-1-000019/REPORT.md) | `S1` High | `Neptune-Crypto/neptune-core` | L6, L9 | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-c83h-rg6h-vpcg) |
| [`BBH-2026-1-000020`](./findings/BBH-2026-1-000020/REPORT.md) | `S1` High | `Neptune-Crypto/neptune-core` | L5 | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-rhpv-r8gh-rjf7) |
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
| [`BBH-2026-1-000094`](./findings/BBH-2026-1-000094/REPORT.md) | `S1` High | `soqucoin/soqucoin` | L2, L6 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-1-000095`](./findings/BBH-2026-1-000095/REPORT.md) | `S1` High | `soqucoin/soqucoin` | L5, L8 | No | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-1-000096`](./findings/BBH-2026-1-000096/REPORT.md) | `S1` High | `soqucoin/soqucoin` | L3, L4 | No | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-1-000097`](./findings/BBH-2026-1-000097/REPORT.md) | `S1` High | `soqucoin/soqucoin` | L10 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-1-000098`](./findings/BBH-2026-1-000098/REPORT.md) | `S1` High | `soqucoin/soqucoin` | L8, L9 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-1-000114`](./findings/BBH-2026-1-000114/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | L6, L7 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000115`](./findings/BBH-2026-1-000115/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | L2, L3 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000116`](./findings/BBH-2026-1-000116/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | L3 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000117`](./findings/BBH-2026-1-000117/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | L4 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000118`](./findings/BBH-2026-1-000118/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | L5 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000119`](./findings/BBH-2026-1-000119/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | L8 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000120`](./findings/BBH-2026-1-000120/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | L8 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000121`](./findings/BBH-2026-1-000121/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | L9 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000122`](./findings/BBH-2026-1-000122/REPORT.md) | `S1` High | `xelis-project/xelis-blockchain` | L10 | Yes | Encrypted (`XEL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/xelis-project/xelis-blockchain/security/advisories/GHSA-8j87-f6w2-jc3g) |
| [`BBH-2026-1-000137`](./findings/BBH-2026-1-000137/REPORT.md) | `S1` High | `lataris-network/lataris` | L1, L3, L7 | Yes | Encrypted (`LTR-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/lataris-network/lataris/security/advisories/GHSA-45vf-gg5j-q7pq) |
| [`BBH-2026-1-000138`](./findings/BBH-2026-1-000138/REPORT.md) | `S1` High | `lataris-network/lataris` | L1, L3, L6 | Yes | Encrypted (`LTR-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/lataris-network/lataris/security/advisories/GHSA-45vf-gg5j-q7pq) |
| [`BBH-2026-1-000139`](./findings/BBH-2026-1-000139/REPORT.md) | `S1` High | `lataris-network/lataris` | L5 | Yes | Encrypted (`LTR-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/lataris-network/lataris/security/advisories/GHSA-45vf-gg5j-q7pq) |
| [`BBH-2026-1-000140`](./findings/BBH-2026-1-000140/REPORT.md) | `S1` High | `lataris-network/lataris` | L5 | Yes | Encrypted (`LTR-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/lataris-network/lataris/security/advisories/GHSA-45vf-gg5j-q7pq) |
| [`BBH-2026-1-000162`](./findings/BBH-2026-1-000162/REPORT.md) | `S1` High | `warthog-network/core` | L1, L2, L8, L9 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000163`](./findings/BBH-2026-1-000163/REPORT.md) | `S1` High | `warthog-network/core` | L1, L2, L8, L9 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000164`](./findings/BBH-2026-1-000164/REPORT.md) | `S1` High | `warthog-network/core` | L1, L2, L3 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000165`](./findings/BBH-2026-1-000165/REPORT.md) | `S1` High | `warthog-network/core` | L4, L10 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000166`](./findings/BBH-2026-1-000166/REPORT.md) | `S1` High | `warthog-network/core` | L4, L5 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000167`](./findings/BBH-2026-1-000167/REPORT.md) | `S1` High | `warthog-network/core` | L5 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
| [`BBH-2026-1-000168`](./findings/BBH-2026-1-000168/REPORT.md) | `S1` High | `warthog-network/core` | L4, L5, L8 | Yes | Encrypted (`WRT-2026` · 2026-12-29) | `acknowledged` | [Link](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |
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
| [`BBH-2026-1-000278`](./findings/BBH-2026-1-000278/REPORT.md) | `S1` High | `theQRL/go-qrl` | L1, L5, L7 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-1-000279`](./findings/BBH-2026-1-000279/REPORT.md) | `S1` High | `theQRL/go-qrl` | L1, L2, L5 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-1-000280`](./findings/BBH-2026-1-000280/REPORT.md) | `S1` High | `theQRL/go-qrl` | L2, L7 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-1-000281`](./findings/BBH-2026-1-000281/REPORT.md) | `S1` High | `theQRL/go-qrl` | L2, L10 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-1-000282`](./findings/BBH-2026-1-000282/REPORT.md) | `S1` High | `theQRL/go-qrl` | L1, L9 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-1-000292`](./findings/BBH-2026-1-000292/REPORT.md) | `S1` High | `pearl-research-labs/pearl` | L2, L6 | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-6rv8-mfpm-xgvw) |
| [`BBH-2026-1-000293`](./findings/BBH-2026-1-000293/REPORT.md) | `S1` High | `pearl-research-labs/pearl` | L1, L5 | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-frc2-m4hq-3vq5) |
| [`BBH-2026-1-000294`](./findings/BBH-2026-1-000294/REPORT.md) | `S1` High | `pearl-research-labs/pearl` | L5, L6 | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-wqv9-xq2v-333f) |
| [`BBH-2026-1-000306`](./findings/BBH-2026-1-000306/REPORT.md) | `S1` High | `Tenrai-Technologies-Official/tenrai` | L7, L8 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-1-000307`](./findings/BBH-2026-1-000307/REPORT.md) | `S1` High | `Tenrai-Technologies-Official/tenrai` | L6, L7, L8 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-1-000308`](./findings/BBH-2026-1-000308/REPORT.md) | `S1` High | `Tenrai-Technologies-Official/tenrai` | L1, L4 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-1-000322`](./findings/BBH-2026-1-000322/REPORT.md) | `S1` High | `ergoplatform/ergo` | L1, L6 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000323`](./findings/BBH-2026-1-000323/REPORT.md) | `S1` High | `ergoplatform/ergo` | L1, L5 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000324`](./findings/BBH-2026-1-000324/REPORT.md) | `S1` High | `ergoplatform/ergo` | L1, L4 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000325`](./findings/BBH-2026-1-000325/REPORT.md) | `S1` High | `ergoplatform/ergo` | L1, L3, L8 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000326`](./findings/BBH-2026-1-000326/REPORT.md) | `S1` High | `ergoplatform/ergo` | L2, L7, L8 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000327`](./findings/BBH-2026-1-000327/REPORT.md) | `S1` High | `ergoplatform/ergo` | L1, L8 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000328`](./findings/BBH-2026-1-000328/REPORT.md) | `S1` High | `ergoplatform/ergo` | L7, L9 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000329`](./findings/BBH-2026-1-000329/REPORT.md) | `S1` High | `ergoplatform/ergo` | L7 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000330`](./findings/BBH-2026-1-000330/REPORT.md) | `S1` High | `ergoplatform/ergo` | L7 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
| [`BBH-2026-1-000331`](./findings/BBH-2026-1-000331/REPORT.md) | `S1` High | `ergoplatform/ergo` | L7, L8 | Yes | Encrypted (`ERG-2026` · 2027-01-23) | `reported_private` | [Link](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94) |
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
| [`BBH-2026-2-000099`](./findings/BBH-2026-2-000099/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | L2, L6 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000100`](./findings/BBH-2026-2-000100/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | L2, L10 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000101`](./findings/BBH-2026-2-000101/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | L6, L7 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000102`](./findings/BBH-2026-2-000102/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | L4, L5 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000103`](./findings/BBH-2026-2-000103/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | L8, L9 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-2-000104`](./findings/BBH-2026-2-000104/REPORT.md) | `S2` Medium | `soqucoin/soqucoin` | L2, L10 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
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
| [`BBH-2026-2-000283`](./findings/BBH-2026-2-000283/REPORT.md) | `S2` Medium | `theQRL/go-qrl` | L2, L3 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-2-000284`](./findings/BBH-2026-2-000284/REPORT.md) | `S2` Medium | `theQRL/go-qrl` | L7, L9 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-2-000285`](./findings/BBH-2026-2-000285/REPORT.md) | `S2` Medium | `theQRL/go-qrl` | L2, L10 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-2-000286`](./findings/BBH-2026-2-000286/REPORT.md) | `S2` Medium | `theQRL/go-qrl` | L9 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-2-000295`](./findings/BBH-2026-2-000295/REPORT.md) | `S2` Medium | `pearl-research-labs/pearl` | L2, L7 | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-2-000296`](./findings/BBH-2026-2-000296/REPORT.md) | `S2` Medium | `pearl-research-labs/pearl` | L2, L7 | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-2-000297`](./findings/BBH-2026-2-000297/REPORT.md) | `S2` Medium | `pearl-research-labs/pearl` | L7 | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-2-000298`](./findings/BBH-2026-2-000298/REPORT.md) | `S2` Medium | `pearl-research-labs/pearl` | L1, L7 | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-2-000299`](./findings/BBH-2026-2-000299/REPORT.md) | `S2` Medium | `pearl-research-labs/pearl` | L8 | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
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
| [`BBH-2026-3-000105`](./findings/BBH-2026-3-000105/REPORT.md) | `S3` Low | `soqucoin/soqucoin` | L6 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-3-000106`](./findings/BBH-2026-3-000106/REPORT.md) | `S3` Low | `soqucoin/soqucoin` | L2 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-3-000107`](./findings/BBH-2026-3-000107/REPORT.md) | `S3` Low | `soqucoin/soqucoin` | L10 | Yes | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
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
| [`BBH-2026-3-000287`](./findings/BBH-2026-3-000287/REPORT.md) | `S3` Low | `theQRL/go-qrl` | L8 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-3-000288`](./findings/BBH-2026-3-000288/REPORT.md) | `S3` Low | `theQRL/go-qrl` | L10 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-3-000289`](./findings/BBH-2026-3-000289/REPORT.md) | `S3` Low | `theQRL/go-qrl` | L9 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-3-000290`](./findings/BBH-2026-3-000290/REPORT.md) | `S3` Low | `theQRL/go-qrl` | L2, L10 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-3-000291`](./findings/BBH-2026-3-000291/REPORT.md) | `S3` Low | `theQRL/go-qrl` | L2, L10 | Yes | Encrypted (`QRL-2026` · 2027-01-10) | `reported` | [Link](https://theqrl.org/security-report/) |
| [`BBH-2026-3-000300`](./findings/BBH-2026-3-000300/REPORT.md) | `S3` Low | `pearl-research-labs/pearl` | L1, L5 | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-3-000301`](./findings/BBH-2026-3-000301/REPORT.md) | `S3` Low | `pearl-research-labs/pearl` | L1, L9 | Yes | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-3-000313`](./findings/BBH-2026-3-000313/REPORT.md) | `S3` Low | `Tenrai-Technologies-Official/tenrai` | L6, L10 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-3-000314`](./findings/BBH-2026-3-000314/REPORT.md) | `S3` Low | `Tenrai-Technologies-Official/tenrai` | L6, L10 | Yes | Public | `disclosed` | [Link](https://github.com/Tenrai-Technologies-Official/tenrai/issues/2) |
| [`BBH-2026-3-000344`](./findings/BBH-2026-3-000344/REPORT.md) | `S3` Low | `ergoplatform/ergo` | L8 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3033) |
| [`BBH-2026-3-000345`](./findings/BBH-2026-3-000345/REPORT.md) | `S3` Low | `ergoplatform/ergo` | L4, L6 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3033) |
| [`BBH-2026-3-000346`](./findings/BBH-2026-3-000346/REPORT.md) | `S3` Low | `ergoplatform/ergo` | L8, L10 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3033) |
| [`BBH-2026-4-000033`](./findings/BBH-2026-4-000033/REPORT.md) | `S4` Info | `Neptune-Crypto/neptune-core` | L4, L9 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1009) |
| [`BBH-2026-4-000063`](./findings/BBH-2026-4-000063/REPORT.md) | `S4` Info | `z0-Network/z0` | L7 | No | Public | `disclosed` | [Link](https://github.com/z0-Network/z0/issues/10) |
| [`BBH-2026-4-000091`](./findings/BBH-2026-4-000091/REPORT.md) | `S4` Info | `ignotusnemo/parano1d` | L10, L7 | No | Public | `disclosed` | [Link](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-gpjh-25x7-6qxh) |
| [`BBH-2026-4-000108`](./findings/BBH-2026-4-000108/REPORT.md) | `S4` Info | `soqucoin/soqucoin` | L2, L6 | No | Encrypted (`SOQ-2026` · 2027-01-15) | `acknowledged` | [Link](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |
| [`BBH-2026-4-000152`](./findings/BBH-2026-4-000152/REPORT.md) | `S4` Info | `lataris-network/lataris` | L1 | No | Public | `disclosed` | [Link](https://github.com/lataris-network/lataris/issues/20) |
| [`BBH-2026-4-000178`](./findings/BBH-2026-4-000178/REPORT.md) | `S4` Info | `warthog-network/core` | L1, L4 | No | Public | `disclosed` | [Link](https://github.com/warthog-network/core/issues/81) |
| [`BBH-2026-4-000186`](./findings/BBH-2026-4-000186/REPORT.md) | `S4` Info | `scruple-money/scruple` | L1, L5 | No | Public | `disclosed` | [Link](https://github.com/scruple-money/scruple/issues/59) |
| [`BBH-2026-4-000302`](./findings/BBH-2026-4-000302/REPORT.md) | `S4` Info | `pearl-research-labs/pearl` | L2, L6, L9, L10 | No | Encrypted (`PRL-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |
| [`BBH-2026-4-000347`](./findings/BBH-2026-4-000347/REPORT.md) | `S4` Info | `ergoplatform/ergo` | L5 | Yes | Public | `issue_opened` | [Link](https://github.com/ergoplatform/ergo/issues/3033) |

<!-- END_AUTO_DASHBOARD -->

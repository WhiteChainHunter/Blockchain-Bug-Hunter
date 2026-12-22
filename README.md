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

| Audited Projects | Total Verified Findings | `S0` Critical | `S1` High | `S2` Medium | `S3` Low | `S4` Info | Fixed / Disclosed |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **2** | **26** | **5** | **9** | **2** | **9** | **1** | **0** |

### Audited Protocols

| Protocol | Chain Type | Audited Commit | Audit Date | Status | Report |
| :--- | :--- | :---: | :---: | :---: | :--- |
| [lunfardo314/proxima](https://github.com/lunfardo314/proxima) | UTXO-DAG / PoS | `a5ef8c4b92` | 2026-12-21 | `audited` | [Audit Report](./audits/lunfardo314__proxima/2026-12-21_a5ef8c4b/AUDIT_REPORT.md) |
| [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) | Privacy L1 PoW / STARK / Mutator Set | `ebfeacf388` | 2026-12-22 | `audited` | [Audit Report](./audits/Neptune-Crypto__neptune-core/2026-12-22_ebfeacf3/AUDIT_REPORT.md) |

### Verified Findings Index

| ID | Severity | Protocol | Layer(s) | Mainnet | Disclosure | Status | Upstream |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| [`BBH-2026-0-000006`](./findings/BBH-2026-0-000006/REPORT.md) | `S0` Critical | `lunfardo314/proxima` | L1 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-0-000007`](./findings/BBH-2026-0-000007/REPORT.md) | `S0` Critical | `lunfardo314/proxima` | L1, L4 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-0-000008`](./findings/BBH-2026-0-000008/REPORT.md) | `S0` Critical | `lunfardo314/proxima` | L4 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-0-000016`](./findings/BBH-2026-0-000016/REPORT.md) | `S0` Critical | `Neptune-Crypto/neptune-core` | L1, L4 | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-5v9g-5w86-mv4h) |
| [`BBH-2026-0-000017`](./findings/BBH-2026-0-000017/REPORT.md) | `S0` Critical | `Neptune-Crypto/neptune-core` | L1, L5 | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-8vgc-xcm3-77pv) |
| [`BBH-2026-1-000009`](./findings/BBH-2026-1-000009/REPORT.md) | `S1` High | `lunfardo314/proxima` | L3 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-1-000010`](./findings/BBH-2026-1-000010/REPORT.md) | `S1` High | `lunfardo314/proxima` | L3 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-1-000011`](./findings/BBH-2026-1-000011/REPORT.md) | `S1` High | `lunfardo314/proxima` | L2 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-1-000012`](./findings/BBH-2026-1-000012/REPORT.md) | `S1` High | `lunfardo314/proxima` | L5 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-1-000013`](./findings/BBH-2026-1-000013/REPORT.md) | `S1` High | `lunfardo314/proxima` | L2, L4, L5 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-1-000014`](./findings/BBH-2026-1-000014/REPORT.md) | `S1` High | `lunfardo314/proxima` | L1, L5 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-1-000018`](./findings/BBH-2026-1-000018/REPORT.md) | `S1` High | `Neptune-Crypto/neptune-core` | L5 | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-vhpw-4pc5-m9m9) |
| [`BBH-2026-1-000019`](./findings/BBH-2026-1-000019/REPORT.md) | `S1` High | `Neptune-Crypto/neptune-core` | L6, L9 | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-c83h-rg6h-vpcg) |
| [`BBH-2026-1-000020`](./findings/BBH-2026-1-000020/REPORT.md) | `S1` High | `Neptune-Crypto/neptune-core` | L5 | Yes | Encrypted (`NEP-2026` · 2026-12-29) | `reported_private` | [Link](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-rhpv-r8gh-rjf7) |
| [`BBH-2026-2-000001`](./findings/BBH-2026-2-000001/REPORT.md) | `S2` Medium | `lunfardo314/proxima` | L1 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/72) |
| [`BBH-2026-2-000015`](./findings/BBH-2026-2-000015/REPORT.md) | `S2` Medium | `lunfardo314/proxima` | L3, L5 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/77) |
| [`BBH-2026-3-000002`](./findings/BBH-2026-3-000002/REPORT.md) | `S3` Low | `lunfardo314/proxima` | L4 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/73) |
| [`BBH-2026-3-000003`](./findings/BBH-2026-3-000003/REPORT.md) | `S3` Low | `lunfardo314/proxima` | L1 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/74) |
| [`BBH-2026-3-000004`](./findings/BBH-2026-3-000004/REPORT.md) | `S3` Low | `lunfardo314/proxima` | L1, L4 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/75) |
| [`BBH-2026-3-000005`](./findings/BBH-2026-3-000005/REPORT.md) | `S3` Low | `lunfardo314/proxima` | L4 | No | Public | `issue_opened` | [Link](https://github.com/lunfardo314/proxima/issues/76) |
| [`BBH-2026-3-000028`](./findings/BBH-2026-3-000028/REPORT.md) | `S3` Low | `Neptune-Crypto/neptune-core` | L4 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1008) |
| [`BBH-2026-3-000029`](./findings/BBH-2026-3-000029/REPORT.md) | `S3` Low | `Neptune-Crypto/neptune-core` | L1, L5 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1008) |
| [`BBH-2026-3-000030`](./findings/BBH-2026-3-000030/REPORT.md) | `S3` Low | `Neptune-Crypto/neptune-core` | L4 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1008) |
| [`BBH-2026-3-000031`](./findings/BBH-2026-3-000031/REPORT.md) | `S3` Low | `Neptune-Crypto/neptune-core` | L1, L4 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1008) |
| [`BBH-2026-3-000032`](./findings/BBH-2026-3-000032/REPORT.md) | `S3` Low | `Neptune-Crypto/neptune-core` | L1, L4 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1008) |
| [`BBH-2026-4-000033`](./findings/BBH-2026-4-000033/REPORT.md) | `S4` Info | `Neptune-Crypto/neptune-core` | L4, L9 | No | Public | `issue_opened` | [Link](https://github.com/Neptune-Crypto/neptune-core/issues/1009) |

<!-- END_AUTO_DASHBOARD -->

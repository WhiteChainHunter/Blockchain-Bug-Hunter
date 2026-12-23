# Responsible Disclosure Policy

**Blockchain-Bug-Hunter** is an independent, purely defensive white-hat security research initiative maintained by **WhiteChainHunter**. Its sole purpose is to improve the mathematical soundness, consensus safety, and resilience of open-source blockchain protocols.

## Core Principles

1. **Defensive Research Only**: All audit reports, mathematical proofs, and verification tests published in this repository are strictly defensive. We never publish weaponized mainnet exploit scripts, automated attack payloads, or arbitrage bots.
2. **Zero-Hallucination Verification Gate**: Every cataloged finding undergoes first-hand source-code review at a pinned commit hash, defense-in-depth verification across upstream and downstream layers, and isolated offline reproduction or formal mathematical proof before any formal ID is minted.
3. **Public Information Hygiene**: This repository contains strictly public information—no private keys, access tokens, personal contact data, or local workstation paths.

## Tiered Disclosure Policy

Findings are routed by severity (`S0`–`S4`) and **live mainnet reachability**:

| Severity | Label | Typical Impact | Mainnet Reachable | Disclosure Route |
| :--- | :--- | :--- | :--- | :--- |
| **`0` (`S0`)** | **Critical** | Direct fund theft, infinite mint / supply inflation, low-cost double-spend / fork dominance, zero/low-cost full-network halt | **Yes** | **Private Coordinated Disclosure** (GitHub Private Vulnerability Reporting / `SECURITY.md` / official security contact). Published here as an authenticated **AES-256-GCM time-locked sealed advisory** (`REPORT.enc.json` + SHA-256 commitment) with a **15-day default disclosure window**, extendable on a case-by-case basis at our discretion. |
| **`1` (`S1`)** | **High** | Hashrate/block-production/lottery arbitrage, conditional double-spend, snapshot hijack, high-impact consensus anomaly | **Yes** | **Private Coordinated Disclosure** (same **15-day default sealed window** and discretionary case-by-case extension policy as `S0`). |
| **`0` / `1`** | **Critical / High** | Same impact class, **strictly limited to non-mainnet / folded-genesis / testnet / already-patched branches** | **No** | **Public Advisory + Constructive Upstream GitHub Issue** (clearly tagged as non-mainnet / configuration-gated, or sealed if requested during active triage). |
| **`2` (`S2`)** | **Medium** | Thresholded DoS, state-machine boundary defects, defense-in-depth gaps without direct asset theft or zero-cost network halt | Any | **Public Advisory + Constructive Upstream GitHub Issue** (or sealed together when bundled in a private disclosure). |
| **`3` (`S3`)** | **Low** | Minor resource exhaustion, non-canonical encoding edges, minor engineering/config weaknesses | Any | **Public Advisory + Constructive Upstream GitHub Issue**. |
| **`4` (`S4`)** | **Info** | Architectural hardening recommendations and defensive observations | Any | **Public Advisory** (upstream issue optional). |

## Coordinated Disclosure Timeline (Sealed Findings)

1. **Day 0**: Finding verified offline; private report transmitted to the protocol team with pinned commit hash, root cause, mathematical proof, offline regression test, and defensive patch guidance. An authenticated **AES-256-GCM sealed advisory** (`REPORT.enc.json` + SHA-256 commitment) is committed to `Blockchain-Bug-Hunter`.
2. **Patch Released**: Upon confirmation of an official fix and reasonable node upgrade window, the decryption key is released and full technical details are published to help the broader ecosystem learn and harden.
3. **Day 15 (Default Window) & Discretionary Extension**: The default sealed disclosure window for `S0` / `S1` findings is **15 days**. For specific projects—such as maintainers actively coordinating remediation, complex protocol/hard-fork upgrades, or high-impact mainnet networks—we may **extend the sealed window at our discretion on a case-by-case basis**.

## Contact

For protocol maintainers wishing to coordinate remediation, verify a report, or request an embargo extension, please open an issue in this repository referencing the `BBH-YYYY-S-NNNNNN` identifier.

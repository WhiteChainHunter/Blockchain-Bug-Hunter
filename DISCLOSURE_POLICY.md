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
| **`0` (`S0`)** | **Critical** | Direct fund theft, infinite mint / supply inflation, low-cost double-spend / fork dominance, zero/low-cost full-network halt | **Yes** | **Private Coordinated Disclosure** (GitHub Private Vulnerability Reporting / `SECURITY.md` / official security contact). Only a **redacted placeholder** (ID, target, severity, report date, status) is published here until patched or the 90-day coordinated window expires. |
| **`1` (`S1`)** | **High** | Hashrate/block-production/lottery arbitrage, conditional double-spend, snapshot hijack, high-impact consensus anomaly | **Yes** | **Private Coordinated Disclosure** (same 90-day embargo & redacted placeholder rule as `S0`). |
| **`0` / `1`** | **Critical / High** | Same impact class, **strictly limited to non-mainnet / folded-genesis / testnet / already-patched branches** | **No** | **Public Advisory + Constructive Upstream GitHub Issue** (clearly tagged as non-mainnet / configuration-gated). |
| **`2` (`S2`)** | **Medium** | Thresholded DoS, state-machine boundary defects, defense-in-depth gaps without direct asset theft or zero-cost network halt | Any | **Public Advisory + Constructive Upstream GitHub Issue** (or private disclosure if part of an active mainnet kill chain). |
| **`3` (`S3`)** | **Low** | Minor resource exhaustion, non-canonical encoding edges, minor engineering/config weaknesses | Any | **Public Advisory + Constructive Upstream GitHub Issue**. |
| **`4` (`S4`)** | **Info** | Architectural hardening recommendations and defensive observations | Any | **Public Advisory** (upstream issue optional). |

## Coordinated Disclosure Timeline (Embargoed Findings)

1. **Day 0**: Finding verified offline; private report transmitted to the protocol team with pinned commit hash, root cause, mathematical proof, offline regression test, and defensive patch guidance. A redacted status entry is recorded in `Blockchain-Bug-Hunter`.
2. **Patch Released**: Upon confirmation of an official fix and reasonable node upgrade window, full technical details and regression tests are published to help the broader ecosystem learn and harden.
3. **Day 90**: Standard industry coordinated disclosure deadline (extendable upon active remediation progress from the maintainers).

## Contact

For protocol maintainers wishing to coordinate remediation, verify a report, or request an embargo extension, please open an issue in this repository referencing the `BBH-YYYY-S-NNNNNN` identifier.

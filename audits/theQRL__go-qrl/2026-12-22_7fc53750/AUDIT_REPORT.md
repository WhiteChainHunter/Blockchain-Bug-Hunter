# QRL 2.0 (`theQRL/go-qrl`) Post-Quantum Execution Layer Security Audit Report

> **Proof-of-Audit & Coordinated Disclosure Notice**: Purely defensive 10-layer white-box security audit of `theQRL/go-qrl` (`v0.3.3`, pinned commit `7fc537503648d6008f36ab9a8e34bd8ced1c2733`). All **14 verified findings** (`BBH-2026-1-000278` through `BBH-2026-3-000291`: `0 S0`, `5 S1`, `4 S2`, `5 S3`) are sealed as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`QRL-2026`** (fingerprint `SHA-256`: `98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc`) purely as a timestamped proof-of-audit commitment while private coordinated disclosure proceeds via QRL's official security channel ([theqrl.org/security-report](https://theqrl.org/security-report/)). Scheduled public disclosure date: **`2027-01-10`** (or earlier upon official patch release).

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [theQRL/go-qrl](https://github.com/theQRL/go-qrl) |
| **Pinned Commit** | `7fc537503648d6008f36ab9a8e34bd8ced1c2733` (`v0.3.3`) |
| **Protocol Architecture** | Post-Quantum EVM L1 (QRL 2.0 / Zond) / ML-DSA-87 / XMSS |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Applicable Layers** | `L1`–`L5`, `L7`–`L10` |
| **Disclosure Channel** | Private Coordinated Disclosure ([QRL Security Report](https://theqrl.org/security-report/)) |
| **Disclosure Window** | Encrypted (`QRL-2026`) — scheduled public unlock **`2027-01-10`** |
| **Total Verified Findings** | **14** (`0 S0`, `5 S1`, `4 S2`, `5 S3` — **all 14 sealed**) |

## Encrypted Findings Index (All 14 Sealed Under `QRL-2026` · Unlockable `2027-01-10`)

| Finding ID | Severity | Layer(s) | Status | Plaintext SHA-256 (Prefix) | Envelope | Scope |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| [`BBH-2026-1-000278`](../../../findings/BBH-2026-1-000278/REPORT.md) | `S1` High | `L1, L5, L7` | `reported` | `b55c69c53442f934...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000278/REPORT.enc.json) | Consensus / Gas-Limit Policy Layer |
| [`BBH-2026-1-000279`](../../../findings/BBH-2026-1-000279/REPORT.md) | `S1` High | `L1, L2, L5` | `reported` | `4e9ba41c9ac179af...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000279/REPORT.enc.json) | Execution / Post-Quantum Gas Accounting |
| [`BBH-2026-1-000280`](../../../findings/BBH-2026-1-000280/REPORT.md) | `S1` High | `L2, L7` | `reported` | `902fd9d9a4c4346b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000280/REPORT.enc.json) | TxPool / Validation Concurrency Layer |
| [`BBH-2026-1-000281`](../../../findings/BBH-2026-1-000281/REPORT.md) | `S1` High | `L2, L10` | `reported` | `689e61c5de212251...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000281/REPORT.enc.json) | Keystore / Cryptographic Parameter Validation |
| [`BBH-2026-1-000282`](../../../findings/BBH-2026-1-000282/REPORT.md) | `S1` High | `L1, L9` | `reported` | `8cbde622f6b0949d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000282/REPORT.enc.json) | Engine API / Reorg Safety Boundary |
| [`BBH-2026-2-000283`](../../../findings/BBH-2026-2-000283/REPORT.md) | `S2` Medium | `L2, L3` | `reported` | `c3705a79f7cb55a9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000283/REPORT.enc.json) | VM Precompile / Post-Quantum Gas Schedule |
| [`BBH-2026-2-000284`](../../../findings/BBH-2026-2-000284/REPORT.md) | `S2` Medium | `L7, L9` | `reported` | `b31a17df8db21a08...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000284/REPORT.enc.json) | RPC / Transaction Admission Funnel |
| [`BBH-2026-2-000285`](../../../findings/BBH-2026-2-000285/REPORT.md) | `S2` Medium | `L2, L10` | `reported` | `6526c1eb07355d86...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000285/REPORT.enc.json) | Keystore / Secret Memory Hygiene |
| [`BBH-2026-2-000286`](../../../findings/BBH-2026-2-000286/REPORT.md) | `S2` Medium | `L9` | `reported` | `8c613e4290a51e15...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000286/REPORT.enc.json) | RPC / Block Recovery & Cache Hardening |
| [`BBH-2026-3-000287`](../../../findings/BBH-2026-3-000287/REPORT.md) | `S3` Low | `L8` | `reported` | `359c021d3ee5e92a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000287/REPORT.enc.json) | State / Prefetcher Key Dispatch Hardening |
| [`BBH-2026-3-000288`](../../../findings/BBH-2026-3-000288/REPORT.md) | `S3` Low | `L10` | `reported` | `c3b308edbeb60a6a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000288/REPORT.enc.json) | Signer / Address Parsing Hardening |
| [`BBH-2026-3-000289`](../../../findings/BBH-2026-3-000289/REPORT.md) | `S3` Low | `L9` | `reported` | `5f4a456628b68537...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000289/REPORT.enc.json) | Node RPC / Admin HTTP Configuration Hardening |
| [`BBH-2026-3-000290`](../../../findings/BBH-2026-3-000290/REPORT.md) | `S3` Low | `L2, L10` | `reported` | `9e749ac298e1952a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000290/REPORT.enc.json) | Keystore / Digest Validation Hardening |
| [`BBH-2026-3-000291`](../../../findings/BBH-2026-3-000291/REPORT.md) | `S3` Low | `L2, L10` | `reported` | `0b73a157eee3e845...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000291/REPORT.enc.json) | Serialization & Wallet Descriptor Hardening |

## Cryptographic Verification

All 14 sealed advisories share the 128-byte `QRL-2026` master key (`SHA-256` fingerprint `98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc`) with per-finding HKDF-SHA256 subkeys and AAD-bound `plaintext_sha256` commitments. Once `QRL-2026` is released on or after `2027-01-10`, anyone can independently verify and decrypt the entire batch:

```bash
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

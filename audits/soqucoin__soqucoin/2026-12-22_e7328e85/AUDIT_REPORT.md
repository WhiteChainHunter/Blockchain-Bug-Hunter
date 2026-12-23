# Soqucoin (`soqucoin/soqucoin`) Security & Post-Quantum Consensus Audit Report

> **Coordinated Disclosure & Encryption Notice**: Purely defensive 10-layer white-box security audit of `soqucoin/soqucoin` at pinned commit `e7328e85e6dd62b0f418d37396f5db5fe7974ee5`. All **17 confirmed findings** (`BBH-2026-0-000092` through `BBH-2026-4-000108`) have been privately submitted to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream for `v2.8.0` and pre-activation fixes). At the maintainers' request, all 17 advisories are kept strictly encrypted as authenticated **AES-256-GCM** sealed ciphertexts (`SOQ-2026`, 128-byte master key, fingerprint `SHA-256`: `829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104`) with an extended disclosure window until **`2027-01-15`** (or earlier upon official patch release).

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [soqucoin/soqucoin](https://github.com/soqucoin/soqucoin) |
| **Pinned Commit** | `e7328e85e6dd62b0f418d37396f5db5fe7974ee5` (`v2.5.x` / `v2.7.0`) |
| **Protocol Architecture** | Post-Quantum L1 PoW (Scrypt AuxPoW) / ML-DSA-44 / PAT / USDSOQ-BTCSOQ |
| **Audit Date** | `2026-12-22` |
| **Applicable Layers** | `L1`–`L10` (all 10 layers audited) |
| **Upstream Status** | **Acknowledged** — fixes planned by maintainers (`v2.8.0` & pre-activation) |
| **Disclosure Window** | Encrypted (`SOQ-2026`) — extended until **`2027-01-15`** pending fix release |
| **Total Confirmed Findings** | **17** (`2 S0`, `5 S1`, `6 S2`, `3 S3`, `1 S4` — **all 17 sealed**) |

## Encrypted Findings Index (All 17 Sealed Under `SOQ-2026` · Unlockable `2027-01-15`)

| Finding ID | Severity | Layer(s) | Status | Plaintext SHA-256 (Prefix) | Envelope | Private Advisory | Scope |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| [`BBH-2026-0-000092`](../../../findings/BBH-2026-0-000092/REPORT.md) | `S0` Critical | `L6, L7` | `acknowledged` | `3ff367445e143d51...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000092/REPORT.enc.json) | [`GHSA-hh9f-xmjf-xqp9`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-hh9f-xmjf-xqp9) | Consensus / Asset Authority Layer |
| [`BBH-2026-0-000093`](../../../findings/BBH-2026-0-000093/REPORT.md) | `S0` Critical | `L3, L6, L7` | `acknowledged` | `24aa25add01c8f7c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000093/REPORT.enc.json) | [`GHSA-4wqw-8xq3-f89x`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-4wqw-8xq3-f89x) | Script Validation / Authority Isolation |
| [`BBH-2026-1-000094`](../../../findings/BBH-2026-1-000094/REPORT.md) | `S1` High | `L2, L6` | `acknowledged` | `408d8101e7eb859c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000094/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Node Availability / Script Validation |
| [`BBH-2026-1-000095`](../../../findings/BBH-2026-1-000095/REPORT.md) | `S1` High | `L5, L8` | `acknowledged` | `e1631f1f475596d6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000095/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Mempool & Mining Availability |
| [`BBH-2026-1-000096`](../../../findings/BBH-2026-1-000096/REPORT.md) | `S1` High | `L3, L4` | `acknowledged` | `3dee3b92d055ba27...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000096/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Consensus State Consistency |
| [`BBH-2026-1-000097`](../../../findings/BBH-2026-1-000097/REPORT.md) | `S1` High | `L10` | `acknowledged` | `bbce9d6420ba5c22...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000097/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Wallet Address Encoding Integrity |
| [`BBH-2026-1-000098`](../../../findings/BBH-2026-1-000098/REPORT.md) | `S1` High | `L8, L9` | `acknowledged` | `868501dfe30c9400...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000098/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Mining Infrastructure Integrity |
| [`BBH-2026-2-000099`](../../../findings/BBH-2026-2-000099/REPORT.md) | `S2` Medium | `L2, L6` | `acknowledged` | `8160316e2a6ee451...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000099/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Consensus / Transaction Malleability |
| [`BBH-2026-2-000100`](../../../findings/BBH-2026-2-000100/REPORT.md) | `S2` Medium | `L2, L10` | `acknowledged` | `354f738436fd8576...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000100/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Cryptographic Key Handling |
| [`BBH-2026-2-000101`](../../../findings/BBH-2026-2-000101/REPORT.md) | `S2` Medium | `L6, L7` | `acknowledged` | `f3a9352bca8123c8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000101/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Relay Policy / Script Accounting |
| [`BBH-2026-2-000102`](../../../findings/BBH-2026-2-000102/REPORT.md) | `S2` Medium | `L4, L5` | `acknowledged` | `1b749649b610e0b0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000102/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | P2P Protocol / Sync Consistency |
| [`BBH-2026-2-000103`](../../../findings/BBH-2026-2-000103/REPORT.md) | `S2` Medium | `L8, L9` | `acknowledged` | `daee26f4e39ddc51...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000103/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Mining Bridge Validation |
| [`BBH-2026-2-000104`](../../../findings/BBH-2026-2-000104/REPORT.md) | `S2` Medium | `L2, L10` | `acknowledged` | `96110e248e1b1be4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000104/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Wallet Cryptography & API Safety |
| [`BBH-2026-3-000105`](../../../findings/BBH-2026-3-000105/REPORT.md) | `S3` Low | `L6` | `acknowledged` | `db86d9ba5716489a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000105/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Interpreter Safety / UB Hardening |
| [`BBH-2026-3-000106`](../../../findings/BBH-2026-3-000106/REPORT.md) | `S3` Low | `L2` | `acknowledged` | `4f9bf46f3fe82296...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000106/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Cryptographic Hardening |
| [`BBH-2026-3-000107`](../../../findings/BBH-2026-3-000107/REPORT.md) | `S3` Low | `L10` | `acknowledged` | `91a7745d216d1bcf...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000107/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Wallet & RPC Hardening |
| [`BBH-2026-4-000108`](../../../findings/BBH-2026-4-000108/REPORT.md) | `S4` Info | `L2, L6` | `acknowledged` | `67bd3f9e1bd32332...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000108/REPORT.enc.json) | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) | Defense-in-Depth Hardening |

## Verified Clean Highlights

- **ECDSA Permanent Disablement & ML-DSA-44 (FIPS 204) Core**: `secp256k1` removed from build; classical P2PK/P2PKH/P2SH/bare multisig/20B P2WPKH rejected with `SCRIPT_ERR_DISALLOWED_CLASSICAL_CRYPTO`; FIPS 204 domain separation, canonical `unpack_sig` hints, `polyvecl_chknorm`, and portable LE `fips202.c` verified sound.
- **PAT Block Attestation**: Canonical tuple ordering, SHA3-256 domain separation (`0x00`/`0x01`/`0x02`), full tree reconstruction, duplicate/empty commitment rejection, and witness v2 creation ban verified sound.
- **Scrypt AuxPoW & DigiShield DAA**: Strict chain ID (`0x5351`, `fStrictChainId = true`), unique `fabe6d6d` magic, `nIndex == 0`, `vChainMerkleBranch.size() <= 30`, `nAuxpowStartHeight = 67000`, DigiShield `[45, 90]` 64-bit clamping, 47B subsidy schedule, `AmountSumOverflows`, and Binius64 GF(2^128) field arithmetic verified sound.

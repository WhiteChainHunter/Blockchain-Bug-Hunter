# VerusCoin/VerusCoin — Sealed Proof-of-Audit Index (`VRSC-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-24`)**: Purely defensive 8-layer (`L1`–`L8`, `L1`–`L6` + `L8` active; `L7` N/A) white-box security & Lean 4.37.1 PoW/consensus soundness audit of `VerusCoin/VerusCoin` (`v1.3.0-3`, pinned commit `5c7db9293eb0d141931707a785d77efddf066f63`; offline C++/Python unit-test suites and 5 Lean 4.37.1 theorems passed). All **19 verified findings** (`0 S0` · `9 S1` · `5 S2` · `5 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`VRSC-2026`** (fingerprint `SHA-256`: `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Protocol Architecture** | Hybrid 50% PoW / 50% PoS Multi-Chain L1 (VerusHash 2.3 V9 / PBaaS / Fractional Reserve AMM / VerusID Vault / Sapling ZK, C++17) |
| **Audit Date** | `2026-12-24` |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`VRSC-2026`), scheduled unlock **`2027-01-24`** |
| **Total Verified Findings** | **19** (`0 S0` · `9 S1` · `5 S2` · `5 S3` — **all sealed**) |

## Sealed Findings Index (`VRSC-2026` · Unlockable `2027-01-24`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-001004`](../../../findings/BBH-2026-1-001004/REPORT.md) | `S1` High | `reported_private` | `2fb0343d0056c49c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001004/REPORT.enc.json) |
| [`BBH-2026-1-001005`](../../../findings/BBH-2026-1-001005/REPORT.md) | `S1` High | `reported_private` | `5000b59735ba820d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001005/REPORT.enc.json) |
| [`BBH-2026-1-001006`](../../../findings/BBH-2026-1-001006/REPORT.md) | `S1` High | `reported_private` | `b30ef723ed0a20ab...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001006/REPORT.enc.json) |
| [`BBH-2026-1-001007`](../../../findings/BBH-2026-1-001007/REPORT.md) | `S1` High | `reported_private` | `649fa101b9e144d2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001007/REPORT.enc.json) |
| [`BBH-2026-1-001008`](../../../findings/BBH-2026-1-001008/REPORT.md) | `S1` High | `reported_private` | `16956abf9bc64cf9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001008/REPORT.enc.json) |
| [`BBH-2026-1-001009`](../../../findings/BBH-2026-1-001009/REPORT.md) | `S1` High | `reported_private` | `2f1e3daf53b0b1ce...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001009/REPORT.enc.json) |
| [`BBH-2026-1-001010`](../../../findings/BBH-2026-1-001010/REPORT.md) | `S1` High | `reported_private` | `af3575ab5fdf4211...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001010/REPORT.enc.json) |
| [`BBH-2026-1-001011`](../../../findings/BBH-2026-1-001011/REPORT.md) | `S1` High | `reported_private` | `c6898927f79ea6ec...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001011/REPORT.enc.json) |
| [`BBH-2026-1-001012`](../../../findings/BBH-2026-1-001012/REPORT.md) | `S1` High | `reported_private` | `9d57f3894e56e97a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001012/REPORT.enc.json) |
| [`BBH-2026-2-001013`](../../../findings/BBH-2026-2-001013/REPORT.md) | `S2` Medium | `reported_private` | `e774759b209d83a3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001013/REPORT.enc.json) |
| [`BBH-2026-2-001014`](../../../findings/BBH-2026-2-001014/REPORT.md) | `S2` Medium | `reported_private` | `0e152610cd6b6a2e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001014/REPORT.enc.json) |
| [`BBH-2026-2-001015`](../../../findings/BBH-2026-2-001015/REPORT.md) | `S2` Medium | `reported_private` | `06d5bf7fc65463a4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001015/REPORT.enc.json) |
| [`BBH-2026-2-001016`](../../../findings/BBH-2026-2-001016/REPORT.md) | `S2` Medium | `reported_private` | `2271d685ff4248ef...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001016/REPORT.enc.json) |
| [`BBH-2026-2-001017`](../../../findings/BBH-2026-2-001017/REPORT.md) | `S2` Medium | `reported_private` | `89db24a3d54f8340...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001017/REPORT.enc.json) |
| [`BBH-2026-3-001018`](../../../findings/BBH-2026-3-001018/REPORT.md) | `S3` Low | `reported_private` | `844aee79a48200db...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001018/REPORT.enc.json) |
| [`BBH-2026-3-001019`](../../../findings/BBH-2026-3-001019/REPORT.md) | `S3` Low | `reported_private` | `9dcd98b026024c04...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001019/REPORT.enc.json) |
| [`BBH-2026-3-001020`](../../../findings/BBH-2026-3-001020/REPORT.md) | `S3` Low | `reported_private` | `d4b5a92d7246c784...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001020/REPORT.enc.json) |
| [`BBH-2026-3-001021`](../../../findings/BBH-2026-3-001021/REPORT.md) | `S3` Low | `reported_private` | `ced958b56414a36c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001021/REPORT.enc.json) |
| [`BBH-2026-3-001022`](../../../findings/BBH-2026-3-001022/REPORT.md) | `S3` Low | `reported_private` | `931bef1aaee4140b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001022/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```

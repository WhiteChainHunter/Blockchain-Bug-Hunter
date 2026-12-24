# gonka-ai/gonka — Sealed Proof-of-Audit Index (`GNK-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-24`)**: Purely defensive 8-layer (`L1`–`L8`, `L1`–`L6` active; `L7`/`L8` N/A) white-box security & Lean 4.37.1 PoC/protocol soundness audit of `gonka-ai/gonka` (`main` / `v0.2.18+`, pinned commit `214728f71a1b9040a55d124f2534df4ab24b9e36`; offline Go `go test`, Python unit-test suites, and 7 Lean 4.37.1 theorems passed). All **24 verified findings** (`5 S0` · `7 S1` · `9 S2` · `3 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`GNK-2026`** (fingerprint `SHA-256`: `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Protocol Architecture** | Decentralized AI Inference & Training Cosmos SDK L1 (Proof-of-Compute v2/v3 SMST / Ethereum BLS Threshold Bridge / MLNode vLLM, Go & Python) |
| **Audit Date** | `2026-12-24` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`GNK-2026`), scheduled unlock **`2027-01-24`** |
| **Total Verified Findings** | **24** (`5 S0` · `7 S1` · `9 S2` · `3 S3` — **all sealed**) |

## Sealed Findings Index (`GNK-2026` · Unlockable `2027-01-24`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001023`](../../../findings/BBH-2026-0-001023/REPORT.md) | `S0` Critical | `reported_private` | `2892615036ab8c5c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001023/REPORT.enc.json) |
| [`BBH-2026-0-001024`](../../../findings/BBH-2026-0-001024/REPORT.md) | `S0` Critical | `reported_private` | `e0025b8e297d7742...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001024/REPORT.enc.json) |
| [`BBH-2026-0-001025`](../../../findings/BBH-2026-0-001025/REPORT.md) | `S0` Critical | `reported_private` | `4ccec32faef09bdc...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001025/REPORT.enc.json) |
| [`BBH-2026-0-001026`](../../../findings/BBH-2026-0-001026/REPORT.md) | `S0` Critical | `reported_private` | `31bc93dd4882cfed...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001026/REPORT.enc.json) |
| [`BBH-2026-0-001027`](../../../findings/BBH-2026-0-001027/REPORT.md) | `S0` Critical | `reported_private` | `966c68b5036a236c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001027/REPORT.enc.json) |
| [`BBH-2026-1-001028`](../../../findings/BBH-2026-1-001028/REPORT.md) | `S1` High | `reported_private` | `b4af0a940ebfac25...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001028/REPORT.enc.json) |
| [`BBH-2026-1-001029`](../../../findings/BBH-2026-1-001029/REPORT.md) | `S1` High | `reported_private` | `a21217b806f512eb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001029/REPORT.enc.json) |
| [`BBH-2026-1-001030`](../../../findings/BBH-2026-1-001030/REPORT.md) | `S1` High | `reported_private` | `28a24dc39f091d70...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001030/REPORT.enc.json) |
| [`BBH-2026-1-001031`](../../../findings/BBH-2026-1-001031/REPORT.md) | `S1` High | `reported_private` | `2dd31ba2720a80b3...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001031/REPORT.enc.json) |
| [`BBH-2026-1-001032`](../../../findings/BBH-2026-1-001032/REPORT.md) | `S1` High | `reported_private` | `19cabfd15c840657...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001032/REPORT.enc.json) |
| [`BBH-2026-1-001033`](../../../findings/BBH-2026-1-001033/REPORT.md) | `S1` High | `reported_private` | `d65ee29d8a3a4f3a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001033/REPORT.enc.json) |
| [`BBH-2026-1-001034`](../../../findings/BBH-2026-1-001034/REPORT.md) | `S1` High | `reported_private` | `52be4f20803a6c60...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001034/REPORT.enc.json) |
| [`BBH-2026-2-001035`](../../../findings/BBH-2026-2-001035/REPORT.md) | `S2` Medium | `reported_private` | `c2dec48937949a8b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001035/REPORT.enc.json) |
| [`BBH-2026-2-001036`](../../../findings/BBH-2026-2-001036/REPORT.md) | `S2` Medium | `reported_private` | `e5c55205c51b795a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001036/REPORT.enc.json) |
| [`BBH-2026-2-001037`](../../../findings/BBH-2026-2-001037/REPORT.md) | `S2` Medium | `reported_private` | `a2aca9c31a66eea0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001037/REPORT.enc.json) |
| [`BBH-2026-2-001038`](../../../findings/BBH-2026-2-001038/REPORT.md) | `S2` Medium | `reported_private` | `0eb6901d911588da...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001038/REPORT.enc.json) |
| [`BBH-2026-2-001039`](../../../findings/BBH-2026-2-001039/REPORT.md) | `S2` Medium | `reported_private` | `eb9db57583227109...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001039/REPORT.enc.json) |
| [`BBH-2026-2-001040`](../../../findings/BBH-2026-2-001040/REPORT.md) | `S2` Medium | `reported_private` | `d653297f41fbcaaa...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001040/REPORT.enc.json) |
| [`BBH-2026-2-001041`](../../../findings/BBH-2026-2-001041/REPORT.md) | `S2` Medium | `reported_private` | `f3e66a57c6f80e83...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001041/REPORT.enc.json) |
| [`BBH-2026-2-001042`](../../../findings/BBH-2026-2-001042/REPORT.md) | `S2` Medium | `reported_private` | `ee3b3edb94c87fdb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001042/REPORT.enc.json) |
| [`BBH-2026-2-001043`](../../../findings/BBH-2026-2-001043/REPORT.md) | `S2` Medium | `reported_private` | `5e2e9c0b4d705d68...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001043/REPORT.enc.json) |
| [`BBH-2026-3-001044`](../../../findings/BBH-2026-3-001044/REPORT.md) | `S3` Low | `reported_private` | `895de7f44480a6f4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001044/REPORT.enc.json) |
| [`BBH-2026-3-001045`](../../../findings/BBH-2026-3-001045/REPORT.md) | `S3` Low | `reported_private` | `6c88237013d5f507...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001045/REPORT.enc.json) |
| [`BBH-2026-3-001046`](../../../findings/BBH-2026-3-001046/REPORT.md) | `S3` Low | `reported_private` | `ea479fc5b01176ae...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001046/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```

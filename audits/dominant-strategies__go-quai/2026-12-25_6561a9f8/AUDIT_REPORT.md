# dominant-strategies/go-quai — Sealed Proof-of-Audit Index (`QUAI-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L6 active; L7–L8 N/A) white-box security & Lean 4.37.1 PoW soundness audit of `dominant-strategies/go-quai` (`main (Soap / PoEM)` @ `6561a9f89a027fb5b76fbe75ecf48ffe93c8370d`; 7/7 offline Go tests and Lean 4.37.1 PoEM theorem passed). All **7 verified findings** (`1 S0` · `4 S1` · `2 S2`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`QUAI-2026`** (fingerprint `SHA-256`: `2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [dominant-strategies/go-quai](https://github.com/dominant-strategies/go-quai) |
| **Pinned Commit** | `6561a9f89a027fb5b76fbe75ecf48ffe93c8370d` (`main (Soap / PoEM)`) |
| **Protocol Architecture** | Merged-Mined Multi-Algo Dual-Token PoEM L1 (ProgPoW/KawPoW/SHA/Scrypt / Quai+Qi / ETX, Go) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`QUAI-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **7** (`1 S0` · `4 S1` · `2 S2` — **all sealed**) |

## Sealed Findings Index (`QUAI-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-001111`](../../../findings/BBH-2026-0-001111/REPORT.md) | `S0` Critical | `reported_private` | `97d9defd3479c2f4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-001111/REPORT.enc.json) |
| [`BBH-2026-1-001112`](../../../findings/BBH-2026-1-001112/REPORT.md) | `S1` High | `reported_private` | `6645bda133cecaf7...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001112/REPORT.enc.json) |
| [`BBH-2026-1-001113`](../../../findings/BBH-2026-1-001113/REPORT.md) | `S1` High | `reported_private` | `6761a291a0590fe2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001113/REPORT.enc.json) |
| [`BBH-2026-1-001114`](../../../findings/BBH-2026-1-001114/REPORT.md) | `S1` High | `reported_private` | `57e2d752004133fb...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001114/REPORT.enc.json) |
| [`BBH-2026-1-001115`](../../../findings/BBH-2026-1-001115/REPORT.md) | `S1` High | `reported_private` | `7d31aad9b935596c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001115/REPORT.enc.json) |
| [`BBH-2026-2-001116`](../../../findings/BBH-2026-2-001116/REPORT.md) | `S2` Medium | `reported_private` | `2701e28ea069bd63...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001116/REPORT.enc.json) |
| [`BBH-2026-2-001117`](../../../findings/BBH-2026-2-001117/REPORT.md) | `S2` Medium | `reported_private` | `3890939f7e191647...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-001117/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id QUAI-2026 --key-hex <256-hex-char-QUAI-2026-key> --write
```

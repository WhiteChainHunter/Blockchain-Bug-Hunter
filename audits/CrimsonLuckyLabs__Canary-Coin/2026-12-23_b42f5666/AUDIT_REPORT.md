# CrimsonLuckyLabs/Canary-Coin — Sealed Proof-of-Audit Index (`CANARY-2026`)

> **Time-Locked Proof-of-Audit (24-Day Embargo Until `2027-01-21`)**: Purely defensive white-box security audit of `CrimsonLuckyLabs/Canary-Coin` (`main`, pinned commit `b42f5666251ac38778f766480fc9024d1d063693`). All **18 verified findings** (`4 S0`, `5 S1`, `5 S2`, `3 S3`, `1 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`CANARY-2026`** (fingerprint `SHA-256`: `a86cacb6ad3306544f58f8b95a9578603f7a4008c93e8a8ccc683741758dc630`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [CrimsonLuckyLabs/Canary-Coin](https://github.com/CrimsonLuckyLabs/Canary-Coin) |
| **Pinned Commit** | `b42f5666251ac38778f766480fc9024d1d063693` (`main`) |
| **Protocol Architecture** | Post-Quantum Lattice PoW L1 (SVP/LLL Lattice Search / ASERT / 4-Scheme PQ Emergency Ladder, Rust) |
| **Audit Date** | `2026-12-23` |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [CrimsonLuckyLabs/Canary-Coin#30](https://github.com/CrimsonLuckyLabs/Canary-Coin/issues/30); Advisory ID withheld during embargo) |
| **Embargo Window** | 15 days — Encrypted (`CANARY-2026`), scheduled unlock **`2027-01-21`** |
| **Delivery & Remediation Status** | **17 findings** delivered privately via GitHub PVR on `2026-12-28` and acknowledged `2026-12-31`; **11 Fixed** upstream ([PR #31](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/31) `00ac00b8` + [`v0.2.4`](https://github.com/CrimsonLuckyLabs/Canary-Coin/releases/tag/v0.2.4) via PRs [#42](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/42), [#44](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/44), [#46](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/46), [#47](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/47)), **6 Partially Mitigated** in [`v0.2.4`](https://github.com/CrimsonLuckyLabs/Canary-Coin/releases/tag/v0.2.4) (PRs [#43](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/43), [#44](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/44), [#47](https://github.com/CrimsonLuckyLabs/Canary-Coin/pull/47)), and 1 `S4` Info acknowledged; all 18 dossiers stay sealed until `2027-01-21` |
| **Total Verified Findings** | **18** (`4 S0` · `5 S1` · `5 S2` · `3 S3` · `1 S4` — **all sealed**) |

## Sealed Findings Index (`CANARY-2026` · Unlockable `2027-01-21`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000859`](../../../findings/BBH-2026-0-000859/REPORT.md) | `S0` Critical | `acknowledged` (partial `v0.2.4` #43/#47) | `04043b69e2950b35...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000859/REPORT.enc.json) |
| [`BBH-2026-0-000860`](../../../findings/BBH-2026-0-000860/REPORT.md) | `S0` Critical | `acknowledged` (partial `v0.2.4` #44) | `93a42cb2455c0f48...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000860/REPORT.enc.json) |
| [`BBH-2026-0-000861`](../../../findings/BBH-2026-0-000861/REPORT.md) | `S0` Critical | `fixed` (`v0.2.4` #42/#44) | `4909f2ffc0f6dcbf...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000861/REPORT.enc.json) |
| [`BBH-2026-0-000862`](../../../findings/BBH-2026-0-000862/REPORT.md) | `S0` Critical | `fixed` (#31) | `450eb7465e3e85b0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000862/REPORT.enc.json) |
| [`BBH-2026-1-000863`](../../../findings/BBH-2026-1-000863/REPORT.md) | `S1` High | `fixed` (`v0.2.4` #44) | `1852ab14846d4220...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000863/REPORT.enc.json) |
| [`BBH-2026-1-000864`](../../../findings/BBH-2026-1-000864/REPORT.md) | `S1` High | `fixed` (`v0.2.4` #42/#46) | `974fa8963d164a36...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000864/REPORT.enc.json) |
| [`BBH-2026-1-000865`](../../../findings/BBH-2026-1-000865/REPORT.md) | `S1` High | `fixed` (`v0.2.4` #44) | `ef38a5f495408bad...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000865/REPORT.enc.json) |
| [`BBH-2026-1-000866`](../../../findings/BBH-2026-1-000866/REPORT.md) | `S1` High | `acknowledged` (partial `v0.2.4` #44) | `062ff256fa3ea330...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000866/REPORT.enc.json) |
| [`BBH-2026-1-000867`](../../../findings/BBH-2026-1-000867/REPORT.md) | `S1` High | `fixed` (`v0.2.4` #47) | `2023fe65cd23f4d2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000867/REPORT.enc.json) |
| [`BBH-2026-2-000868`](../../../findings/BBH-2026-2-000868/REPORT.md) | `S2` Medium | `acknowledged` (partial `v0.2.4` #47) | `8a990f4cd752b678...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000868/REPORT.enc.json) |
| [`BBH-2026-2-000869`](../../../findings/BBH-2026-2-000869/REPORT.md) | `S2` Medium | `fixed` (`v0.2.4` #47) | `208bf13db39d9ed9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000869/REPORT.enc.json) |
| [`BBH-2026-2-000870`](../../../findings/BBH-2026-2-000870/REPORT.md) | `S2` Medium | `acknowledged` (partial `v0.2.4` #47) | `4f954222608e02f5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000870/REPORT.enc.json) |
| [`BBH-2026-2-000871`](../../../findings/BBH-2026-2-000871/REPORT.md) | `S2` Medium | `fixed` (`v0.2.4` #47) | `36edd3c179f5a2a9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000871/REPORT.enc.json) |
| [`BBH-2026-2-000872`](../../../findings/BBH-2026-2-000872/REPORT.md) | `S2` Medium | `acknowledged` (partial `v0.2.4` #47) | `2e6f892246e3ffbf...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000872/REPORT.enc.json) |
| [`BBH-2026-3-000873`](../../../findings/BBH-2026-3-000873/REPORT.md) | `S3` Low | `fixed` (`v0.2.4` #46) | `fb3837f91883965d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000873/REPORT.enc.json) |
| [`BBH-2026-3-000874`](../../../findings/BBH-2026-3-000874/REPORT.md) | `S3` Low | `fixed` (`v0.2.4` #47) | `9cb562b00f450156...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000874/REPORT.enc.json) |
| [`BBH-2026-3-000875`](../../../findings/BBH-2026-3-000875/REPORT.md) | `S3` Low | `fixed` (`v0.2.4` #47) | `6b191c6a3893ee4e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000875/REPORT.enc.json) |
| [`BBH-2026-4-000876`](../../../findings/BBH-2026-4-000876/REPORT.md) | `S4` Info | `acknowledged` | `54fcfeb33171304c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000876/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id CANARY-2026 --key-hex <256-hex-char-CANARY-2026-key> --write
```

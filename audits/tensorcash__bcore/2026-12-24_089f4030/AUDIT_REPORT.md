# tensorcash/bcore — Sealed Proof-of-Audit Index (`TSC-2026`)

> **Time-Locked Proof-of-Audit (15-Day Embargo Until `2027-01-08`)**: Purely defensive 8-layer (`L1`–`L8`) white-box security & Lean 4.37.1 PoW/VDF soundness audit of `tensorcash/bcore` (`public/v1.2.7rc1`, pinned commit `089f4030e11bc1b44fa3f09066f49ced2d7828df`, cross-verified against `v1.2.6i` `33e60abf03` and companion repositories; 5 offline C++/Go/Python unit-test suites and 13 Lean 4.37.1 theorems passed). All **30 verified findings** (`9 S0`, `13 S1`, `7 S2`, `1 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`TSC-2026`** (fingerprint `SHA-256`: `6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [tensorcash/bcore](https://git.tensorcash.org/tensorcash/bcore) |
| **Pinned Commit** | `089f4030e11bc1b44fa3f09066f49ced2d7828df` (`public/v1.2.7rc1`) |
| **Protocol Architecture** | AI Proof-of-Inference & VDF PoW L1 (Llama/vLLM PoI + Wesolowski VDF / Staged ASERT / ML-DSA Witness v2 / Groth16 KYC Assets, C++/Go/Python) |
| **Audit Date** | `2026-12-24` |
| **Disclosure Channel** | Private security email disclosure (per SECURITY.md) |
| **Embargo Window** | 15 days — Encrypted (`TSC-2026`), scheduled unlock **`2027-01-08`** |
| **Upstream Status** | **All 30/30 Acknowledged** via private security email on `2026-12-24` (internal review in progress) |
| **Total Verified Findings** | **30** (`9 S0` · `13 S1` · `7 S2` · `1 S3` — **all sealed**) |

## Sealed Findings Index (`TSC-2026` · Unlockable `2027-01-08`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-0-000936`](../../../findings/BBH-2026-0-000936/REPORT.md) | `S0` Critical | `acknowledged` | `cb814a19d9f3d757...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000936/REPORT.enc.json) |
| [`BBH-2026-0-000937`](../../../findings/BBH-2026-0-000937/REPORT.md) | `S0` Critical | `acknowledged` | `bad435f2cb11ca97...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000937/REPORT.enc.json) |
| [`BBH-2026-0-000938`](../../../findings/BBH-2026-0-000938/REPORT.md) | `S0` Critical | `acknowledged` | `29de199ae833aed4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000938/REPORT.enc.json) |
| [`BBH-2026-0-000939`](../../../findings/BBH-2026-0-000939/REPORT.md) | `S0` Critical | `acknowledged` | `a3d93508ecc5154b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000939/REPORT.enc.json) |
| [`BBH-2026-0-000940`](../../../findings/BBH-2026-0-000940/REPORT.md) | `S0` Critical | `acknowledged` | `e2bf253195269229...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000940/REPORT.enc.json) |
| [`BBH-2026-0-000941`](../../../findings/BBH-2026-0-000941/REPORT.md) | `S0` Critical | `acknowledged` | `23806eccd28d233d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000941/REPORT.enc.json) |
| [`BBH-2026-0-000942`](../../../findings/BBH-2026-0-000942/REPORT.md) | `S0` Critical | `acknowledged` | `f1637fc0dc4be24e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000942/REPORT.enc.json) |
| [`BBH-2026-0-000943`](../../../findings/BBH-2026-0-000943/REPORT.md) | `S0` Critical | `acknowledged` | `5b5fda0594908bc1...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000943/REPORT.enc.json) |
| [`BBH-2026-0-000944`](../../../findings/BBH-2026-0-000944/REPORT.md) | `S0` Critical | `acknowledged` | `34803cd2f8d394fd...` | [`REPORT.enc.json`](../../../findings/BBH-2026-0-000944/REPORT.enc.json) |
| [`BBH-2026-1-000945`](../../../findings/BBH-2026-1-000945/REPORT.md) | `S1` High | `acknowledged` | `ba1becac93931ac6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000945/REPORT.enc.json) |
| [`BBH-2026-1-000946`](../../../findings/BBH-2026-1-000946/REPORT.md) | `S1` High | `acknowledged` | `2b3cc65554b141d0...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000946/REPORT.enc.json) |
| [`BBH-2026-1-000947`](../../../findings/BBH-2026-1-000947/REPORT.md) | `S1` High | `acknowledged` | `1cbadd73c585e617...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000947/REPORT.enc.json) |
| [`BBH-2026-1-000948`](../../../findings/BBH-2026-1-000948/REPORT.md) | `S1` High | `acknowledged` | `f368f5d32307b9b9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000948/REPORT.enc.json) |
| [`BBH-2026-1-000949`](../../../findings/BBH-2026-1-000949/REPORT.md) | `S1` High | `acknowledged` | `dd8f8ac0d44b4fa2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000949/REPORT.enc.json) |
| [`BBH-2026-1-000950`](../../../findings/BBH-2026-1-000950/REPORT.md) | `S1` High | `acknowledged` | `56083c6923b74a9d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000950/REPORT.enc.json) |
| [`BBH-2026-1-000951`](../../../findings/BBH-2026-1-000951/REPORT.md) | `S1` High | `acknowledged` | `420bc087052a98b2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000951/REPORT.enc.json) |
| [`BBH-2026-1-000952`](../../../findings/BBH-2026-1-000952/REPORT.md) | `S1` High | `acknowledged` | `8f158346fca256e2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000952/REPORT.enc.json) |
| [`BBH-2026-1-000953`](../../../findings/BBH-2026-1-000953/REPORT.md) | `S1` High | `acknowledged` | `3b2b139da9d04ba2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000953/REPORT.enc.json) |
| [`BBH-2026-1-000954`](../../../findings/BBH-2026-1-000954/REPORT.md) | `S1` High | `acknowledged` | `5b1e1d6847fecd9b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000954/REPORT.enc.json) |
| [`BBH-2026-1-000955`](../../../findings/BBH-2026-1-000955/REPORT.md) | `S1` High | `acknowledged` | `8568d7892d797ed4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000955/REPORT.enc.json) |
| [`BBH-2026-1-000956`](../../../findings/BBH-2026-1-000956/REPORT.md) | `S1` High | `acknowledged` | `347f093c1819120b...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000956/REPORT.enc.json) |
| [`BBH-2026-1-000957`](../../../findings/BBH-2026-1-000957/REPORT.md) | `S1` High | `acknowledged` | `b5efe9c3aa6c8f4f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000957/REPORT.enc.json) |
| [`BBH-2026-2-000958`](../../../findings/BBH-2026-2-000958/REPORT.md) | `S2` Medium | `acknowledged` | `feab924ff2f7ecb8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000958/REPORT.enc.json) |
| [`BBH-2026-2-000959`](../../../findings/BBH-2026-2-000959/REPORT.md) | `S2` Medium | `acknowledged` | `43a69f06042abb88...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000959/REPORT.enc.json) |
| [`BBH-2026-2-000960`](../../../findings/BBH-2026-2-000960/REPORT.md) | `S2` Medium | `acknowledged` | `226d476ddb40e132...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000960/REPORT.enc.json) |
| [`BBH-2026-2-000961`](../../../findings/BBH-2026-2-000961/REPORT.md) | `S2` Medium | `acknowledged` | `02d617794b8d238c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000961/REPORT.enc.json) |
| [`BBH-2026-2-000962`](../../../findings/BBH-2026-2-000962/REPORT.md) | `S2` Medium | `acknowledged` | `32e0f27d0ee739f9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000962/REPORT.enc.json) |
| [`BBH-2026-2-000963`](../../../findings/BBH-2026-2-000963/REPORT.md) | `S2` Medium | `acknowledged` | `2b3b9a9db3108a38...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000963/REPORT.enc.json) |
| [`BBH-2026-2-000964`](../../../findings/BBH-2026-2-000964/REPORT.md) | `S2` Medium | `acknowledged` | `4168dde18fc69c1e...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000964/REPORT.enc.json) |
| [`BBH-2026-3-000965`](../../../findings/BBH-2026-3-000965/REPORT.md) | `S3` Low | `acknowledged` | `09a718ef9e5c8726...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000965/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```

# category-labs/monad-bft — Sealed Proof-of-Audit Index (`MON-2026`)

> **Time-Locked Proof-of-Audit (6-Month Embargo Until `2027-06-23`)**: Purely defensive white-box security audit of `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, pinned commit `50fa9b49bccb5a8612db8e42bd8bb52f1919353b`). All **27 verified findings** (`0 S0`, `4 S1`, `8 S2`, `12 S3`, `3 S4`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`MON-2026`** (fingerprint `SHA-256`: `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Protocol Architecture** | Parallel EVM L1 PoS (MonadBFT / RaptorCast / MonadDB C++, Rust & C++) |
| **Audit Date** | `2026-12-22` (verified `2026-12-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Embargo Window** | 6 months — Encrypted (`MON-2026`), scheduled unlock **`2027-06-23`** |
| **Total Verified Findings** | **27** (`0 S0` · `4 S1` · `8 S2` · `12 S3` · `3 S4` — **all sealed**) |

## Sealed Findings Index (`MON-2026` · Unlockable `2027-06-23`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-000560`](../../../findings/BBH-2026-1-000560/REPORT.md) | `S1` High | `reported_private` | `05aef9fecd9d4bb4...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000560/REPORT.enc.json) |
| [`BBH-2026-1-000561`](../../../findings/BBH-2026-1-000561/REPORT.md) | `S1` High | `reported_private` | `a181f8347c3984ca...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000561/REPORT.enc.json) |
| [`BBH-2026-1-000562`](../../../findings/BBH-2026-1-000562/REPORT.md) | `S1` High | `reported_private` | `96c693f75d07fe48...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000562/REPORT.enc.json) |
| [`BBH-2026-1-000563`](../../../findings/BBH-2026-1-000563/REPORT.md) | `S1` High | `reported_private` | `46a7984393efd139...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-000563/REPORT.enc.json) |
| [`BBH-2026-2-000564`](../../../findings/BBH-2026-2-000564/REPORT.md) | `S2` Medium | `reported_private` | `e714516211610f26...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000564/REPORT.enc.json) |
| [`BBH-2026-2-000565`](../../../findings/BBH-2026-2-000565/REPORT.md) | `S2` Medium | `reported_private` | `671cf11c1134076a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000565/REPORT.enc.json) |
| [`BBH-2026-2-000566`](../../../findings/BBH-2026-2-000566/REPORT.md) | `S2` Medium | `reported_private` | `e316119b2311b47c...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000566/REPORT.enc.json) |
| [`BBH-2026-2-000567`](../../../findings/BBH-2026-2-000567/REPORT.md) | `S2` Medium | `reported_private` | `82d71959adbbb3db...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000567/REPORT.enc.json) |
| [`BBH-2026-2-000568`](../../../findings/BBH-2026-2-000568/REPORT.md) | `S2` Medium | `reported_private` | `488f9770735b2688...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000568/REPORT.enc.json) |
| [`BBH-2026-2-000569`](../../../findings/BBH-2026-2-000569/REPORT.md) | `S2` Medium | `reported_private` | `111e98aa02b3328a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000569/REPORT.enc.json) |
| [`BBH-2026-2-000570`](../../../findings/BBH-2026-2-000570/REPORT.md) | `S2` Medium | `reported_private` | `e027b0435e4ccd1a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000570/REPORT.enc.json) |
| [`BBH-2026-2-000571`](../../../findings/BBH-2026-2-000571/REPORT.md) | `S2` Medium | `reported_private` | `8338b832167afb6a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-2-000571/REPORT.enc.json) |
| [`BBH-2026-3-000572`](../../../findings/BBH-2026-3-000572/REPORT.md) | `S3` Low | `reported_private` | `9ade3c577ccdc173...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000572/REPORT.enc.json) |
| [`BBH-2026-3-000573`](../../../findings/BBH-2026-3-000573/REPORT.md) | `S3` Low | `reported_private` | `76cf1f52e70d5a54...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000573/REPORT.enc.json) |
| [`BBH-2026-3-000574`](../../../findings/BBH-2026-3-000574/REPORT.md) | `S3` Low | `reported_private` | `76ddaaf23002875f...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000574/REPORT.enc.json) |
| [`BBH-2026-3-000575`](../../../findings/BBH-2026-3-000575/REPORT.md) | `S3` Low | `reported_private` | `303c92bf08c32eaf...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000575/REPORT.enc.json) |
| [`BBH-2026-3-000576`](../../../findings/BBH-2026-3-000576/REPORT.md) | `S3` Low | `reported_private` | `acd36c1c93ab0759...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000576/REPORT.enc.json) |
| [`BBH-2026-3-000577`](../../../findings/BBH-2026-3-000577/REPORT.md) | `S3` Low | `reported_private` | `ec340d0f04461ae5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000577/REPORT.enc.json) |
| [`BBH-2026-3-000578`](../../../findings/BBH-2026-3-000578/REPORT.md) | `S3` Low | `reported_private` | `190bf74b67fe7b8d...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000578/REPORT.enc.json) |
| [`BBH-2026-3-000579`](../../../findings/BBH-2026-3-000579/REPORT.md) | `S3` Low | `reported_private` | `57a089b66a043b13...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000579/REPORT.enc.json) |
| [`BBH-2026-3-000580`](../../../findings/BBH-2026-3-000580/REPORT.md) | `S3` Low | `reported_private` | `197298bf6b556ce5...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000580/REPORT.enc.json) |
| [`BBH-2026-3-000581`](../../../findings/BBH-2026-3-000581/REPORT.md) | `S3` Low | `reported_private` | `e165464affe7e164...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000581/REPORT.enc.json) |
| [`BBH-2026-3-000582`](../../../findings/BBH-2026-3-000582/REPORT.md) | `S3` Low | `reported_private` | `dea94020562adaa6...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000582/REPORT.enc.json) |
| [`BBH-2026-3-000583`](../../../findings/BBH-2026-3-000583/REPORT.md) | `S3` Low | `reported_private` | `bced851f93f9e328...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-000583/REPORT.enc.json) |
| [`BBH-2026-4-000584`](../../../findings/BBH-2026-4-000584/REPORT.md) | `S4` Info | `reported_private` | `b5400fc508a2a7a8...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000584/REPORT.enc.json) |
| [`BBH-2026-4-000585`](../../../findings/BBH-2026-4-000585/REPORT.md) | `S4` Info | `reported_private` | `25d4300f1785c85a...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000585/REPORT.enc.json) |
| [`BBH-2026-4-000586`](../../../findings/BBH-2026-4-000586/REPORT.md) | `S4` Info | `reported_private` | `8d213e88d9e09955...` | [`REPORT.enc.json`](../../../findings/BBH-2026-4-000586/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```

# shaicoin/shaicoin — Sealed Proof-of-Audit Index (`SHAI-2027`)

> **Time-Locked Proof-of-Audit (15-Day Embargo Until `2027-01-17`)**: Purely defensive 8-layer (`L1`–`L8`: `L1`–`L6` active including L4 Lean 4.37.1 formal verification; `L7` & `L8` N/A) white-box security audit of `shaicoin/shaicoin` (`master (RandomX-v2)` @ `08797d2a17cc7e4123bd59a1a1598d44a441726e`; all 13/13 native Boost `test_shaicoin` verification tests, AddressSanitizer checks, and Lean 4.37.1 formal proofs passed with `exit 0`, `0 sorry`, `0 admit`, `0 custom axioms`). All **13 verified findings** (`2 S0` · `6 S1` · `4 S2` · `1 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`SHAI-2027`** (fingerprint `SHA-256`: `7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [shaicoin/shaicoin](https://github.com/shaicoin/shaicoin) |
| **Pinned Commit** | `08797d2a17cc7e4123bd59a1a1598d44a441726e` (`master (RandomX-v2)`) |
| **Protocol Architecture** | Dual-Era UTXO PoW L1 (Legacy ShaiHive Hamiltonian-Cycle V1-V6 -> Post-Fork RandomX-v2 / DiffRebound / ShaicoinExtPayload, C++20) |
| **Audit Date** | `2027-01-02` |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is disabled on `shaicoin/shaicoin`) |
| **Embargo Window** | 15 days — Encrypted (`SHAI-2027`), scheduled unlock **`2027-01-17`** (extendable case-by-case) |
| **L4 Lean 4 Verification** | `Machine-Checked (Lean 4.37.1, exit 0, 0 sorry, 0 custom axioms — details sealed)` |
| **Total Verified Findings** | **13** (`2 S0` · `6 S1` · `4 S2` · `1 S3` — **all sealed**) |

## Sealed Findings Index (`SHAI-2027` · Unlockable `2027-01-17`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2027-0-001189`](../../../findings/BBH-2027-0-001189/REPORT.md) | `S0` Critical | `verified` | `ba9d4355c123924f...` | [`REPORT.enc.json`](../../../findings/BBH-2027-0-001189/REPORT.enc.json) |
| [`BBH-2027-0-001190`](../../../findings/BBH-2027-0-001190/REPORT.md) | `S0` Critical | `verified` | `845c7374bcd96f17...` | [`REPORT.enc.json`](../../../findings/BBH-2027-0-001190/REPORT.enc.json) |
| [`BBH-2027-1-001191`](../../../findings/BBH-2027-1-001191/REPORT.md) | `S1` High | `verified` | `2eb5b9f25a94d42f...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001191/REPORT.enc.json) |
| [`BBH-2027-1-001192`](../../../findings/BBH-2027-1-001192/REPORT.md) | `S1` High | `verified` | `2107e2eb6d340e09...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001192/REPORT.enc.json) |
| [`BBH-2027-1-001193`](../../../findings/BBH-2027-1-001193/REPORT.md) | `S1` High | `verified` | `79d631edc1a9708d...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001193/REPORT.enc.json) |
| [`BBH-2027-1-001194`](../../../findings/BBH-2027-1-001194/REPORT.md) | `S1` High | `verified` | `90cd2fd4d751b015...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001194/REPORT.enc.json) |
| [`BBH-2027-1-001195`](../../../findings/BBH-2027-1-001195/REPORT.md) | `S1` High | `verified` | `94f421defc9ec35b...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001195/REPORT.enc.json) |
| [`BBH-2027-1-001196`](../../../findings/BBH-2027-1-001196/REPORT.md) | `S1` High | `verified` | `6e094160cc4ac10d...` | [`REPORT.enc.json`](../../../findings/BBH-2027-1-001196/REPORT.enc.json) |
| [`BBH-2027-2-001197`](../../../findings/BBH-2027-2-001197/REPORT.md) | `S2` Medium | `verified` | `3a94b9947a88cff5...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001197/REPORT.enc.json) |
| [`BBH-2027-2-001198`](../../../findings/BBH-2027-2-001198/REPORT.md) | `S2` Medium | `verified` | `ab6fc7f3d694ebf9...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001198/REPORT.enc.json) |
| [`BBH-2027-2-001199`](../../../findings/BBH-2027-2-001199/REPORT.md) | `S2` Medium | `verified` | `95c5d81f4e93828c...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001199/REPORT.enc.json) |
| [`BBH-2027-2-001200`](../../../findings/BBH-2027-2-001200/REPORT.md) | `S2` Medium | `verified` | `d4f596efe979b47f...` | [`REPORT.enc.json`](../../../findings/BBH-2027-2-001200/REPORT.enc.json) |
| [`BBH-2027-3-001201`](../../../findings/BBH-2027-3-001201/REPORT.md) | `S3` Low | `verified` | `a67840616305bed1...` | [`REPORT.enc.json`](../../../findings/BBH-2027-3-001201/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```

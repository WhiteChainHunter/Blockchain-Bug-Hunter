# [BBH-2026-4-000753] S4 Info — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000753` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `711fa2b6c9fe06f1a22600c453756de7a032885c6b18342fe6dce014460d50cc` |
| **Plaintext Size** | `1313` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000753",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1313,
  "plaintext_sha256": "711fa2b6c9fe06f1a22600c453756de7a032885c6b18342fe6dce014460d50cc",
  "salt_hex": "61bf6276ebf3183beab732782c4db584b2d0efc65a3e7f679aa94ff06dfb5bda",
  "nonce_hex": "ba0b6456036bb49af98ad8d8",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000753|2027-01-07T00:00:00Z|711fa2b6c9fe06f1a22600c453756de7a032885c6b18342fe6dce014460d50cc",
  "ciphertext_b64": "59bL/5SpkTQZQ2KajWCuETBaDKZncAhiplsT4JxTHIF48OVMen+E1bloYzOavxjFRfXOOfRWrKOKkrLfpGMJM3cvr6yVUaPGf0aayA09K7BHx20LT8EshoSLKiYBCeiRhGN+KTOF6hZOSq3LrTAF6GPjPCXcSecB8Mwh39sws6TvOkPbxINb6ddfW/M94c03YHb8gKOENu5bebEfRY0ZCK5ifFVVjqv3vbSD0Ga53DeieVpqm1Q2xbq1ep1e7i8gUJSYk6NIIPfvd72x5R93dJk5iNK/b8sxzHtpS7d6W8hfsqWMT4bP51WytE6wO+upa8kstUprn2XEYtG8mdCGbJdf7flX/woWkIrJMECWldleXsX1zNYtJCynL+lCD1cZu81m/ka2AYK8QZM0RDJDm9osXOzU2YjGNxVdo47z3N68qmTtKOxm4HzrzKKP/xmdSWqxA2KkezgXRHdq49lIqjqul3xGQQqCosd8q53K6cw5wuBxL7QfUXItCkkQgzEKD0g266HHNrRAV+I54Bt9lrSyafasAlaQaNvM4YkWuyKkYNVeIQ6zpKvKHgVY0GoKD4ZlxdmkwHLO7blJIQkLArB3DiJeh8lFiSHAM//FhTciR33QjQ0SaP7V4+2D6QWHafTQhj2YUKlMrbcDWdxT7Ir3l/XzqKR0UsUyuxQvb3kePn+d91//iiaLgozt5NGe0B80Eg1hsTmd2rt9gD/aKs5LLYm5+hwVJ69woSlitVwAKu1MDjKtrGXPLo+PLOPu9o9PNwxPpDzIpZ9J3umufwPd7/nep96KR6I/gR4DDFbg7t4Qf7Gn/xeNF5O9WVze7L3YPaQLu4jGhwiu4s2B8s4zuHlzcNIL9ZyvONg3rxY/OQYYXr3dqCo62QXajYuZFVNzr658KyV6PexWD6SDCoq6b+wlYYChNWi7oI1XOQ3JxZ1csGL4yxQH2oiMfr7qlDAmeEw0KaDF50Mp8C9NYis0hGxcfLYeFfm+O8jXyBAo+RCi1FRrci4swTMUeZagQJrnP/MDY+355jyQxdznw9rKSRf/g2xAC3p52kwnRCD1skWPbVJVqBkDffQ6fPnBFvcHPBVAF6FX57yjMlu039IB3j6eavY1GwIjFCufO/BBrlDj0amUCcDcMYni5AjYKR/ZCE7fN32ix4mysHIoTBBdOqRMlN4YOnFo+9zB1ChXyyTPivZp4CwLfhHBAFBMtTk49Qw1FQEh6k3KMI4CgbkbXEPZimPLFwL/+nCRcLil2yR180Nof3IWTVHe2UIvmwRAKe6SjqBirVeUTscY+S4412UsMVi/WbfGmgHaisqZPFAQMz73HlsqSqYKZXtkLJ6b2EVJADlIRERPQmtf4B4SlViSMK8RMa4CQCe1YXutqhRn1kQzgPy7GPgqYhWFuquZfw3ZYrkUds9p2AZ77uhhMk90vNftCK4XJPKbjRkJt94VwbFeVx468q0gHK2lq7+GyvC8qsjK6KbSMyT9thLwaJsVHEQSL2BiP3/JDRPNG2t1U30vvWXFRkeoU0t+pRzOI02dDInPVLkeDEo1J2HATXvbl8OqK/zBcecglDakIJ5rnU2G0M4Os+u79jxZzrk+Sby6dfgOsdqUD8ngkX7HP9CWdOZCrR116q6nvpSKhFr3WXLKf4V/UEWtHXY0ojG6M47IkGEv64mghqaRPXSUsErs1Bi2UCIg4LqppGet2FrlxfX0ct0qYRyXT6eqNa2EXq0971e/2BLNlH5ESmRBuGQ648P2qQVcCiezffz/"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000753 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```

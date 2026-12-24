# [BBH-2026-2-000960] S2 Medium — Sealed (`TSC-2026` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tensorcash/bcore` (`public/v1.2.7rc1`, commit `089f4030`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-08** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000960` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [tensorcash/bcore](https://git.tensorcash.org/tensorcash/bcore) |
| **Pinned Commit** | `089f4030e11bc1b44fa3f09066f49ced2d7828df` (`public/v1.2.7rc1`) |
| **Embargo Window** | 15 days (Sealed `2026-12-24T03:39:51Z` -> Scheduled Unlock `2027-01-08`) |
| **Disclosure Channel** | Coordinated private disclosure (channel request pending) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `226d476ddb40e132d331b084892f3312af3d84bdb39cfa525aa454be47543edd` |
| **Plaintext Size** | `2096` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000960",
  "key_id": "TSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6d7b9debd5369745255b22ff62c2b8dcc7220bbdb7ed24c91ece517ad84d2a5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T03:39:51Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2096,
  "plaintext_sha256": "226d476ddb40e132d331b084892f3312af3d84bdb39cfa525aa454be47543edd",
  "salt_hex": "b58059d1b78d2387b0e4f91260ff20655ecbe75ca5955ee87566d6452626204c",
  "nonce_hex": "38603988ab377200113b57bc",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000960|2027-01-08T00:00:00Z|226d476ddb40e132d331b084892f3312af3d84bdb39cfa525aa454be47543edd",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000960 --key-hex <256-hex-char-TSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TSC-2026 --key-hex <256-hex-char-TSC-2026-key> --write
```

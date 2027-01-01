# [BBH-2027-2-001182] S2 Medium — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001182` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [btxchain/btx](https://github.com/btxchain/btx) |
| **Pinned Commit** | `e03d47993a3b3e38a37db5a40d70c6adff0cb41a` (`v0.34.20`) |
| **Embargo Window** | 7 days (Sealed `2027-01-01T14:55:43Z` -> Scheduled Unlock `2027-01-08`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (delivered `2027-01-01`; Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BTX-2027` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `fba4dbdec6b169493b7fbae8a1c8b951e129bc702bc5c5aad586fa0400140ca7` |
| **Plaintext Size** | `2670` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001182",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2670,
  "plaintext_sha256": "fba4dbdec6b169493b7fbae8a1c8b951e129bc702bc5c5aad586fa0400140ca7",
  "salt_hex": "56de25a1441f668650a2774bf3c3079dbd84eb2bd93389e8bc689eebf1b7c462",
  "nonce_hex": "86977f145783d1d186031f13",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001182|2027-01-08T00:00:00Z|fba4dbdec6b169493b7fbae8a1c8b951e129bc702bc5c5aad586fa0400140ca7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001182 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```

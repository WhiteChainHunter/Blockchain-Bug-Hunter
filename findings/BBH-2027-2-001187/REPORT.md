# [BBH-2027-2-001187] S2 Medium — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001187` |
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
| **Plaintext Commitment (`SHA-256`)** | `1118dd12c53f1aa560298898cd08a64ee4867a81f5214043f8b682785ad54d97` |
| **Plaintext Size** | `5233` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001187",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 5233,
  "plaintext_sha256": "1118dd12c53f1aa560298898cd08a64ee4867a81f5214043f8b682785ad54d97",
  "salt_hex": "e634cf1b09b55b152a0b4ae4b80a08ca475507a1f17a9e6f67f7910d9e85864e",
  "nonce_hex": "b9ff2e9c1c9c921477c31688",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001187|2027-01-08T00:00:00Z|1118dd12c53f1aa560298898cd08a64ee4867a81f5214043f8b682785ad54d97",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001187 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```

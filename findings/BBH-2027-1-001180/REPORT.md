# [BBH-2027-1-001180] S1 High — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001180` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `eac33330731896fa14855f60db17bc12e3b930d0bbd1792938d9fc7aa745bd97` |
| **Plaintext Size** | `2637` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001180",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2637,
  "plaintext_sha256": "eac33330731896fa14855f60db17bc12e3b930d0bbd1792938d9fc7aa745bd97",
  "salt_hex": "7f60bf610bab68423530e68623733012ec7815fc2f045f8188f9e831bc617138",
  "nonce_hex": "9096ea1e98b4d4d876ddb05d",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001180|2027-01-08T00:00:00Z|eac33330731896fa14855f60db17bc12e3b930d0bbd1792938d9fc7aa745bd97",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001180 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```

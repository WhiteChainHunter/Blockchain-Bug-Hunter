# [BBH-2027-2-001183] S2 Medium — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001183` |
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
| **Plaintext Commitment (`SHA-256`)** | `3d4a49509e726b5fbf0e63126ae223bc1884d426564230cc721fb18f06e2c8d7` |
| **Plaintext Size** | `3462` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001183",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3462,
  "plaintext_sha256": "3d4a49509e726b5fbf0e63126ae223bc1884d426564230cc721fb18f06e2c8d7",
  "salt_hex": "c442d77de3c9aa3601931279f5ea5f1e6dfffaaa6416263d013b18f404f89e7c",
  "nonce_hex": "9f65c9bd731fb1a04c96b2a1",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001183|2027-01-08T00:00:00Z|3d4a49509e726b5fbf0e63126ae223bc1884d426564230cc721fb18f06e2c8d7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001183 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```

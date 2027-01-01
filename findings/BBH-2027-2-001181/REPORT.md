# [BBH-2027-2-001181] S2 Medium — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001181` |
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
| **Plaintext Commitment (`SHA-256`)** | `5f1a270a4e49b29e2e697a40449135184b3fcebec476779401d82ce64c6ea0e6` |
| **Plaintext Size** | `3728` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001181",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3728,
  "plaintext_sha256": "5f1a270a4e49b29e2e697a40449135184b3fcebec476779401d82ce64c6ea0e6",
  "salt_hex": "e98f648b72aef83683080502e25a22bb39a4717197bcf2af1b26c50cb12a0c9e",
  "nonce_hex": "2f14ee14fef9aba74d941820",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001181|2027-01-08T00:00:00Z|5f1a270a4e49b29e2e697a40449135184b3fcebec476779401d82ce64c6ea0e6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001181 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```

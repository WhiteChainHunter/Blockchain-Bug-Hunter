# [BBH-2027-1-001177] S1 High — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001177` |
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
| **Plaintext Commitment (`SHA-256`)** | `ec65ae4dcf43546cea849536ff2ee8b0d70a6339d84d9a1554be3fcf2cde695a` |
| **Plaintext Size** | `3721` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001177",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3721,
  "plaintext_sha256": "ec65ae4dcf43546cea849536ff2ee8b0d70a6339d84d9a1554be3fcf2cde695a",
  "salt_hex": "93aea175a4eb3c240a8b1e03b556bb1c3c85120375ea00b7137496c1df369d7e",
  "nonce_hex": "a14f53648123fa892f1861a5",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001177|2027-01-08T00:00:00Z|ec65ae4dcf43546cea849536ff2ee8b0d70a6339d84d9a1554be3fcf2cde695a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001177 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```

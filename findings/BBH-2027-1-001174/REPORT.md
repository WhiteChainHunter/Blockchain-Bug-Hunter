# [BBH-2027-1-001174] S1 High — Sealed (`BTX-2027` · Embargo Until 2027-01-08)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `btxchain/btx` (`v0.34.20`, commit `e03d4799`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-08** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001174` |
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
| **Plaintext Commitment (`SHA-256`)** | `35ffc460220721efa5a7cbfa01a23ea9030f4b4e56921dd0a9498c78243e0a0d` |
| **Plaintext Size** | `3988` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001174",
  "key_id": "BTX-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "4d722ad477f467a2038dd277367f26f5ce5a7208c33aea69907d48b556f9f035",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-01T14:55:43Z",
  "unlock_after": "2027-01-08T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3988,
  "plaintext_sha256": "35ffc460220721efa5a7cbfa01a23ea9030f4b4e56921dd0a9498c78243e0a0d",
  "salt_hex": "850062d1f55b354f5394890d51c6f4c739cde2867ff77533dd9f016195ebadfd",
  "nonce_hex": "1cbd11faae30a8a58c5869ef",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001174|2027-01-08T00:00:00Z|35ffc460220721efa5a7cbfa01a23ea9030f4b4e56921dd0a9498c78243e0a0d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-08

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001174 --key-hex <256-hex-char-BTX-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id BTX-2027 --key-hex <256-hex-char-BTX-2027-key> --write
```

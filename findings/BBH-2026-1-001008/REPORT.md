# [BBH-2026-1-001008] S1 High — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001008` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `16956abf9bc64cf92076b52db773c40bcb99b13ab32ad3731cf30960a53405e2` |
| **Plaintext Size** | `1771` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001008",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1771,
  "plaintext_sha256": "16956abf9bc64cf92076b52db773c40bcb99b13ab32ad3731cf30960a53405e2",
  "salt_hex": "d88263133bf83a77e219f0909c03c3fe743ea43914dc3fa53f28f6564b2b0419",
  "nonce_hex": "f203757ee4a849bc94b15562",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001008|2027-01-24T00:00:00Z|16956abf9bc64cf92076b52db773c40bcb99b13ab32ad3731cf30960a53405e2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001008 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```

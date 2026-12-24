# [BBH-2026-1-001010] S1 High — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001010` |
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
| **Plaintext Commitment (`SHA-256`)** | `af3575ab5fdf4211ded6a8fdb333b89686d62e9a97c928cb5121b7d557bbfeee` |
| **Plaintext Size** | `1724` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001010",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1724,
  "plaintext_sha256": "af3575ab5fdf4211ded6a8fdb333b89686d62e9a97c928cb5121b7d557bbfeee",
  "salt_hex": "b07cd77487d2ee49ec20179a1328c4dc4981156164f048a44c432e3dc5cd4883",
  "nonce_hex": "cc83c7aaa58a61060374fd23",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001010|2027-01-24T00:00:00Z|af3575ab5fdf4211ded6a8fdb333b89686d62e9a97c928cb5121b7d557bbfeee",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001010 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```

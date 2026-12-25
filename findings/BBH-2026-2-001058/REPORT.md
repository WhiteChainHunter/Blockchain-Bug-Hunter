# [BBH-2026-2-001058] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001058` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [zecnero/zecnerod](https://gitlab.com/zecnero/zecnerod) |
| **Pinned Commit** | `555283537f451f742ba244f65ff5292735c238c2` (`mainnet-v1.0.2`) |
| **Embargo Window** | 7 days (Sealed `2026-12-25T04:37:20Z` -> Scheduled Unlock `2027-01-01`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md security email |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ZMR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `8726084f357368cb166940e75999a1b3746caad8efa31e1a72e2c3b6c3ada12f` |
| **Plaintext Size** | `1887` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001058",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:20Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1887,
  "plaintext_sha256": "8726084f357368cb166940e75999a1b3746caad8efa31e1a72e2c3b6c3ada12f",
  "salt_hex": "05fd0fcd36f035fe95aa6a60354a3493472188a8bef2bdaf1731f0c53c7edbaf",
  "nonce_hex": "780036039374fe7d4c939a89",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001058|2027-01-01T00:00:00Z|8726084f357368cb166940e75999a1b3746caad8efa31e1a72e2c3b6c3ada12f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001058 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

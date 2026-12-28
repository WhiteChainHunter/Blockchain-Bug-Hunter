# [BBH-2026-2-001058] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001058` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [zecnero/zecnerod](https://gitlab.com/zecnero/zecnerod) |
| **Pinned Commit** | `555283537f451f742ba244f65ff5292735c238c2` (`mainnet-v1.0.2`) |
| **Embargo Window** | 21 days (extended by maintainer request; Sealed `2026-12-28T02:58:38Z` -> Scheduled Unlock `2027-01-15`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md security email |
| **Current Status** | `acknowledged` |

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
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 1887,
  "plaintext_sha256": "8726084f357368cb166940e75999a1b3746caad8efa31e1a72e2c3b6c3ada12f",
  "salt_hex": "6c0328e826b373b31be5deecadc27959ae37ccd1195d1d0a3af94dba46e6fc66",
  "nonce_hex": "bc4c86b1cb39895535ce7183",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001058|2027-01-15T00:00:00Z|8726084f357368cb166940e75999a1b3746caad8efa31e1a72e2c3b6c3ada12f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001058 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

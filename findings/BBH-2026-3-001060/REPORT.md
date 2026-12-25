# [BBH-2026-3-001060] S3 Low — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001060` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `66a4cdf1f608b2efbbad49cb02b932342e11b0e7ce9941326835cabcab8dd09d` |
| **Plaintext Size** | `1557` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001060",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:20Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1557,
  "plaintext_sha256": "66a4cdf1f608b2efbbad49cb02b932342e11b0e7ce9941326835cabcab8dd09d",
  "salt_hex": "3d5792e8502dca705b3412a5f7d9d0714546d00339fcd16ef81c13f37d9d9e3f",
  "nonce_hex": "8cb9af3b8c08e262c9fdda31",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001060|2027-01-01T00:00:00Z|66a4cdf1f608b2efbbad49cb02b932342e11b0e7ce9941326835cabcab8dd09d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001060 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

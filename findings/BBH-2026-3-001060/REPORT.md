# [BBH-2026-3-001060] S3 Low — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001060` |
| **Severity** | `S3` — **Low** |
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
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 1557,
  "plaintext_sha256": "66a4cdf1f608b2efbbad49cb02b932342e11b0e7ce9941326835cabcab8dd09d",
  "salt_hex": "f8b3373298408d2aa4f54b70c8e1cccf0d51f229cf083c61ea8ee583ecf0e57a",
  "nonce_hex": "e44c545ecd0e1c30522e8244",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001060|2027-01-15T00:00:00Z|66a4cdf1f608b2efbbad49cb02b932342e11b0e7ce9941326835cabcab8dd09d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001060 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

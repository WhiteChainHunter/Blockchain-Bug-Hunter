# [BBH-2026-1-001050] S1 High — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001050` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `4e9eeacbcb40d4a1123ad3340e8401e75b1234b4a626c0682e90d8fd9c4014f7` |
| **Plaintext Size** | `2052` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001050",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 2052,
  "plaintext_sha256": "4e9eeacbcb40d4a1123ad3340e8401e75b1234b4a626c0682e90d8fd9c4014f7",
  "salt_hex": "4bfde921bc0f6db4ccc20af1991cb0997eb529f66306bc96b0f3f580e9a25b57",
  "nonce_hex": "1c3f8ee700a91bc469363b2a",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001050|2027-01-15T00:00:00Z|4e9eeacbcb40d4a1123ad3340e8401e75b1234b4a626c0682e90d8fd9c4014f7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001050 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

# [BBH-2026-1-001048] S1 High — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001048` |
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
| **Plaintext Commitment (`SHA-256`)** | `90d7a2c591d2ba7a3997c98507f38654767092efdb12dd046608ec3e181a09de` |
| **Plaintext Size** | `2821` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001048",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 2821,
  "plaintext_sha256": "90d7a2c591d2ba7a3997c98507f38654767092efdb12dd046608ec3e181a09de",
  "salt_hex": "83c7d1679b5ed9a76f8bfeb70950e0287abd37d9c5f02060445a4c4151156fc7",
  "nonce_hex": "2fb6132b2fd8c2536a559b9a",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001048|2027-01-15T00:00:00Z|90d7a2c591d2ba7a3997c98507f38654767092efdb12dd046608ec3e181a09de",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001048 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

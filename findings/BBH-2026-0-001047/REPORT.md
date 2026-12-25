# [BBH-2026-0-001047] S0 Critical — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001047` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [zecnero/zecnerod](https://gitlab.com/zecnero/zecnerod) |
| **Pinned Commit** | `555283537f451f742ba244f65ff5292735c238c2` (`mainnet-v1.0.2`) |
| **Embargo Window** | 7 days (Sealed `2026-12-25T04:37:19Z` -> Scheduled Unlock `2027-01-01`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md security email |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ZMR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `44e6b0b9037485a43018101ff66b79a5cf00f431464292e4b84620bafa3c7512` |
| **Plaintext Size** | `3218` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001047",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:19Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3218,
  "plaintext_sha256": "44e6b0b9037485a43018101ff66b79a5cf00f431464292e4b84620bafa3c7512",
  "salt_hex": "3a09cfa761e61b84a66b1248bff58fd4e8b7d531e900224328e065a122ed6e4e",
  "nonce_hex": "4314a249cccbca75fde28202",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001047|2027-01-01T00:00:00Z|44e6b0b9037485a43018101ff66b79a5cf00f431464292e4b84620bafa3c7512",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001047 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

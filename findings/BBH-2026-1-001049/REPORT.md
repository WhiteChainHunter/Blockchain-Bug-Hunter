# [BBH-2026-1-001049] S1 High — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001049` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `7bc918fe7d4d3cfa378480b15172f868deb24b7d7ddb9972056251f5586dcf27` |
| **Plaintext Size** | `1918` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001049",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:19Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1918,
  "plaintext_sha256": "7bc918fe7d4d3cfa378480b15172f868deb24b7d7ddb9972056251f5586dcf27",
  "salt_hex": "3ad39ce79adcfaf1a1c0b18157443ef6a0f0d768d1afcc4d940080e5d9f77123",
  "nonce_hex": "24bcaa2823e5417222730af8",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001049|2027-01-01T00:00:00Z|7bc918fe7d4d3cfa378480b15172f868deb24b7d7ddb9972056251f5586dcf27",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001049 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

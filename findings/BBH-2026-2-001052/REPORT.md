# [BBH-2026-2-001052] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001052` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `1b2ee3fe6af94f8ad739371a023f7cd1c1969765a4fcd2a68c9050a401a1aca6` |
| **Plaintext Size** | `1774` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001052",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:19Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1774,
  "plaintext_sha256": "1b2ee3fe6af94f8ad739371a023f7cd1c1969765a4fcd2a68c9050a401a1aca6",
  "salt_hex": "4c908f9d8d5187ebe03221c654e3b9b93cbad375dcbf32e2f96e683e2d19e98a",
  "nonce_hex": "66dc7ab78b78d9e97206215d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001052|2027-01-01T00:00:00Z|1b2ee3fe6af94f8ad739371a023f7cd1c1969765a4fcd2a68c9050a401a1aca6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001052 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

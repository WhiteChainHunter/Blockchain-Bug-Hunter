# [BBH-2026-2-001054] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001054` |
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
| **Plaintext Commitment (`SHA-256`)** | `cafd25ca7745064a24ec32193f905b4dd4ac533274d6379bd4e6e4c27d5c906c` |
| **Plaintext Size** | `1573` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001054",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:20Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1573,
  "plaintext_sha256": "cafd25ca7745064a24ec32193f905b4dd4ac533274d6379bd4e6e4c27d5c906c",
  "salt_hex": "9ab87846d058ec5327b920599fd256e58fb825d0c0b5d0d89b3d2c3c5233ef9c",
  "nonce_hex": "86b8bcfceba53ddbf87a0c7a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001054|2027-01-01T00:00:00Z|cafd25ca7745064a24ec32193f905b4dd4ac533274d6379bd4e6e4c27d5c906c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001054 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

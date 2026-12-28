# [BBH-2026-2-001051] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001051` |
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
| **Plaintext Commitment (`SHA-256`)** | `66c4ff2734a8cef23cf849454f942ac2fe702b160400e8211b204d3d10c87736` |
| **Plaintext Size** | `1651` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001051",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 1651,
  "plaintext_sha256": "66c4ff2734a8cef23cf849454f942ac2fe702b160400e8211b204d3d10c87736",
  "salt_hex": "5d9fd14c84ae9f4a8efeec3fac427d9ca5ce3248972d131fe40a48144ccc620c",
  "nonce_hex": "32cf23e4af5a994c0f508724",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001051|2027-01-15T00:00:00Z|66c4ff2734a8cef23cf849454f942ac2fe702b160400e8211b204d3d10c87736",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001051 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

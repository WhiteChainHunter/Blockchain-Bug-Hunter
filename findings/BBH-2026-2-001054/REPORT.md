# [BBH-2026-2-001054] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001054` |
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
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 1573,
  "plaintext_sha256": "cafd25ca7745064a24ec32193f905b4dd4ac533274d6379bd4e6e4c27d5c906c",
  "salt_hex": "004c461aceeee26a09d79b8306752da701b5d984fd0ac4505e449a4a2154e77f",
  "nonce_hex": "f63c074d3a9ab578cafbe6fe",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001054|2027-01-15T00:00:00Z|cafd25ca7745064a24ec32193f905b4dd4ac533274d6379bd4e6e4c27d5c906c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001054 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

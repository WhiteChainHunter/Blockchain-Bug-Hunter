# [BBH-2026-2-001055] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001055` |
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
| **Plaintext Commitment (`SHA-256`)** | `500d935b6cf1320c4c591be9dfd9a8e4046abac24bcd23a903ae878fac76aeb0` |
| **Plaintext Size** | `1591` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001055",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:20Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1591,
  "plaintext_sha256": "500d935b6cf1320c4c591be9dfd9a8e4046abac24bcd23a903ae878fac76aeb0",
  "salt_hex": "0fd1d336a65ef9e28a66cf8530b31454a4c7dba1cd55bc2b8775b4ac41e6bfa4",
  "nonce_hex": "112021a3774c0176c8b5be40",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001055|2027-01-01T00:00:00Z|500d935b6cf1320c4c591be9dfd9a8e4046abac24bcd23a903ae878fac76aeb0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001055 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

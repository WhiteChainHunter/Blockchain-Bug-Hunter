# [BBH-2026-2-001055] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001055` |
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
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 1591,
  "plaintext_sha256": "500d935b6cf1320c4c591be9dfd9a8e4046abac24bcd23a903ae878fac76aeb0",
  "salt_hex": "b6e5be47c27b41a9f7ae6c625e8dbb779e2a3b93c7f9f7be68aaa979c2ef7616",
  "nonce_hex": "7127c711d49109634a79ba91",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001055|2027-01-15T00:00:00Z|500d935b6cf1320c4c591be9dfd9a8e4046abac24bcd23a903ae878fac76aeb0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001055 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

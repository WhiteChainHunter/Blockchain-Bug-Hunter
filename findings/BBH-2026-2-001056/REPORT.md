# [BBH-2026-2-001056] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001056` |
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
| **Plaintext Commitment (`SHA-256`)** | `a6fa3cacd48ed1e7ad372afc2dc100266b1ee807daa92770f5bc5fa288e449d5` |
| **Plaintext Size** | `1554` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001056",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:20Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1554,
  "plaintext_sha256": "a6fa3cacd48ed1e7ad372afc2dc100266b1ee807daa92770f5bc5fa288e449d5",
  "salt_hex": "807b9fb8165c16b7df67c1fe8e9b658ef03afa3b05c4d08b9d34ddae5050e368",
  "nonce_hex": "bba159a9ac54fbbff94d72b5",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001056|2027-01-01T00:00:00Z|a6fa3cacd48ed1e7ad372afc2dc100266b1ee807daa92770f5bc5fa288e449d5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001056 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

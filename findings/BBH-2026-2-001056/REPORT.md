# [BBH-2026-2-001056] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001056` |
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
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 1554,
  "plaintext_sha256": "a6fa3cacd48ed1e7ad372afc2dc100266b1ee807daa92770f5bc5fa288e449d5",
  "salt_hex": "09df7ceb9df9000c378a7f7ca6e9676811d279d225f8547a8c4fb03a3eff8c3a",
  "nonce_hex": "a3e2e3fdc19eda121ff1bc75",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001056|2027-01-15T00:00:00Z|a6fa3cacd48ed1e7ad372afc2dc100266b1ee807daa92770f5bc5fa288e449d5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001056 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

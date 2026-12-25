# [BBH-2026-2-001059] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001059` |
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
| **Plaintext Commitment (`SHA-256`)** | `71412055e321d5c876305439bdb592ee6564de80b9c092f21cf50ed2789006cf` |
| **Plaintext Size** | `2235` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001059",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:20Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2235,
  "plaintext_sha256": "71412055e321d5c876305439bdb592ee6564de80b9c092f21cf50ed2789006cf",
  "salt_hex": "c09286fb05eb9a23576e7c5bcbde7e31f41091a4b3eb6998f8478e434dcd14a1",
  "nonce_hex": "5f01c8c2e1cd7b127137da3c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001059|2027-01-01T00:00:00Z|71412055e321d5c876305439bdb592ee6564de80b9c092f21cf50ed2789006cf",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001059 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

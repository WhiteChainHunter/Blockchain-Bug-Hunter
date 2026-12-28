# [BBH-2026-2-001053] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001053` |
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
| **Plaintext Commitment (`SHA-256`)** | `761b631755b0c0e7ef7af20fba453fcd69ecc646788bdd3d09801b5ffa7c68ba` |
| **Plaintext Size** | `1514` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001053",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 1514,
  "plaintext_sha256": "761b631755b0c0e7ef7af20fba453fcd69ecc646788bdd3d09801b5ffa7c68ba",
  "salt_hex": "b2754198a7293712f8add28eaebcf95ce059064a1489e6291febb76cd0dbbae9",
  "nonce_hex": "66d7d3b594fccbd6d62a0791",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001053|2027-01-15T00:00:00Z|761b631755b0c0e7ef7af20fba453fcd69ecc646788bdd3d09801b5ffa7c68ba",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001053 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

# [BBH-2026-2-001053] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001053` |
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
  "sealed_at": "2026-12-25T04:37:19Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1514,
  "plaintext_sha256": "761b631755b0c0e7ef7af20fba453fcd69ecc646788bdd3d09801b5ffa7c68ba",
  "salt_hex": "a36779025a3a4f99f24179e2e2b234ef8277a14d73dfa9ccdd27b20b6f88745a",
  "nonce_hex": "54d7e4c9352fc90da948030a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001053|2027-01-01T00:00:00Z|761b631755b0c0e7ef7af20fba453fcd69ecc646788bdd3d09801b5ffa7c68ba",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001053 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

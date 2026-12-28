# [BBH-2026-0-001047] S0 Critical — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001047` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `44e6b0b9037485a43018101ff66b79a5cf00f431464292e4b84620bafa3c7512` |
| **Plaintext Size** | `3218` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001047",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 3218,
  "plaintext_sha256": "44e6b0b9037485a43018101ff66b79a5cf00f431464292e4b84620bafa3c7512",
  "salt_hex": "97490ccbce65f4ebaa473c9764f489ef85652be6a5a9f1fd346e5a996e8fd6f3",
  "nonce_hex": "43e4a6903c28c19400164b6e",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001047|2027-01-15T00:00:00Z|44e6b0b9037485a43018101ff66b79a5cf00f431464292e4b84620bafa3c7512",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001047 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

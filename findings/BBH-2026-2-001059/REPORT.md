# [BBH-2026-2-001059] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001059` |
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
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 2235,
  "plaintext_sha256": "71412055e321d5c876305439bdb592ee6564de80b9c092f21cf50ed2789006cf",
  "salt_hex": "be08195aaddd6e31e7f7a055d6757abd96f594a40adda42106844e610d94d675",
  "nonce_hex": "461a55279873e4d5718f208f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001059|2027-01-15T00:00:00Z|71412055e321d5c876305439bdb592ee6564de80b9c092f21cf50ed2789006cf",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001059 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

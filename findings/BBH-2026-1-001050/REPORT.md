# [BBH-2026-1-001050] S1 High — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001050` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `4e9eeacbcb40d4a1123ad3340e8401e75b1234b4a626c0682e90d8fd9c4014f7` |
| **Plaintext Size** | `2052` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001050",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:19Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2052,
  "plaintext_sha256": "4e9eeacbcb40d4a1123ad3340e8401e75b1234b4a626c0682e90d8fd9c4014f7",
  "salt_hex": "1cb8ea914bb81139766420cbe9dd323793a64bd5e2e57e57443cab0c76b56d16",
  "nonce_hex": "ddd221ff0efe063b068faa55",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001050|2027-01-01T00:00:00Z|4e9eeacbcb40d4a1123ad3340e8401e75b1234b4a626c0682e90d8fd9c4014f7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001050 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

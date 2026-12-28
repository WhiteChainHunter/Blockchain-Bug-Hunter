# [BBH-2026-2-001052] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001052` |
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
| **Plaintext Commitment (`SHA-256`)** | `1b2ee3fe6af94f8ad739371a023f7cd1c1969765a4fcd2a68c9050a401a1aca6` |
| **Plaintext Size** | `1774` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001052",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 1774,
  "plaintext_sha256": "1b2ee3fe6af94f8ad739371a023f7cd1c1969765a4fcd2a68c9050a401a1aca6",
  "salt_hex": "0915160dedffb0c24025805fcc46dea2230674193f66008104e60abe2efd7ddf",
  "nonce_hex": "753cc8cd724776d71e9b2079",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001052|2027-01-15T00:00:00Z|1b2ee3fe6af94f8ad739371a023f7cd1c1969765a4fcd2a68c9050a401a1aca6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001052 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

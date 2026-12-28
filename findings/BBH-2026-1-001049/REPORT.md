# [BBH-2026-1-001049] S1 High — Sealed (`ZMR-2026` · Embargo Until 2027-01-15)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with an extended coordinated embargo until **2027-01-15** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001049` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `7bc918fe7d4d3cfa378480b15172f868deb24b7d7ddb9972056251f5586dcf27` |
| **Plaintext Size** | `1918` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001049",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-28T02:58:38Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 21,
  "plaintext_bytes": 1918,
  "plaintext_sha256": "7bc918fe7d4d3cfa378480b15172f868deb24b7d7ddb9972056251f5586dcf27",
  "salt_hex": "e0583cae3cd3711ca86dfb59cb42cec422f599e15d4a8bc160aaf5f0c30cc788",
  "nonce_hex": "460863982854ccfe6cd82261",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001049|2027-01-15T00:00:00Z|7bc918fe7d4d3cfa378480b15172f868deb24b7d7ddb9972056251f5586dcf27",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001049 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

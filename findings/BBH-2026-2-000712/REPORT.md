# [BBH-2026-2-000712] S2 Medium — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000712` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Quantova/Quantova-Chain](https://github.com/Quantova/Quantova-Chain) |
| **Pinned Commit** | `8e5c22896c90fe58e12c34c9a389a3402f2ef4a1` (`v0.18.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-qvhr-65c4-qgfc](https://github.com/Quantova/Quantova-Chain/security/advisories/GHSA-qvhr-65c4-qgfc)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QTV-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `755e26ce31066a07053231d5cfd3ac89868ad501031617af6e427b060b2c0b5f` |
| **Plaintext Size** | `2405` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000712",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2405,
  "plaintext_sha256": "755e26ce31066a07053231d5cfd3ac89868ad501031617af6e427b060b2c0b5f",
  "salt_hex": "dce68bcd0f57e89cd8cf18210b6d0028b1743f558d6e3ed1ab227369b58edb09",
  "nonce_hex": "546eb6f7c9b536cbb3cb1b6b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000712|2027-06-23T00:00:00Z|755e26ce31066a07053231d5cfd3ac89868ad501031617af6e427b060b2c0b5f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000712 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

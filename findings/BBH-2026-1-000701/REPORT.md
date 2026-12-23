# [BBH-2026-1-000701] S1 High — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000701` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `ff42e2a5458a58b17f7cf977afcf04f5296ee61aab8ece5633210aa4e5858021` |
| **Plaintext Size** | `2974` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000701",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2974,
  "plaintext_sha256": "ff42e2a5458a58b17f7cf977afcf04f5296ee61aab8ece5633210aa4e5858021",
  "salt_hex": "fa7d56bf287989cd75bdce33b59357280659b0fff0516a08f47dfef36ac75772",
  "nonce_hex": "143950f807aeb7626c61de46",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000701|2027-06-23T00:00:00Z|ff42e2a5458a58b17f7cf977afcf04f5296ee61aab8ece5633210aa4e5858021",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000701 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

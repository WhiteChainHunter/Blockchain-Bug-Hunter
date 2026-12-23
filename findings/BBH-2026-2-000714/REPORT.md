# [BBH-2026-2-000714] S2 Medium — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000714` |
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
| **Plaintext Commitment (`SHA-256`)** | `a273f2c2ea3fe60c39f5e897a5bc89fbc0dedda9ab6fc1de16cecd878efab0a7` |
| **Plaintext Size** | `2072` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000714",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2072,
  "plaintext_sha256": "a273f2c2ea3fe60c39f5e897a5bc89fbc0dedda9ab6fc1de16cecd878efab0a7",
  "salt_hex": "489d47406161e8aac51be7658b0e40aaafdc7eb8ae98d490641dc9410a78e19d",
  "nonce_hex": "d71c61cec27f0f0d94a7efde",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000714|2027-06-23T00:00:00Z|a273f2c2ea3fe60c39f5e897a5bc89fbc0dedda9ab6fc1de16cecd878efab0a7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000714 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

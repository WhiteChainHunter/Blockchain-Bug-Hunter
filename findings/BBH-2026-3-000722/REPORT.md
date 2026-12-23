# [BBH-2026-3-000722] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000722` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `23a5a417e687bbc5e7d7c38092321cbe7afffba5cc3973f3b2081086064a1e55` |
| **Plaintext Size** | `1818` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000722",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1818,
  "plaintext_sha256": "23a5a417e687bbc5e7d7c38092321cbe7afffba5cc3973f3b2081086064a1e55",
  "salt_hex": "118127a97d8a81ef60a3bfde6937c28cca1d970c2d290f9010f1738840541cfe",
  "nonce_hex": "02eaa2b4c2f6030f8864ff8c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000722|2027-06-23T00:00:00Z|23a5a417e687bbc5e7d7c38092321cbe7afffba5cc3973f3b2081086064a1e55",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000722 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

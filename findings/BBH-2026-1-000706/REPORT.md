# [BBH-2026-1-000706] S1 High — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000706` |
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
| **Plaintext Commitment (`SHA-256`)** | `90e85d61f64ddaf5fb4e3e2f3251e1432c30e83ebf66e05ce57412ec8424c336` |
| **Plaintext Size** | `2816` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000706",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2816,
  "plaintext_sha256": "90e85d61f64ddaf5fb4e3e2f3251e1432c30e83ebf66e05ce57412ec8424c336",
  "salt_hex": "5c917d2d863f240602b2abb8cc82eca3533d2000cdf21adaff2f2c8375e9fb81",
  "nonce_hex": "9b642bcf1979b89b6024a457",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000706|2027-06-23T00:00:00Z|90e85d61f64ddaf5fb4e3e2f3251e1432c30e83ebf66e05ce57412ec8424c336",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000706 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

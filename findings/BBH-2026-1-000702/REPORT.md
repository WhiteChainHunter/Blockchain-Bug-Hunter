# [BBH-2026-1-000702] S1 High — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000702` |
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
| **Plaintext Commitment (`SHA-256`)** | `a6e326f5b37a3468ddcd24c3f4b3cdd2be501a74d9cae4a8e13adc381143c2bd` |
| **Plaintext Size** | `3315` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000702",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3315,
  "plaintext_sha256": "a6e326f5b37a3468ddcd24c3f4b3cdd2be501a74d9cae4a8e13adc381143c2bd",
  "salt_hex": "795359900caee101db38e8e946f8e24ee4a6fb196d0ccf27af15ac4ba7c3f738",
  "nonce_hex": "779e5cc27a0e14c1f4505605",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000702|2027-06-23T00:00:00Z|a6e326f5b37a3468ddcd24c3f4b3cdd2be501a74d9cae4a8e13adc381143c2bd",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000702 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

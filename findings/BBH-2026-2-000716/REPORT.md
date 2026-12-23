# [BBH-2026-2-000716] S2 Medium — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000716` |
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
| **Plaintext Commitment (`SHA-256`)** | `a6ba515d63b25109e119d7ff8c5cac6e84b999cc1a9129494bbaac7425334ac6` |
| **Plaintext Size** | `2384` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000716",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2384,
  "plaintext_sha256": "a6ba515d63b25109e119d7ff8c5cac6e84b999cc1a9129494bbaac7425334ac6",
  "salt_hex": "35f1cde971744676dbe6e554c94dbeafabde348f8d42e490f61d9fdfb6c6b62a",
  "nonce_hex": "3af69cedce86b503759704c8",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000716|2027-06-23T00:00:00Z|a6ba515d63b25109e119d7ff8c5cac6e84b999cc1a9129494bbaac7425334ac6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000716 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

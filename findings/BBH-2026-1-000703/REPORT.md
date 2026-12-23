# [BBH-2026-1-000703] S1 High — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000703` |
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
| **Plaintext Commitment (`SHA-256`)** | `afec3fa5dd892f71c3faef83006311fb14f9471348cb7f085b2e5741cd2a05f6` |
| **Plaintext Size** | `3220` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000703",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3220,
  "plaintext_sha256": "afec3fa5dd892f71c3faef83006311fb14f9471348cb7f085b2e5741cd2a05f6",
  "salt_hex": "4c12764e29f9dc277b9bc941ba1ef755fa0dfe63b960128b91e9df14e8c03bd5",
  "nonce_hex": "259474e51a6de79eda962533",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000703|2027-06-23T00:00:00Z|afec3fa5dd892f71c3faef83006311fb14f9471348cb7f085b2e5741cd2a05f6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000703 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

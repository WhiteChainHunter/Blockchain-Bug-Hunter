# [BBH-2026-2-000710] S2 Medium — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000710` |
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
| **Plaintext Commitment (`SHA-256`)** | `7c55b62906197afc2d3015a9917636002a6e8856f2c6ea65f86968a81f33beae` |
| **Plaintext Size** | `2283` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000710",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2283,
  "plaintext_sha256": "7c55b62906197afc2d3015a9917636002a6e8856f2c6ea65f86968a81f33beae",
  "salt_hex": "4d36960f67bfbbfb33c285c67fea862586d8fae305672c316387fb65304a5d44",
  "nonce_hex": "43b167b0b51d6603271ee082",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000710|2027-06-23T00:00:00Z|7c55b62906197afc2d3015a9917636002a6e8856f2c6ea65f86968a81f33beae",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000710 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

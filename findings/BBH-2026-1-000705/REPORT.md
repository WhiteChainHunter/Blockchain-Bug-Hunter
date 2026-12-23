# [BBH-2026-1-000705] S1 High — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000705` |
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
| **Plaintext Commitment (`SHA-256`)** | `5f4cc6c5831574a286a371d53d4f45c5c1de4cdc02ef19e0cd2c80a15265fcd2` |
| **Plaintext Size** | `3110` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000705",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3110,
  "plaintext_sha256": "5f4cc6c5831574a286a371d53d4f45c5c1de4cdc02ef19e0cd2c80a15265fcd2",
  "salt_hex": "fdaa5a0820583ca7e034a018f86c0f76af07f06a7959607018c51a58c7c0991a",
  "nonce_hex": "abbfc01b0469daf94c738cca",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000705|2027-06-23T00:00:00Z|5f4cc6c5831574a286a371d53d4f45c5c1de4cdc02ef19e0cd2c80a15265fcd2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000705 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

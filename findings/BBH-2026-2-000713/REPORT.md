# [BBH-2026-2-000713] S2 Medium — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000713` |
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
| **Plaintext Commitment (`SHA-256`)** | `b00304dcf545727de4e059f31f8cedf2af62d7a59e4731ac392b4874669873ae` |
| **Plaintext Size** | `2270` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000713",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2270,
  "plaintext_sha256": "b00304dcf545727de4e059f31f8cedf2af62d7a59e4731ac392b4874669873ae",
  "salt_hex": "4324938a34b780c37be837f0049b4f547832d6f7d55e1720951b6accdcdc0406",
  "nonce_hex": "8e7a560cb0f6b73c5779edbf",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000713|2027-06-23T00:00:00Z|b00304dcf545727de4e059f31f8cedf2af62d7a59e4731ac392b4874669873ae",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000713 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

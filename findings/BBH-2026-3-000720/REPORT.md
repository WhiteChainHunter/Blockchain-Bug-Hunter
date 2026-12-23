# [BBH-2026-3-000720] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000720` |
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
| **Plaintext Commitment (`SHA-256`)** | `c1101c2ad7bce62722aea35f338ca7f1287469a49502779ea314cf45f42d39f3` |
| **Plaintext Size** | `1824` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000720",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1824,
  "plaintext_sha256": "c1101c2ad7bce62722aea35f338ca7f1287469a49502779ea314cf45f42d39f3",
  "salt_hex": "d3b391eebfb72ada26fe356dd946b09105f8ff8b8facb20903548e90c709f692",
  "nonce_hex": "50b97efbec66b51f5c65b8e7",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000720|2027-06-23T00:00:00Z|c1101c2ad7bce62722aea35f338ca7f1287469a49502779ea314cf45f42d39f3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000720 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

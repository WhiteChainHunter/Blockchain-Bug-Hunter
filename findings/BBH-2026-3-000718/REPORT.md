# [BBH-2026-3-000718] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000718` |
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
| **Plaintext Commitment (`SHA-256`)** | `49bfc56e93205cebda88c509c8ecdf270fc732bbaa109b0addf064b9a4eab7b8` |
| **Plaintext Size** | `1995` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000718",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1995,
  "plaintext_sha256": "49bfc56e93205cebda88c509c8ecdf270fc732bbaa109b0addf064b9a4eab7b8",
  "salt_hex": "48204660e31d576b72c6522528ad32f9af3dfd6d8036c36d563c9f07d838b694",
  "nonce_hex": "35f3d2e3987da608be5682d1",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000718|2027-06-23T00:00:00Z|49bfc56e93205cebda88c509c8ecdf270fc732bbaa109b0addf064b9a4eab7b8",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000718 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

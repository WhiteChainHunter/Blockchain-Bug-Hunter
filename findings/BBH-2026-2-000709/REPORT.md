# [BBH-2026-2-000709] S2 Medium — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000709` |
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
| **Plaintext Commitment (`SHA-256`)** | `0208e7f468d009f2f57cefc88ce65956c4f9d4f121a9716d37d7bd6065e0d5fe` |
| **Plaintext Size** | `2427` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000709",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2427,
  "plaintext_sha256": "0208e7f468d009f2f57cefc88ce65956c4f9d4f121a9716d37d7bd6065e0d5fe",
  "salt_hex": "d090890e2c37f1b385d9a74d8169b1ebe5e36b2864c2ef0f2b5a82f2d9f8cd07",
  "nonce_hex": "b22d89d94cadce5265a55728",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000709|2027-06-23T00:00:00Z|0208e7f468d009f2f57cefc88ce65956c4f9d4f121a9716d37d7bd6065e0d5fe",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000709 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

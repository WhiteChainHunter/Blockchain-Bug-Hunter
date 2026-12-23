# [BBH-2026-2-000707] S2 Medium — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000707` |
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
| **Plaintext Commitment (`SHA-256`)** | `1b7553f0f76478ed373238048f8fd7bfa0a084ce6aee738f6b7b8c765d80fe4f` |
| **Plaintext Size** | `3070` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000707",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3070,
  "plaintext_sha256": "1b7553f0f76478ed373238048f8fd7bfa0a084ce6aee738f6b7b8c765d80fe4f",
  "salt_hex": "4b4ce798957da5f224ac574105d92e60b8bf984a16cf0ffc1c03e8794ad89685",
  "nonce_hex": "8a94a54977f59584f9d435fe",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000707|2027-06-23T00:00:00Z|1b7553f0f76478ed373238048f8fd7bfa0a084ce6aee738f6b7b8c765d80fe4f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000707 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

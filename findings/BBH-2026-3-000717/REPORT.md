# [BBH-2026-3-000717] S3 Low — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000717` |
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
| **Plaintext Commitment (`SHA-256`)** | `f5d636c746f845f5d8c432f3a3f869b72cfd4e6fa8d43dc3c2857ec576d77cc9` |
| **Plaintext Size** | `1748` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000717",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1748,
  "plaintext_sha256": "f5d636c746f845f5d8c432f3a3f869b72cfd4e6fa8d43dc3c2857ec576d77cc9",
  "salt_hex": "cd0997af7d741bea3eb7dfe6a07c42e3b46c941db131d60803ee86f66ecc21ab",
  "nonce_hex": "b47e59a1800b0459ae20f8bc",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000717|2027-06-23T00:00:00Z|f5d636c746f845f5d8c432f3a3f869b72cfd4e6fa8d43dc3c2857ec576d77cc9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000717 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

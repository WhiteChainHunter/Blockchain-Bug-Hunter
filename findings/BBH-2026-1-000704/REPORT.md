# [BBH-2026-1-000704] S1 High — Sealed (`QTV-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Quantova/Quantova-Chain` (`v0.18.6`, commit `8e5c22896c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000704` |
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
| **Plaintext Commitment (`SHA-256`)** | `2fda7c10f2ab07bba66935c965efdb169d0fa1e14b9f59f911b1c46ba7b28ab3` |
| **Plaintext Size** | `3116` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000704",
  "key_id": "QTV-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a9b9dc202b25cf08fd84e3bd8b1de4eaaea776df9582853347f5029d11b95446",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3116,
  "plaintext_sha256": "2fda7c10f2ab07bba66935c965efdb169d0fa1e14b9f59f911b1c46ba7b28ab3",
  "salt_hex": "3da84f596029958c0b76d3354c7b913690c77c14f6773d34f8d0c0ab408b72e3",
  "nonce_hex": "4394553157806a5011f4a989",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000704|2027-06-23T00:00:00Z|2fda7c10f2ab07bba66935c965efdb169d0fa1e14b9f59f911b1c46ba7b28ab3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000704 --key-hex <256-hex-char-QTV-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTV-2026 --key-hex <256-hex-char-QTV-2026-key> --write
```

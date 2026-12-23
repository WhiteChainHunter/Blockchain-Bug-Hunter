# [BBH-2026-1-000509] S1 High — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000509` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `4c774fd3a57dc388951b647ff002bbf453f4c679e455bd0c26b55a102dd24e25` |
| **Plaintext Size** | `1852` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000509",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1852,
  "plaintext_sha256": "4c774fd3a57dc388951b647ff002bbf453f4c679e455bd0c26b55a102dd24e25",
  "salt_hex": "42403f88585db4a74364440f1446f73f3035d8c7d71eb7cf7e3623e647d656cd",
  "nonce_hex": "7b0ceffb55b96080f18df727",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000509|2027-06-23T00:00:00Z|4c774fd3a57dc388951b647ff002bbf453f4c679e455bd0c26b55a102dd24e25",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000509 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```

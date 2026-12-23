# [BBH-2026-1-000508] S1 High — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000508` |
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
| **Plaintext Commitment (`SHA-256`)** | `b7fc8c4209bcbf6a2db11bdd1e8ab0b627c85f90229943d87070de8cb7599bb0` |
| **Plaintext Size** | `1794` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000508",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1794,
  "plaintext_sha256": "b7fc8c4209bcbf6a2db11bdd1e8ab0b627c85f90229943d87070de8cb7599bb0",
  "salt_hex": "a0b9218d8dd6a2c4f05a2eb16d54cb7b2aa582e49b9c6d4a5be35d84e51860d3",
  "nonce_hex": "e4db74d189cd0e397d4f89b3",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000508|2027-06-23T00:00:00Z|b7fc8c4209bcbf6a2db11bdd1e8ab0b627c85f90229943d87070de8cb7599bb0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000508 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```

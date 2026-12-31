# [BBH-2026-0-001148] S0 Critical — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001148` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [Tarcoin/tarcoin](https://github.com/Tarcoin/tarcoin) |
| **Pinned Commit** | `c37f9eb31053fe260e47ca627040736b97ec17b9` (`master (v2.0.0 TIP-0003)`) |
| **Embargo Window** | 7 days (Sealed `2026-12-31T03:55:09Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `Tarcoin/tarcoin`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TAR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ae36ff169f4aa97890c7bdaa41b2a25284800d40928b9a5d8fb5e891b2a0cc95` |
| **Plaintext Size** | `3332` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001148",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3332,
  "plaintext_sha256": "ae36ff169f4aa97890c7bdaa41b2a25284800d40928b9a5d8fb5e891b2a0cc95",
  "salt_hex": "531ea9b71debf94a5b99c67b36fb41eec70f69283a587ebc1e465a6f2ec560eb",
  "nonce_hex": "52ce5dd7b99b9a71c42413d5",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001148|2027-01-07T00:00:00Z|ae36ff169f4aa97890c7bdaa41b2a25284800d40928b9a5d8fb5e891b2a0cc95",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001148 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```

# [BBH-2026-4-001159] S4 Info — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-001159` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `94f5d4017df7d2e5a9c92908d8d3e8848f65c8a7d57decead2024c69b56d222f` |
| **Plaintext Size** | `2746` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-001159",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2746,
  "plaintext_sha256": "94f5d4017df7d2e5a9c92908d8d3e8848f65c8a7d57decead2024c69b56d222f",
  "salt_hex": "ee416e33ea61d04dc927db46758c0c4cfe98319e9d5480e37598cd4dc07972bc",
  "nonce_hex": "bcca47da2000f3d72581a88e",
  "aad": "BBH-SEAL-v1|BBH-2026-4-001159|2027-01-07T00:00:00Z|94f5d4017df7d2e5a9c92908d8d3e8848f65c8a7d57decead2024c69b56d222f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-001159 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```

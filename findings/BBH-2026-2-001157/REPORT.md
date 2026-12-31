# [BBH-2026-2-001157] S2 Medium — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001157` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `89987b3813bf73342f764c09b91f1927f0c01c684f1226d399227a92c030fe9f` |
| **Plaintext Size** | `2609` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001157",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2609,
  "plaintext_sha256": "89987b3813bf73342f764c09b91f1927f0c01c684f1226d399227a92c030fe9f",
  "salt_hex": "f23177f8d4185e4272a7ca7ecb36883cf0352a4d34a31ea04c43ae4d7bd0cc91",
  "nonce_hex": "a579be75ee8b5b40045df726",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001157|2027-01-07T00:00:00Z|89987b3813bf73342f764c09b91f1927f0c01c684f1226d399227a92c030fe9f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001157 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```

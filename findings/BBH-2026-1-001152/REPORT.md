# [BBH-2026-1-001152] S1 High — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001152` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `d92a1adf68877ef9824ef928124dfae7fe2601418cd028f9bf9be5f7ba021a09` |
| **Plaintext Size** | `3706` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001152",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3706,
  "plaintext_sha256": "d92a1adf68877ef9824ef928124dfae7fe2601418cd028f9bf9be5f7ba021a09",
  "salt_hex": "a908cd07d523572faa8d38000ac0b1c73ca553911c85eebc67a6e542bacc11dd",
  "nonce_hex": "3c126036dc001e334f56f06e",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001152|2027-01-07T00:00:00Z|d92a1adf68877ef9824ef928124dfae7fe2601418cd028f9bf9be5f7ba021a09",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001152 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```

# [BBH-2026-2-001158] S2 Medium — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001158` |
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
| **Plaintext Commitment (`SHA-256`)** | `5783f0a5ef3c523da9ebabeb67e8adf424a1a390d428eaf3cae89b15438decb2` |
| **Plaintext Size** | `2326` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001158",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2326,
  "plaintext_sha256": "5783f0a5ef3c523da9ebabeb67e8adf424a1a390d428eaf3cae89b15438decb2",
  "salt_hex": "6acb50050b0d44f2058d209931b97da0b3e8dbdb2e2fe30f822e912799d4b82c",
  "nonce_hex": "b4041561086ed8dea3b73106",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001158|2027-01-07T00:00:00Z|5783f0a5ef3c523da9ebabeb67e8adf424a1a390d428eaf3cae89b15438decb2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001158 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```

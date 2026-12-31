# [BBH-2026-1-001155] S1 High — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001155` |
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
| **Plaintext Commitment (`SHA-256`)** | `472d797bed655b70fd0e6c6a8379acce79cd8b4d29aa0d43588340deb78a0725` |
| **Plaintext Size** | `3146` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001155",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3146,
  "plaintext_sha256": "472d797bed655b70fd0e6c6a8379acce79cd8b4d29aa0d43588340deb78a0725",
  "salt_hex": "fffe8d919feb144e807fbb972c0316c882db77d5cd6ed2fcab15946ed42e7141",
  "nonce_hex": "935f1212e4c690022bcd53a4",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001155|2027-01-07T00:00:00Z|472d797bed655b70fd0e6c6a8379acce79cd8b4d29aa0d43588340deb78a0725",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001155 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```

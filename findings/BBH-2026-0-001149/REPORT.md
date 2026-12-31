# [BBH-2026-0-001149] S0 Critical — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001149` |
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
| **Plaintext Commitment (`SHA-256`)** | `7d3fea7c4f8f719bc576df974bfbd25224559d7a383ea1034d682c0969a5693b` |
| **Plaintext Size** | `3310` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001149",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3310,
  "plaintext_sha256": "7d3fea7c4f8f719bc576df974bfbd25224559d7a383ea1034d682c0969a5693b",
  "salt_hex": "5e81867f305a45a66a659b8bde271573f9fa8059e38a2d36f0bdaa72a960710a",
  "nonce_hex": "e50b15656f93ece6caae808d",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001149|2027-01-07T00:00:00Z|7d3fea7c4f8f719bc576df974bfbd25224559d7a383ea1034d682c0969a5693b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001149 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```

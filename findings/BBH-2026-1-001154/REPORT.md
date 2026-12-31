# [BBH-2026-1-001154] S1 High — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001154` |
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
| **Plaintext Commitment (`SHA-256`)** | `549df65e50ca5b5a6343c4f7b64ea4c416eda82baefff517451a23c2bb1ab410` |
| **Plaintext Size** | `2263` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001154",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2263,
  "plaintext_sha256": "549df65e50ca5b5a6343c4f7b64ea4c416eda82baefff517451a23c2bb1ab410",
  "salt_hex": "315cd7b53d8eb73ddf88168401e7452731646ee361d9562e911b485865e4537d",
  "nonce_hex": "5ea18fb9fa024e530a7e6267",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001154|2027-01-07T00:00:00Z|549df65e50ca5b5a6343c4f7b64ea4c416eda82baefff517451a23c2bb1ab410",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001154 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```

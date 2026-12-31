# [BBH-2026-0-001146] S0 Critical — Sealed (`TAR-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `Tarcoin/tarcoin` (`master (v2.0.0 TIP-0003)`, commit `c37f9eb3`). Sealed strictly as a cryptographic proof-of-audit commitment under a **7-day coordinated embargo until 2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001146` |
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
| **Plaintext Commitment (`SHA-256`)** | `eb3fcba5beb54bdbc9895c0e17b775212291411616107567d9459a64159e9078` |
| **Plaintext Size** | `4689` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001146",
  "key_id": "TAR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "eb0fef4cee3499e6146f49f53773fa4e442568ecf0df3da00a8cda0231c53d04",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-31T03:55:09Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 4689,
  "plaintext_sha256": "eb3fcba5beb54bdbc9895c0e17b775212291411616107567d9459a64159e9078",
  "salt_hex": "abfb8adcf675c4a80bd9e0c5ea413363ea3d36d2f6476d504d17c6622602af32",
  "nonce_hex": "1862119a870f6259b70fd2d2",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001146|2027-01-07T00:00:00Z|eb3fcba5beb54bdbc9895c0e17b775212291411616107567d9459a64159e9078",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001146 --key-hex <256-hex-char-TAR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TAR-2026 --key-hex <256-hex-char-TAR-2026-key> --write
```

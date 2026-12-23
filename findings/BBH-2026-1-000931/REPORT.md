# [BBH-2026-1-000931] S1 High — Sealed (`QTC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Quantus-Network/chain` (`main`, commit `2415b81dff`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000931` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [Quantus-Network/chain](https://github.com/Quantus-Network/chain) |
| **Pinned Commit** | `2415b81dff11033dbdaeef1a37e7a572cb58282c` (`main`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-23T17:04:58Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QTC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `e5c71aecfdb69d35f098749d0c4df196c268f94e9bbaeb1389aad3ce5f97a176` |
| **Plaintext Size** | `4410` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000931",
  "key_id": "QTC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c28b0ee1490436b36c48fa760b845a76561575275ee70f106431a023b17cf911",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T17:04:58Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4410,
  "plaintext_sha256": "e5c71aecfdb69d35f098749d0c4df196c268f94e9bbaeb1389aad3ce5f97a176",
  "salt_hex": "1c50ef32d0e9b4bc10df636cf5f75ab9f69699a646cdc0f87976f35ccdac4d47",
  "nonce_hex": "17393f76f79acf04c03364f3",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000931|2027-01-24T00:00:00Z|e5c71aecfdb69d35f098749d0c4df196c268f94e9bbaeb1389aad3ce5f97a176",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000931 --key-hex <256-hex-char-QTC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QTC-2026 --key-hex <256-hex-char-QTC-2026-key> --write
```

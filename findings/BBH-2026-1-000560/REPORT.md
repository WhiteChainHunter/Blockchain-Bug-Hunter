# [BBH-2026-1-000560] S1 High — Sealed (`MON-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `category-labs/monad-bft` (`v0.17.1 (+ monad@a4170d1)`, commit `50fa9b49bc`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000560` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [category-labs/monad-bft](https://github.com/category-labs/monad-bft) |
| **Pinned Commit** | `50fa9b49bccb5a8612db8e42bd8bb52f1919353b` (`v0.17.1 (+ monad@a4170d1)`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `MON-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `05aef9fecd9d4bb4743e640b5e918d01b9f18e219e849731c12ffd14ec680322` |
| **Plaintext Size** | `2554` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000560",
  "key_id": "MON-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "140fec249fa3352d4800c88bec84c0703725ebeeeb39af6fa28ca5894bdbb2bd",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2554,
  "plaintext_sha256": "05aef9fecd9d4bb4743e640b5e918d01b9f18e219e849731c12ffd14ec680322",
  "salt_hex": "422276ec7588e5c0f638bce80d4210062f055e1a38e14acd177cb1d8ea4e2f35",
  "nonce_hex": "53fd7f92805d49b77ede7bc0",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000560|2027-06-23T00:00:00Z|05aef9fecd9d4bb4743e640b5e918d01b9f18e219e849731c12ffd14ec680322",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000560 --key-hex <256-hex-char-MON-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id MON-2026 --key-hex <256-hex-char-MON-2026-key> --write
```

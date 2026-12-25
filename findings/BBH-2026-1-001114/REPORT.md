# [BBH-2026-1-001114] S1 High — Sealed (`QUAI-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `dominant-strategies/go-quai` (`main (Soap / PoEM)`, commit `6561a9f89a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001114` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [dominant-strategies/go-quai](https://github.com/dominant-strategies/go-quai) |
| **Pinned Commit** | `6561a9f89a027fb5b76fbe75ecf48ffe93c8370d` (`main (Soap / PoEM)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:19Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QUAI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `57e2d752004133fb52a49c77bca948cb413e35572b851cf9e176961857d7f68b` |
| **Plaintext Size** | `2931` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001114",
  "key_id": "QUAI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:19Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2931,
  "plaintext_sha256": "57e2d752004133fb52a49c77bca948cb413e35572b851cf9e176961857d7f68b",
  "salt_hex": "264364e780a712738d4e8ce2887f4334d7595db28802284e83be788322154b0e",
  "nonce_hex": "fae2f3f351511a91325b59ae",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001114|2027-01-25T00:00:00Z|57e2d752004133fb52a49c77bca948cb413e35572b851cf9e176961857d7f68b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001114 --key-hex <256-hex-char-QUAI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUAI-2026 --key-hex <256-hex-char-QUAI-2026-key> --write
```

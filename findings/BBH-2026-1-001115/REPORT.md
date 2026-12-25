# [BBH-2026-1-001115] S1 High — Sealed (`QUAI-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `dominant-strategies/go-quai` (`main (Soap / PoEM)`, commit `6561a9f89a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001115` |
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
| **Plaintext Commitment (`SHA-256`)** | `7d31aad9b935596c0cc1d8159030df77d023f4322e11deac266cdd0fa91cd63d` |
| **Plaintext Size** | `2834` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001115",
  "key_id": "QUAI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:19Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2834,
  "plaintext_sha256": "7d31aad9b935596c0cc1d8159030df77d023f4322e11deac266cdd0fa91cd63d",
  "salt_hex": "02b17d7485c955e346fed5559d1bd44ba911a5c30ba9a1238b4cccd989bc0889",
  "nonce_hex": "3220442992f58e420134a89b",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001115|2027-01-25T00:00:00Z|7d31aad9b935596c0cc1d8159030df77d023f4322e11deac266cdd0fa91cd63d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001115 --key-hex <256-hex-char-QUAI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUAI-2026 --key-hex <256-hex-char-QUAI-2026-key> --write
```

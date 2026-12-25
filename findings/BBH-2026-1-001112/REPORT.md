# [BBH-2026-1-001112] S1 High — Sealed (`QUAI-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `dominant-strategies/go-quai` (`main (Soap / PoEM)`, commit `6561a9f89a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001112` |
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
| **Plaintext Commitment (`SHA-256`)** | `6645bda133cecaf79b8fb6e3809d3efafe223e3e21c239ae7095ddafbf9fc8f7` |
| **Plaintext Size** | `4826` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001112",
  "key_id": "QUAI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:19Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4826,
  "plaintext_sha256": "6645bda133cecaf79b8fb6e3809d3efafe223e3e21c239ae7095ddafbf9fc8f7",
  "salt_hex": "2f8892d64af08deb59577e817c0bf9b4842fc9d407a3b64bae9554bead5ce1a5",
  "nonce_hex": "66c4d0ca295bf2ccfdfff494",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001112|2027-01-25T00:00:00Z|6645bda133cecaf79b8fb6e3809d3efafe223e3e21c239ae7095ddafbf9fc8f7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001112 --key-hex <256-hex-char-QUAI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUAI-2026 --key-hex <256-hex-char-QUAI-2026-key> --write
```

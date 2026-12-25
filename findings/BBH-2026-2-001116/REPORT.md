# [BBH-2026-2-001116] S2 Medium — Sealed (`QUAI-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `dominant-strategies/go-quai` (`main (Soap / PoEM)`, commit `6561a9f89a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001116` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `2701e28ea069bd63774bfe7679827ddca2fa96c4016362b14375bcd76e50bc7a` |
| **Plaintext Size** | `3391` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001116",
  "key_id": "QUAI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:19Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3391,
  "plaintext_sha256": "2701e28ea069bd63774bfe7679827ddca2fa96c4016362b14375bcd76e50bc7a",
  "salt_hex": "5fab7a429ed2ca431ea44fa4363205dbaeb623f07f87afb054538979e910699b",
  "nonce_hex": "afd11e35f28143a7cb739a41",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001116|2027-01-25T00:00:00Z|2701e28ea069bd63774bfe7679827ddca2fa96c4016362b14375bcd76e50bc7a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001116 --key-hex <256-hex-char-QUAI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUAI-2026 --key-hex <256-hex-char-QUAI-2026-key> --write
```

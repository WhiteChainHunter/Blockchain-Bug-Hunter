# [BBH-2026-1-001113] S1 High — Sealed (`QUAI-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `dominant-strategies/go-quai` (`main (Soap / PoEM)`, commit `6561a9f89a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001113` |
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
| **Plaintext Commitment (`SHA-256`)** | `6761a291a0590fe2ba398459f02d6230a53acf4bd482d4b29b91c9bf12c94c6a` |
| **Plaintext Size** | `5074` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001113",
  "key_id": "QUAI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:19Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5074,
  "plaintext_sha256": "6761a291a0590fe2ba398459f02d6230a53acf4bd482d4b29b91c9bf12c94c6a",
  "salt_hex": "03d362e432f24cb756180d6ef193c318fe37f1989a255e01dc3d98dbdaabdc36",
  "nonce_hex": "bbc9821b0f904898f201001d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001113|2027-01-25T00:00:00Z|6761a291a0590fe2ba398459f02d6230a53acf4bd482d4b29b91c9bf12c94c6a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001113 --key-hex <256-hex-char-QUAI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUAI-2026 --key-hex <256-hex-char-QUAI-2026-key> --write
```

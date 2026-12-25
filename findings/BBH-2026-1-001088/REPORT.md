# [BBH-2026-1-001088] S1 High — Sealed (`QUBIC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `qubic/core` (`v1.318.0 (Epoch 245)`, commit `9078b911e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001088` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [qubic/core](https://github.com/qubic/core) |
| **Pinned Commit** | `9078b911e31e4d98c433a81fa54a0eb87ee13e24` (`v1.318.0 (Epoch 245)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:07Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QUBIC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5d59b59e6dbc24c33e07092811a54acf67efae56cb0eaf8221259befc215a7ef` |
| **Plaintext Size** | `2234` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001088",
  "key_id": "QUBIC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:07Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 2234,
  "plaintext_sha256": "5d59b59e6dbc24c33e07092811a54acf67efae56cb0eaf8221259befc215a7ef",
  "salt_hex": "4014771b6837054aa02abfa6c868b4bd9fd7cdff5bb27bf674b670198d7574f9",
  "nonce_hex": "0b6691cf57957b829e90e447",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001088|2027-01-25T00:00:00Z|5d59b59e6dbc24c33e07092811a54acf67efae56cb0eaf8221259befc215a7ef",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001088 --key-hex <256-hex-char-QUBIC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUBIC-2026 --key-hex <256-hex-char-QUBIC-2026-key> --write
```

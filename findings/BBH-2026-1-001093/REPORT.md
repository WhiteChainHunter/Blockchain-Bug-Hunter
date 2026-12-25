# [BBH-2026-1-001093] S1 High — Sealed (`QUBIC-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `qubic/core` (`v1.318.0 (Epoch 245)`, commit `9078b911e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001093` |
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
| **Plaintext Commitment (`SHA-256`)** | `aa8f6668af06a756a03ec4250acfeae30deac17d62261c4b36f8b237bc16b06c` |
| **Plaintext Size** | `1707` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001093",
  "key_id": "QUBIC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "41c091ea3bf986182ca0a005e722b742ab57e7d27fdbdfbffa321831e0753789",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:07Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1707,
  "plaintext_sha256": "aa8f6668af06a756a03ec4250acfeae30deac17d62261c4b36f8b237bc16b06c",
  "salt_hex": "de113c1258eae8fd75f56f21fd801c301cdd73edbff45a13a0355f779f17b2bd",
  "nonce_hex": "8249333a4d629251152d7d50",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001093|2027-01-25T00:00:00Z|aa8f6668af06a756a03ec4250acfeae30deac17d62261c4b36f8b237bc16b06c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001093 --key-hex <256-hex-char-QUBIC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUBIC-2026 --key-hex <256-hex-char-QUBIC-2026-key> --write
```

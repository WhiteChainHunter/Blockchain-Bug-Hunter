# [BBH-2026-3-000795] S3 Low — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000795` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [btcqproof/bitcoin](https://github.com/btcqproof/bitcoin) |
| **Pinned Commit** | `2ae9b37caaf8403f2c696f801a34d55f92fc02a8` (`btcq`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BTCQ-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8323978ab1928f43ecdc58d3f8bedfff48dbd6b9231de2888b25d2e1bbf9650a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `89f2e30e210999d20bec72525187dfedd0c13564770e5b3100afb537b19ad31f` |
| **Plaintext Size** | `2736` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000795",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2736,
  "plaintext_sha256": "89f2e30e210999d20bec72525187dfedd0c13564770e5b3100afb537b19ad31f",
  "salt_hex": "0fa4b1485aeb2c38ae3f4fee9dca14bd2fbb5cc398209e73ead4b18420d0d673",
  "nonce_hex": "06e90c0e608d5ec41a72f49e",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000795|2027-01-07T00:00:00Z|89f2e30e210999d20bec72525187dfedd0c13564770e5b3100afb537b19ad31f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000795 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```

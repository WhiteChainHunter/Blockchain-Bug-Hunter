# [BBH-2026-3-000790] S3 Low — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000790` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [btcqproof/bitcoin](https://github.com/btcqproof/bitcoin) |
| **Pinned Commit** | `2ae9b37caaf8403f2c696f801a34d55f92fc02a8` (`btcq`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `fixed` ([`562ed653`](https://github.com/btcqproof/bitcoin/commit/562ed6539c9ebefd0e8540a00dfb0e3b8de579d1)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BTCQ-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8323978ab1928f43ecdc58d3f8bedfff48dbd6b9231de2888b25d2e1bbf9650a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d6057c4f0829bd4534060d61d632762d14c182a21ec2cfd725cd96e63fce772a` |
| **Plaintext Size** | `1570` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000790",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1570,
  "plaintext_sha256": "d6057c4f0829bd4534060d61d632762d14c182a21ec2cfd725cd96e63fce772a",
  "salt_hex": "a6c8a294ff396dc0be1194fce4770d54ed31790a0368262c6e39216cc60e2458",
  "nonce_hex": "a1f827f34d84197e95e0a797",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000790|2027-01-07T00:00:00Z|d6057c4f0829bd4534060d61d632762d14c182a21ec2cfd725cd96e63fce772a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000790 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```

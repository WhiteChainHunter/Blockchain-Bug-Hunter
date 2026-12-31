# [BBH-2026-4-000796] S4 Info — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000796` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [btcqproof/bitcoin](https://github.com/btcqproof/bitcoin) |
| **Pinned Commit** | `2ae9b37caaf8403f2c696f801a34d55f92fc02a8` (`btcq`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:13Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `acknowledged` (partial remediation in [`cd950e23`](https://github.com/btcqproof/bitcoin/commit/cd950e23f9e951e6511af504fb0777c0b6a47992) · [`562ed653`](https://github.com/btcqproof/bitcoin/commit/562ed6539c9ebefd0e8540a00dfb0e3b8de579d1)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BTCQ-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8323978ab1928f43ecdc58d3f8bedfff48dbd6b9231de2888b25d2e1bbf9650a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c0c274d7e0112d6e54f8130cd7ccd1d28785d2e6adf140a3f33be3fa94a0ead8` |
| **Plaintext Size** | `2572` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000796",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2572,
  "plaintext_sha256": "c0c274d7e0112d6e54f8130cd7ccd1d28785d2e6adf140a3f33be3fa94a0ead8",
  "salt_hex": "5b6bc5fcbc9a4d896ebea699ca719b61b268e8cf50c7c1153f2145959d473278",
  "nonce_hex": "2769e2b2a97c4089e7033719",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000796|2027-01-07T00:00:00Z|c0c274d7e0112d6e54f8130cd7ccd1d28785d2e6adf140a3f33be3fa94a0ead8",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000796 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```

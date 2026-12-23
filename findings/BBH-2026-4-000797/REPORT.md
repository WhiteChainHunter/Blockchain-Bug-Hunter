# [BBH-2026-4-000797] S4 Info — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000797` |
| **Severity** | `S4` — **Info** |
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
| **Plaintext Commitment (`SHA-256`)** | `eaef758c15e9190b7edbc2f6d80275651755ada605087c30283f07f7f6de533e` |
| **Plaintext Size** | `2376` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000797",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2376,
  "plaintext_sha256": "eaef758c15e9190b7edbc2f6d80275651755ada605087c30283f07f7f6de533e",
  "salt_hex": "e630b8d9b1322693ae0ccfe7fe3dfb84d20730813429f67718c812e9f0a7dd5d",
  "nonce_hex": "322ae6ce9c154816286de52b",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000797|2027-01-07T00:00:00Z|eaef758c15e9190b7edbc2f6d80275651755ada605087c30283f07f7f6de533e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000797 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```

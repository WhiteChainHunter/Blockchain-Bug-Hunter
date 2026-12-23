# [BBH-2026-2-000788] S2 Medium — Sealed (`BTCQ-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `btcqproof/bitcoin` (`btcq`, commit `2ae9b37caa`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000788` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `40771b8d2e7ebe63c5d2c9fa55a71a4fbdd349057e825a5b6e9511592511188c` |
| **Plaintext Size** | `3090` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000788",
  "key_id": "BTCQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b13b87b83f4d0bb5df8bf84d9aa47c84a20467b21defb47c3ad6bc8396eccd39",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:13Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 3090,
  "plaintext_sha256": "40771b8d2e7ebe63c5d2c9fa55a71a4fbdd349057e825a5b6e9511592511188c",
  "salt_hex": "754ff03d794c50a5df6b42ad39b9fab08d413237a1e741d2752e55b97bc10c0b",
  "nonce_hex": "a05faae088f9da89083db976",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000788|2027-01-07T00:00:00Z|40771b8d2e7ebe63c5d2c9fa55a71a4fbdd349057e825a5b6e9511592511188c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000788 --key-hex <256-hex-char-BTCQ-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BTCQ-2026 --key-hex <256-hex-char-BTCQ-2026-key> --write
```

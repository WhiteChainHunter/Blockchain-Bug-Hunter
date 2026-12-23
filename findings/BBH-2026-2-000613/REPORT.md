# [BBH-2026-2-000613] S2 Medium — Sealed (`TARI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tari-project/tari` (`v6.3.0`, commit `170ffc80a4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000613` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [tari-project/tari](https://github.com/tari-project/tari) |
| **Pinned Commit** | `170ffc80a41e3bc42d4e92decec1776107c03fb4` (`v6.3.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3hxv-4359-mvwj](https://github.com/tari-project/tari/security/advisories/GHSA-3hxv-4359-mvwj)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TARI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d9654c33d6b825dbd35267ed397876efa7121c69b1140ebcb71d28a3fdaffa58` |
| **Plaintext Size** | `4713` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000613",
  "key_id": "TARI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4713,
  "plaintext_sha256": "d9654c33d6b825dbd35267ed397876efa7121c69b1140ebcb71d28a3fdaffa58",
  "salt_hex": "f9d5f67f14c35ebff04046dcbb4a2c9b09ba5dbf3f741955a2b255847f3d58dd",
  "nonce_hex": "735093ab35244107dc63e7ef",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000613|2027-06-23T00:00:00Z|d9654c33d6b825dbd35267ed397876efa7121c69b1140ebcb71d28a3fdaffa58",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000613 --key-hex <256-hex-char-TARI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```

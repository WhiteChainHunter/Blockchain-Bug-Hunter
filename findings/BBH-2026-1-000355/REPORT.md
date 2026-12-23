# [BBH-2026-1-000355] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000355` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALPH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `21587dc207d8a2cb35cb92669bb10283c9751aa177264ae4b59dc600297d1ea0` |
| **Plaintext Size** | `1603` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000355",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1603,
  "plaintext_sha256": "21587dc207d8a2cb35cb92669bb10283c9751aa177264ae4b59dc600297d1ea0",
  "salt_hex": "17419e95b2c609d210afc22683b7ae7f35ff8e6ca9ddc36309af12ca87742d51",
  "nonce_hex": "7a6827d137849713b496a2a9",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000355|2027-06-23T00:00:00Z|21587dc207d8a2cb35cb92669bb10283c9751aa177264ae4b59dc600297d1ea0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000355 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

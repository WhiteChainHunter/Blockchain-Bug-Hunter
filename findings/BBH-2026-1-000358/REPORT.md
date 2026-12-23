# [BBH-2026-1-000358] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000358` |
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
| **Plaintext Commitment (`SHA-256`)** | `901ac5492ac9f0694ec82ebe702330dd058282814255ff8b81a4c125e8325358` |
| **Plaintext Size** | `1570` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000358",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1570,
  "plaintext_sha256": "901ac5492ac9f0694ec82ebe702330dd058282814255ff8b81a4c125e8325358",
  "salt_hex": "6741cc5508e0314d0d71896989d49cf906b7dcc1ea7835321924ab98c8a9aec1",
  "nonce_hex": "d0927f613e568d7f2334472c",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000358|2027-06-23T00:00:00Z|901ac5492ac9f0694ec82ebe702330dd058282814255ff8b81a4c125e8325358",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000358 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

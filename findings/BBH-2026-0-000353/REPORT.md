# [BBH-2026-0-000353] S0 Critical — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000353` |
| **Severity** | `S0` — **Critical** |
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
| **Plaintext Commitment (`SHA-256`)** | `2220653c8fca8a234b8c031126167eddd75a143017226533d7bf7ecbf07e95b2` |
| **Plaintext Size** | `2311` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000353",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2311,
  "plaintext_sha256": "2220653c8fca8a234b8c031126167eddd75a143017226533d7bf7ecbf07e95b2",
  "salt_hex": "b5f4d4be20eb883f8bbc0987715da363e7ed39a07f95fb7747384ad1b2239802",
  "nonce_hex": "5b17173d98f42e5e705fc552",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000353|2027-06-23T00:00:00Z|2220653c8fca8a234b8c031126167eddd75a143017226533d7bf7ecbf07e95b2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000353 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

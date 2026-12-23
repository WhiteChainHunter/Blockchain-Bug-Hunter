# [BBH-2026-0-000349] S0 Critical — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000349` |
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
| **Plaintext Commitment (`SHA-256`)** | `ef52dc2fbb422c1a12c5beca962b9a0fcd7ee6be4c379fddf3baf997f7217a13` |
| **Plaintext Size** | `2604` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000349",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2604,
  "plaintext_sha256": "ef52dc2fbb422c1a12c5beca962b9a0fcd7ee6be4c379fddf3baf997f7217a13",
  "salt_hex": "788a4205945bc1289331b8e7173c76360c4f5d548674c7b6ff35ce1d98365c74",
  "nonce_hex": "276cf6c349fd65d15aa32610",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000349|2027-06-23T00:00:00Z|ef52dc2fbb422c1a12c5beca962b9a0fcd7ee6be4c379fddf3baf997f7217a13",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000349 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

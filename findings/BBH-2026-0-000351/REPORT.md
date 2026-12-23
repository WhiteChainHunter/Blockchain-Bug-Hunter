# [BBH-2026-0-000351] S0 Critical — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000351` |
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
| **Plaintext Commitment (`SHA-256`)** | `698e26f4d4a965f97d0b3db2fb734fed0d44e5d1971294c7a5fa0c05582d6e94` |
| **Plaintext Size** | `1879` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000351",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1879,
  "plaintext_sha256": "698e26f4d4a965f97d0b3db2fb734fed0d44e5d1971294c7a5fa0c05582d6e94",
  "salt_hex": "e77d652045b86a1c823e4c6e1edbc63e6c9da6ca5cdfdc23960ca937ff31f649",
  "nonce_hex": "389c515f855c264e616f4257",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000351|2027-06-23T00:00:00Z|698e26f4d4a965f97d0b3db2fb734fed0d44e5d1971294c7a5fa0c05582d6e94",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000351 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

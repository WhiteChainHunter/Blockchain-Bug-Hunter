# [BBH-2026-0-000352] S0 Critical — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000352` |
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
| **Plaintext Commitment (`SHA-256`)** | `ca89b6c9d4358c4bd1c32128f6ba19fa86cd3a57c07463219bcfb69c6bdc3f2a` |
| **Plaintext Size** | `2263` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000352",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2263,
  "plaintext_sha256": "ca89b6c9d4358c4bd1c32128f6ba19fa86cd3a57c07463219bcfb69c6bdc3f2a",
  "salt_hex": "43d42ddd381aa1bf3bd7be34566385e084f315b1727758f0396b3f1b503f5706",
  "nonce_hex": "5cf1ac1bb076d12f642bc48b",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000352|2027-06-23T00:00:00Z|ca89b6c9d4358c4bd1c32128f6ba19fa86cd3a57c07463219bcfb69c6bdc3f2a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000352 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

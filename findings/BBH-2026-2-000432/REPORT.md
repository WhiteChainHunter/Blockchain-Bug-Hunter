# [BBH-2026-2-000432] S2 Medium — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000432` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nockchain/nockchain](https://github.com/nockchain/nockchain) |
| **Pinned Commit** | `9caa041cc137512645aad20bceb775932839f098` (`master`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`PR #247`](https://github.com/nockchain/nockchain/pull/247) · [`ed87a7b6`](https://github.com/nockchain/nockchain/commit/ed87a7b6ff97775993a1d6e3393497af630a6c56)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NOCK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f001177bbbde40f4fbbac70b8389fb34637b7f0cf79bf8994bbb869f302caa7f` |
| **Plaintext Size** | `4557` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000432",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4557,
  "plaintext_sha256": "f001177bbbde40f4fbbac70b8389fb34637b7f0cf79bf8994bbb869f302caa7f",
  "salt_hex": "9c5d39d38394f4c26e1214eece58e096ce624155002bf17a0cf2c823f980769e",
  "nonce_hex": "bd094c656bd05e73a37616b6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000432|2027-06-23T00:00:00Z|f001177bbbde40f4fbbac70b8389fb34637b7f0cf79bf8994bbb869f302caa7f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000432 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```

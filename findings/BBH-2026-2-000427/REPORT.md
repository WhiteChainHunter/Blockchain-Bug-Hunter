# [BBH-2026-2-000427] S2 Medium — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000427` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nockchain/nockchain](https://github.com/nockchain/nockchain) |
| **Pinned Commit** | `9caa041cc137512645aad20bceb775932839f098` (`master`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-g8wp-jqr7-gh9x](https://github.com/nockchain/nockchain/security/advisories/GHSA-g8wp-jqr7-gh9x)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NOCK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `326771353187082e814656ac6ec01bc9391ad11a5da1e6c9de38e2844c5c11b3` |
| **Plaintext Size** | `2767` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000427",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2767,
  "plaintext_sha256": "326771353187082e814656ac6ec01bc9391ad11a5da1e6c9de38e2844c5c11b3",
  "salt_hex": "3900f30597ab428f096a18296349b6d4405a721dca210502971123437631b27d",
  "nonce_hex": "040a146458c70e0cf4a9e808",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000427|2027-06-23T00:00:00Z|326771353187082e814656ac6ec01bc9391ad11a5da1e6c9de38e2844c5c11b3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000427 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```

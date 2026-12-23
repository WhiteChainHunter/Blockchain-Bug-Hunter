# [BBH-2026-2-000434] S2 Medium — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000434` |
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
| **Plaintext Commitment (`SHA-256`)** | `8025dc0cb65e62958a63bb580972a98ff1ecf55943ed6bf46182675b637fe7c2` |
| **Plaintext Size** | `4453` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000434",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4453,
  "plaintext_sha256": "8025dc0cb65e62958a63bb580972a98ff1ecf55943ed6bf46182675b637fe7c2",
  "salt_hex": "1e085b4021bc645c1ca77cdc4025dc6d29524b2931d5c39525204d564fcfefa3",
  "nonce_hex": "5bea125a81e234071bc4c33e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000434|2027-06-23T00:00:00Z|8025dc0cb65e62958a63bb580972a98ff1ecf55943ed6bf46182675b637fe7c2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000434 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```

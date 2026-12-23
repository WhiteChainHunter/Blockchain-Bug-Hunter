# [BBH-2026-2-000436] S2 Medium — Sealed (`NOCK-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nockchain/nockchain` (`master`, commit `9caa041cc1`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000436` |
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
| **Plaintext Commitment (`SHA-256`)** | `49d8d6f9e7043cc30097c753c4c0657545c9c4c6e899668e40becd33af7b9561` |
| **Plaintext Size** | `3060` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000436",
  "key_id": "NOCK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "1b29d9f1a6e3bfc524d1c71b75d14398d851def643f2772526730279b5959f3b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3060,
  "plaintext_sha256": "49d8d6f9e7043cc30097c753c4c0657545c9c4c6e899668e40becd33af7b9561",
  "salt_hex": "deb811cbef77da0d5ac7ad29a84887bce28ff51d62bfc405155044b7c1e25ee6",
  "nonce_hex": "d280f5321e3e30acb4202387",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000436|2027-06-23T00:00:00Z|49d8d6f9e7043cc30097c753c4c0657545c9c4c6e899668e40becd33af7b9561",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000436 --key-hex <256-hex-char-NOCK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NOCK-2026 --key-hex <256-hex-char-NOCK-2026-key> --write
```

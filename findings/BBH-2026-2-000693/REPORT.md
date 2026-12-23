# [BBH-2026-2-000693] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000693` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [aleo-labs-protocol/snarkOS](https://github.com/aleo-labs-protocol/snarkOS) |
| **Pinned Commit** | `6333e04110ea2b53eb13736abc62d1f9803aaacc` (`v5.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4g8c-5prg-m8qg](https://github.com/aleo-labs-protocol/snarkOS/security/advisories/GHSA-4g8c-5prg-m8qg)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALEO-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `9c9e02b01d3d1fd659038c2483a1acbbc5f8bffffdd0861f3a1223bacc80c113` |
| **Plaintext Size** | `3436` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000693",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3436,
  "plaintext_sha256": "9c9e02b01d3d1fd659038c2483a1acbbc5f8bffffdd0861f3a1223bacc80c113",
  "salt_hex": "8b4df4ecbad78b27639ef175d60c4dc5cc7bcc7132e012012bed47a9772895fe",
  "nonce_hex": "303f6db81e441fec9c8ba8d3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000693|2027-06-23T00:00:00Z|9c9e02b01d3d1fd659038c2483a1acbbc5f8bffffdd0861f3a1223bacc80c113",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000693 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```

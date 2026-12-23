# [BBH-2026-2-000691] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000691` |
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
| **Plaintext Commitment (`SHA-256`)** | `ae18901c0f93caaeaa17614a5c7583efbee6ed6779bdc9506aaa0f10c3bc0775` |
| **Plaintext Size** | `4707` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000691",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4707,
  "plaintext_sha256": "ae18901c0f93caaeaa17614a5c7583efbee6ed6779bdc9506aaa0f10c3bc0775",
  "salt_hex": "8c81069dd1d66019cf473bbf127c5a76a87896e6c0291cf28611ea5982f9cece",
  "nonce_hex": "577c6cbe36284ec69fba1489",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000691|2027-06-23T00:00:00Z|ae18901c0f93caaeaa17614a5c7583efbee6ed6779bdc9506aaa0f10c3bc0775",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000691 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```

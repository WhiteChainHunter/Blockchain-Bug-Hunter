# [BBH-2026-2-000683] S2 Medium — Sealed (`ALEO-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `aleo-labs-protocol/snarkOS` (`v5.1.1`, commit `6333e04110`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000683` |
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
| **Plaintext Commitment (`SHA-256`)** | `87401eb030adff462214c36dd1baff2a26cb973deaff6099978d68a0a3b56085` |
| **Plaintext Size** | `3107` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000683",
  "key_id": "ALEO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "13341f738e12a1d0d6196526fca794d3b28dc02579fe4f008bed50986da9fd5d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3107,
  "plaintext_sha256": "87401eb030adff462214c36dd1baff2a26cb973deaff6099978d68a0a3b56085",
  "salt_hex": "7c58bac8f45c3448d502f241e75f037a2fa3fdd64f82bb7e157e90de010fe3ca",
  "nonce_hex": "ccd4dd11cbacc43f3647a16b",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000683|2027-06-23T00:00:00Z|87401eb030adff462214c36dd1baff2a26cb973deaff6099978d68a0a3b56085",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000683 --key-hex <256-hex-char-ALEO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALEO-2026 --key-hex <256-hex-char-ALEO-2026-key> --write
```

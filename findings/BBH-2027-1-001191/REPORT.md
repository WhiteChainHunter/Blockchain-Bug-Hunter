# [BBH-2027-1-001191] S1 High — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-1-001191` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [shaicoin/shaicoin](https://github.com/shaicoin/shaicoin) |
| **Pinned Commit** | `08797d2a17cc7e4123bd59a1a1598d44a441726e` (`master (RandomX-v2)`) |
| **Embargo Window** | 15 days (Sealed `2027-01-02T04:40:41Z` -> Scheduled Unlock `2027-01-17`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `shaicoin/shaicoin`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SHAI-2027` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `2eb5b9f25a94d42f5bd3b085ddd7b1fff0ee6f4e1427c7c41a110fa3f9c5cfa1` |
| **Plaintext Size** | `2977` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-1-001191",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2977,
  "plaintext_sha256": "2eb5b9f25a94d42f5bd3b085ddd7b1fff0ee6f4e1427c7c41a110fa3f9c5cfa1",
  "salt_hex": "6d0ba3b5ae3c257fae459647c85748b38959e9017efefdb5933593b43103e36f",
  "nonce_hex": "b5fc7ad27ac344bd94579c67",
  "aad": "BBH-SEAL-v1|BBH-2027-1-001191|2027-01-17T00:00:00Z|2eb5b9f25a94d42f5bd3b085ddd7b1fff0ee6f4e1427c7c41a110fa3f9c5cfa1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-1-001191 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```

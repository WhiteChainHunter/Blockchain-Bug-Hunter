# [BBH-2026-3-000288] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S3 (Low)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000288` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [theQRL/go-qrl](https://github.com/theQRL/go-qrl) |
| **Pinned Commit** | `7fc537503648d6008f36ab9a8e34bd8ced1c2733` (`v0.3.3`) |
| **Audit Layer(s)** | Embargoed |
| **Disclosure Channel** | Private Coordinated Disclosure ([QRL Security Report](https://theqrl.org/security-report/)) |
| **Disclosure Window** | 18-day coordinated embargo (Sealed `2026-12-23T06:45:33Z` -> Scheduled Unlock `2027-01-10`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c3b308edbeb60a6a2f121592f7b12ca655daf85dfae492c3ad46d14605ced680` |
| **Plaintext Size** | `1799` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000288",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 1799,
  "plaintext_sha256": "c3b308edbeb60a6a2f121592f7b12ca655daf85dfae492c3ad46d14605ced680",
  "salt_hex": "693e251bb9469aca6039816bea3a4f2a18046b7d088342e70f82ed55f02f29c4",
  "nonce_hex": "4ae14d3ca05b95ffe2fe7767",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000288|2027-01-10T00:00:00Z|c3b308edbeb60a6a2f121592f7b12ca655daf85dfae492c3ad46d14605ced680",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000288 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

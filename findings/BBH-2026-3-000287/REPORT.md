# [BBH-2026-3-000287] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S3 (Low)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000287` |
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
| **Plaintext Commitment (`SHA-256`)** | `359c021d3ee5e92aa3af0fb9186ec15e41b9fa8fc85bf7309abae52b6f66bd36` |
| **Plaintext Size** | `1784` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000287",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 1784,
  "plaintext_sha256": "359c021d3ee5e92aa3af0fb9186ec15e41b9fa8fc85bf7309abae52b6f66bd36",
  "salt_hex": "4c013770fd546e6cddf0ee678cb4468dbcb3a8328cf4ee4aa5a4507ba382fb9a",
  "nonce_hex": "fa1e676aaf6da4536a2a1df8",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000287|2027-01-10T00:00:00Z|359c021d3ee5e92aa3af0fb9186ec15e41b9fa8fc85bf7309abae52b6f66bd36",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000287 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

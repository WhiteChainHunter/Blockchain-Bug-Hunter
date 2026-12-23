# [BBH-2026-1-000280] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000280` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `902fd9d9a4c4346b12e4a3be705c1bec23d4851ea483157ce9d2dbcd79c616b3` |
| **Plaintext Size** | `2714` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000280",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 2714,
  "plaintext_sha256": "902fd9d9a4c4346b12e4a3be705c1bec23d4851ea483157ce9d2dbcd79c616b3",
  "salt_hex": "f96e03e53865473e746e662c0deee7e9c3cb5a42663c6f279c44fdbfe2c7e4bf",
  "nonce_hex": "22c7bf06d456bc8a4e9c658b",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000280|2027-01-10T00:00:00Z|902fd9d9a4c4346b12e4a3be705c1bec23d4851ea483157ce9d2dbcd79c616b3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000280 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

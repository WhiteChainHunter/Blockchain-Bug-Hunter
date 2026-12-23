# [BBH-2026-1-000279] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000279` |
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
| **Plaintext Commitment (`SHA-256`)** | `4e9ba41c9ac179af77c9ff69db09ef0342e883a22f5ce6308ed3a30de1ae75f0` |
| **Plaintext Size** | `2359` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000279",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 2359,
  "plaintext_sha256": "4e9ba41c9ac179af77c9ff69db09ef0342e883a22f5ce6308ed3a30de1ae75f0",
  "salt_hex": "177bd694942f033fbb4467c2f1658f60a02f71e75b7089e50e3d155eedfcc8bf",
  "nonce_hex": "c3f4140f5600a32db9c8ddc1",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000279|2027-01-10T00:00:00Z|4e9ba41c9ac179af77c9ff69db09ef0342e883a22f5ce6308ed3a30de1ae75f0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000279 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

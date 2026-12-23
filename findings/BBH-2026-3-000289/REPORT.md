# [BBH-2026-3-000289] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S3 (Low)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000289` |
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
| **Plaintext Commitment (`SHA-256`)** | `5f4a456628b685370e5a84a6eefeedbc32b4c327a59eb7fa8a0ea7a6d0b02796` |
| **Plaintext Size** | `1768` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000289",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 1768,
  "plaintext_sha256": "5f4a456628b685370e5a84a6eefeedbc32b4c327a59eb7fa8a0ea7a6d0b02796",
  "salt_hex": "3ba8201a443f903405a308908936dd80d3f41a544c1f207641e4ef499489c346",
  "nonce_hex": "0c3d800d5d059620dc22ad60",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000289|2027-01-10T00:00:00Z|5f4a456628b685370e5a84a6eefeedbc32b4c327a59eb7fa8a0ea7a6d0b02796",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000289 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

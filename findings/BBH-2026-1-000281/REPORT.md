# [BBH-2026-1-000281] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000281` |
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
| **Plaintext Commitment (`SHA-256`)** | `689e61c5de212251d91c0081c9a67b553aa9f74a784531586c3b81cc9440c1b5` |
| **Plaintext Size** | `2557` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000281",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 2557,
  "plaintext_sha256": "689e61c5de212251d91c0081c9a67b553aa9f74a784531586c3b81cc9440c1b5",
  "salt_hex": "092872f82cfafdbe446e1c53f0820c119ee0f63b4e6f07bcbfcd120735e05405",
  "nonce_hex": "7be7c5a8e833e814f7ff6078",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000281|2027-01-10T00:00:00Z|689e61c5de212251d91c0081c9a67b553aa9f74a784531586c3b81cc9440c1b5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000281 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

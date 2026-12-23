# [BBH-2026-3-000290] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S3 (Low)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000290` |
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
| **Plaintext Commitment (`SHA-256`)** | `9e749ac298e1952a2a71f55b1c5ecef73a382002514308b3fa88fc2a2081a746` |
| **Plaintext Size** | `1734` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000290",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 1734,
  "plaintext_sha256": "9e749ac298e1952a2a71f55b1c5ecef73a382002514308b3fa88fc2a2081a746",
  "salt_hex": "1353167f37efcf85021daa2047932c651f6adc539b201d815ac932cd912e3520",
  "nonce_hex": "90ee4bd0f98fcc42636cc0ba",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000290|2027-01-10T00:00:00Z|9e749ac298e1952a2a71f55b1c5ecef73a382002514308b3fa88fc2a2081a746",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000290 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

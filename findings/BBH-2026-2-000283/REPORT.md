# [BBH-2026-2-000283] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S2 (Medium)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000283` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `c3705a79f7cb55a9c1d84f1c96c6b0d0add1b37fb6d61121c010a68be3407673` |
| **Plaintext Size** | `1889` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000283",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 1889,
  "plaintext_sha256": "c3705a79f7cb55a9c1d84f1c96c6b0d0add1b37fb6d61121c010a68be3407673",
  "salt_hex": "c96e4dc12ef607aa303cd8c1c638eb60d66d6e54815c99f04d47fd02df628aef",
  "nonce_hex": "b22174c703cea30d58a59205",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000283|2027-01-10T00:00:00Z|c3705a79f7cb55a9c1d84f1c96c6b0d0add1b37fb6d61121c010a68be3407673",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000283 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

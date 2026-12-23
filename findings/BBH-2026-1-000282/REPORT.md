# [BBH-2026-1-000282] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000282` |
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
| **Plaintext Commitment (`SHA-256`)** | `8cbde622f6b0949dbb8795ea9d8bf8da77cd31e384f3e5f438b9f13f07e312bb` |
| **Plaintext Size** | `2591` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000282",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 2591,
  "plaintext_sha256": "8cbde622f6b0949dbb8795ea9d8bf8da77cd31e384f3e5f438b9f13f07e312bb",
  "salt_hex": "33a0414e6655ddc3a9f9952f7bace9890bbd08b5cc33746a36fdf7814f68e72e",
  "nonce_hex": "9ff6658a7a2c6b646c08c862",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000282|2027-01-10T00:00:00Z|8cbde622f6b0949dbb8795ea9d8bf8da77cd31e384f3e5f438b9f13f07e312bb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000282 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

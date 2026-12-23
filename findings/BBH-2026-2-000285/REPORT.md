# [BBH-2026-2-000285] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S2 (Medium)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000285` |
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
| **Plaintext Commitment (`SHA-256`)** | `6526c1eb07355d8656dce914de2c7c06097d65af771dd4d61625e2949af55e98` |
| **Plaintext Size** | `2403` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000285",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 2403,
  "plaintext_sha256": "6526c1eb07355d8656dce914de2c7c06097d65af771dd4d61625e2949af55e98",
  "salt_hex": "9bab0a6bd387313823248c66bc4514d9a07b6885e674f0c4ef96bd0f0f17d835",
  "nonce_hex": "ce03bca0d8bc0cbd501a5482",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000285|2027-01-10T00:00:00Z|6526c1eb07355d8656dce914de2c7c06097d65af771dd4d61625e2949af55e98",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000285 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

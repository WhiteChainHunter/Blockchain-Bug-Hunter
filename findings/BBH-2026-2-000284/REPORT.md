# [BBH-2026-2-000284] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S2 (Medium)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000284` |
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
| **Plaintext Commitment (`SHA-256`)** | `b31a17df8db21a08102680a21859a0270a2ce6b79b2417400a0193e726fd0847` |
| **Plaintext Size** | `2254` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000284",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 2254,
  "plaintext_sha256": "b31a17df8db21a08102680a21859a0270a2ce6b79b2417400a0193e726fd0847",
  "salt_hex": "a28b8a23e9aae1f8db472b50659e159a9abece7da7c0ddb2c6ed0db43755e651",
  "nonce_hex": "dda7d51d000ea383c10037bb",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000284|2027-01-10T00:00:00Z|b31a17df8db21a08102680a21859a0270a2ce6b79b2417400a0193e726fd0847",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000284 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

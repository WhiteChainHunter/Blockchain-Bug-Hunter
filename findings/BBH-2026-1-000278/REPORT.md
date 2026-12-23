# [BBH-2026-1-000278] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000278` |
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
| **Plaintext Commitment (`SHA-256`)** | `b55c69c53442f93448b2e9086a8b96a44fbf1362830cc7f152619865cd9f5c79` |
| **Plaintext Size** | `2827` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000278",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 2827,
  "plaintext_sha256": "b55c69c53442f93448b2e9086a8b96a44fbf1362830cc7f152619865cd9f5c79",
  "salt_hex": "92b620357e882bac39655359dee14a823a13bff30cc023c08f29ab786c9349ef",
  "nonce_hex": "16e2f711664491e634567e02",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000278|2027-01-10T00:00:00Z|b55c69c53442f93448b2e9086a8b96a44fbf1362830cc7f152619865cd9f5c79",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000278 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

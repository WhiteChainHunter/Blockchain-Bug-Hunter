# [BBH-2026-2-000975] S2 Medium — Sealed (`QBIT-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `super-quantum/qubitcoin` (`main`, commit `6c4f95a4c9`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000975` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [super-quantum/qubitcoin](https://github.com/super-quantum/qubitcoin) |
| **Pinned Commit** | `6c4f95a4c9b8975526fc7cb2eb32c721ab178cde` (`main`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official security email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QBIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `badb6ee5a8c6000a194573e164ac450479ac986541ed6670c5db9fa26339adad` |
| **Plaintext Size** | `1490` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000975",
  "key_id": "QBIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "3882b513ac594db9b06464b21f00fee00bd77d8287ea43da0fcdd8ba987c3028",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1490,
  "plaintext_sha256": "badb6ee5a8c6000a194573e164ac450479ac986541ed6670c5db9fa26339adad",
  "salt_hex": "3b078798dec3a8d5e7cb507a443b1f3d79d56bbd364d54f5608292f46483251b",
  "nonce_hex": "e87868a4c076114860b6a55d",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000975|2027-01-24T00:00:00Z|badb6ee5a8c6000a194573e164ac450479ac986541ed6670c5db9fa26339adad",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000975 --key-hex <256-hex-char-QBIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QBIT-2026 --key-hex <256-hex-char-QBIT-2026-key> --write
```

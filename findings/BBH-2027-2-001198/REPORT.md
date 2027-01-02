# [BBH-2027-2-001198] S2 Medium — Sealed (`SHAI-2027` · Embargo Until 2027-01-17)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `shaicoin/shaicoin` (`master (RandomX-v2)`, commit `08797d2a`). Sealed strictly as a cryptographic proof-of-audit commitment under a **15-day coordinated embargo until 2027-01-17** (extendable upon active maintainer triage or unlocked earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2027-2-001198` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [shaicoin/shaicoin](https://github.com/shaicoin/shaicoin) |
| **Pinned Commit** | `08797d2a17cc7e4123bd59a1a1598d44a441726e` (`master (RandomX-v2)`) |
| **Embargo Window** | 15 days (Sealed `2027-01-02T04:40:41Z` -> Scheduled Unlock `2027-01-17`) |
| **Disclosure Channel** | Private Coordinated Disclosure Pending (GitHub Private Vulnerability Reporting is currently disabled on `shaicoin/shaicoin`) |
| **Current Status** | `verified` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SHAI-2027` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ab6fc7f3d694ebf9fd13bf1ad7af897a7e820f4139a2d015eaf0abdda4c3148f` |
| **Plaintext Size** | `2347` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2027-2-001198",
  "key_id": "SHAI-2027",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7dfdb380c336eef312c81b072c4b116721c8d65785155ff837532b2435795907",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2027-01-02T04:40:41Z",
  "unlock_after": "2027-01-17T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2347,
  "plaintext_sha256": "ab6fc7f3d694ebf9fd13bf1ad7af897a7e820f4139a2d015eaf0abdda4c3148f",
  "salt_hex": "b540c7262dff734b2dbe66ce619d1100c0b1184926744770b7b5628c04cd74ca",
  "nonce_hex": "49358d3678f72bf09bb97ab5",
  "aad": "BBH-SEAL-v1|BBH-2027-2-001198|2027-01-17T00:00:00Z|ab6fc7f3d694ebf9fd13bf1ad7af897a7e820f4139a2d015eaf0abdda4c3148f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-17

```bash
python3 tools/crypto_seal.py unlock --id BBH-2027-2-001198 --key-hex <256-hex-char-SHAI-2027-key>
python3 tools/crypto_seal.py unlock-all --key-id SHAI-2027 --key-hex <256-hex-char-SHAI-2027-key> --write
```

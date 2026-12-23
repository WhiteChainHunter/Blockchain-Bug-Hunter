# [BBH-2026-2-000610] S2 Medium — Sealed (`TARI-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `tari-project/tari` (`v6.3.0`, commit `170ffc80a4`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000610` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [tari-project/tari](https://github.com/tari-project/tari) |
| **Pinned Commit** | `170ffc80a41e3bc42d4e92decec1776107c03fb4` (`v6.3.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3hxv-4359-mvwj](https://github.com/tari-project/tari/security/advisories/GHSA-3hxv-4359-mvwj)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `TARI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `435f9434d1eaf1c99fea7b5d1028c8340aa8746dfa2584a65d97d561064e1988` |
| **Plaintext Size** | `5618` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000610",
  "key_id": "TARI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "085b0b204a1723292efdc58aa4c910244dfa0471380c2440870ef93c203a14a4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 5618,
  "plaintext_sha256": "435f9434d1eaf1c99fea7b5d1028c8340aa8746dfa2584a65d97d561064e1988",
  "salt_hex": "9eefc746553e549832e689bbe05a6b243a5717ad7c1ebdcc8690999019546178",
  "nonce_hex": "e280a2863929840cdd84969c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000610|2027-06-23T00:00:00Z|435f9434d1eaf1c99fea7b5d1028c8340aa8746dfa2584a65d97d561064e1988",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000610 --key-hex <256-hex-char-TARI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id TARI-2026 --key-hex <256-hex-char-TARI-2026-key> --write
```

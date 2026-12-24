# [BBH-2026-1-001006] S1 High — Sealed (`VRSC-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `VerusCoin/VerusCoin` (`v1.3.0-3`, commit `5c7db9293e`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001006` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [VerusCoin/VerusCoin](https://github.com/VerusCoin/VerusCoin) |
| **Pinned Commit** | `5c7db9293eb0d141931707a785d77efddf066f63` (`v1.3.0-3`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official development email (redacted during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `VRSC-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b30ef723ed0a20ab55c34645d1b17de14e2024b361a19797a34e3918756856bd` |
| **Plaintext Size** | `1516` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001006",
  "key_id": "VRSC-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "c8ef818a89fc4fc51a543c79c58613a24021bbaafb3665d3bdf24b7ded7bc9bb",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1516,
  "plaintext_sha256": "b30ef723ed0a20ab55c34645d1b17de14e2024b361a19797a34e3918756856bd",
  "salt_hex": "dabd732a0d88d576721617676549fdc52542ff87dff39bba4cf891931195d188",
  "nonce_hex": "2868c3b5e3e1398a2db4213f",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001006|2027-01-24T00:00:00Z|b30ef723ed0a20ab55c34645d1b17de14e2024b361a19797a34e3918756856bd",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001006 --key-hex <256-hex-char-VRSC-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id VRSC-2026 --key-hex <256-hex-char-VRSC-2026-key> --write
```

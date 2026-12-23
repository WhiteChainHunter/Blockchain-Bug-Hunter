# [BBH-2026-1-000452] S1 High — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000452` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [Conflux-Chain/conflux-rust](https://github.com/Conflux-Chain/conflux-rust) |
| **Pinned Commit** | `642b974a6dd7f679c660d0e6387be601f280a473` (`v3.2.0+`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3r75-g96q-v48f](https://github.com/Conflux-Chain/conflux-rust/security/advisories/GHSA-3r75-g96q-v48f)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CFX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `0873f52c97edcca1afa7e31cff24ddbda039d4a54c9d7e31e122f6cb38eea84b` |
| **Plaintext Size** | `4198` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000452",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4198,
  "plaintext_sha256": "0873f52c97edcca1afa7e31cff24ddbda039d4a54c9d7e31e122f6cb38eea84b",
  "salt_hex": "a486cb9680015134e4001f1f04a8b5ec2ccbe5487c0746e90ba1977c36970748",
  "nonce_hex": "d18b72aa6dd73eebd76da947",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000452|2027-06-23T00:00:00Z|0873f52c97edcca1afa7e31cff24ddbda039d4a54c9d7e31e122f6cb38eea84b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000452 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```

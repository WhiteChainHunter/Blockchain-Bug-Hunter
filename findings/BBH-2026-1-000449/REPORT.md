# [BBH-2026-1-000449] S1 High — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000449` |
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
| **Plaintext Commitment (`SHA-256`)** | `a30cb6d82c69c5c9ef77ba999fcfb2b880627d9fb859e74d7e1e6cee67799145` |
| **Plaintext Size** | `2722` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000449",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2722,
  "plaintext_sha256": "a30cb6d82c69c5c9ef77ba999fcfb2b880627d9fb859e74d7e1e6cee67799145",
  "salt_hex": "802ffec206bd5e8256f25016efbbe99cd27e5e94f82f70e76bbc715126ed791d",
  "nonce_hex": "80db63697580865953399dd1",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000449|2027-06-23T00:00:00Z|a30cb6d82c69c5c9ef77ba999fcfb2b880627d9fb859e74d7e1e6cee67799145",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000449 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```

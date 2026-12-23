# [BBH-2026-2-000461] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000461` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `b9584d5e206114b41369f7e925139cb863c1a99dc91bc089aba5588eb124f446` |
| **Plaintext Size** | `4336` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000461",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4336,
  "plaintext_sha256": "b9584d5e206114b41369f7e925139cb863c1a99dc91bc089aba5588eb124f446",
  "salt_hex": "4ea67dc1d846320e7df1d92727ba9d45fd259445e0d82a34692314a923994355",
  "nonce_hex": "4e8e3da4bb4295c98709ad86",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000461|2027-06-23T00:00:00Z|b9584d5e206114b41369f7e925139cb863c1a99dc91bc089aba5588eb124f446",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000461 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```

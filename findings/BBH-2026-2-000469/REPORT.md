# [BBH-2026-2-000469] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000469` |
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
| **Plaintext Commitment (`SHA-256`)** | `b35649650d1fec73297e05776f90172c9ffa5d582bac723cd21b32732c62032c` |
| **Plaintext Size** | `3046` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000469",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3046,
  "plaintext_sha256": "b35649650d1fec73297e05776f90172c9ffa5d582bac723cd21b32732c62032c",
  "salt_hex": "637dba8c27615ebfc94a70ccf2ca46402a7bc1b7803f7b87333664e00070d19d",
  "nonce_hex": "85d82f87760387efeafd8475",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000469|2027-06-23T00:00:00Z|b35649650d1fec73297e05776f90172c9ffa5d582bac723cd21b32732c62032c",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000469 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```

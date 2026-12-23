# [BBH-2026-2-000548] S2 Medium — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000548` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) |
| **Pinned Commit** | `174ea32c95ea1a3130802f530b9fd1a6ac43dbff` (`v5.0.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25vw-8q7v-42pq](https://github.com/babylonlabs-io/babylon/security/advisories/GHSA-25vw-8q7v-42pq)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BAB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `c5209bd817350041474b4e4cbedd8e454cf8c91183bb017bbd3d668a59c75754` |
| **Plaintext Size** | `1632` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000548",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1632,
  "plaintext_sha256": "c5209bd817350041474b4e4cbedd8e454cf8c91183bb017bbd3d668a59c75754",
  "salt_hex": "fd8d08064bda1d65e578709a19b32dfcafa5c46eda47a4f971b2657e0be9e53d",
  "nonce_hex": "77298939cff90677f643cd49",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000548|2027-06-23T00:00:00Z|c5209bd817350041474b4e4cbedd8e454cf8c91183bb017bbd3d668a59c75754",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000548 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```

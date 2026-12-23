# [BBH-2026-2-000550] S2 Medium — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000550` |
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
| **Plaintext Commitment (`SHA-256`)** | `929f81222ccc17b27160a4cd55f9677aac563d6fabb652c22e9c307fbec94c19` |
| **Plaintext Size** | `1797` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000550",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1797,
  "plaintext_sha256": "929f81222ccc17b27160a4cd55f9677aac563d6fabb652c22e9c307fbec94c19",
  "salt_hex": "55ccab0ddba68e6ff97fe044375f83360e3114f2b63039579ddedf5415e38f03",
  "nonce_hex": "372e6731a1d206b1e5653ec5",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000550|2027-06-23T00:00:00Z|929f81222ccc17b27160a4cd55f9677aac563d6fabb652c22e9c307fbec94c19",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000550 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```

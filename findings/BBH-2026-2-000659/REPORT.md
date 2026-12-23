# [BBH-2026-2-000659] S2 Medium — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000659` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `9b23cfa667a0579f34099e7d63053718f0b39608a2b18326cdb3a8734a40624e` |
| **Plaintext Size** | `1591` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000659",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1591,
  "plaintext_sha256": "9b23cfa667a0579f34099e7d63053718f0b39608a2b18326cdb3a8734a40624e",
  "salt_hex": "9c39ac0e7fc0c5235146764e29709c80d8eb1533427a9e9a0f9110089233ef19",
  "nonce_hex": "06e9774fed667bf985cbccc4",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000659|2027-06-23T00:00:00Z|9b23cfa667a0579f34099e7d63053718f0b39608a2b18326cdb3a8734a40624e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000659 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```

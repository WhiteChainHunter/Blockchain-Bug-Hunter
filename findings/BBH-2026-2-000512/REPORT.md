# [BBH-2026-2-000512] S2 Medium — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000512` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `31c9a669e4f61e21fead2cc9f47a330cfa1cbf32b6d173201d4a0a4f1edcbb60` |
| **Plaintext Size** | `1514` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000512",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1514,
  "plaintext_sha256": "31c9a669e4f61e21fead2cc9f47a330cfa1cbf32b6d173201d4a0a4f1edcbb60",
  "salt_hex": "7f85a363094dab55ac662d9c34c5a39f3b50f5a3f28a59770ec638397c1ac918",
  "nonce_hex": "ed9781c2d759e38b16074d04",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000512|2027-06-23T00:00:00Z|31c9a669e4f61e21fead2cc9f47a330cfa1cbf32b6d173201d4a0a4f1edcbb60",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000512 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```

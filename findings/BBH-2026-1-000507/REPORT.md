# [BBH-2026-1-000507] S1 High — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000507` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `6cedfc7b321f25dd65976fc66107f5d2e10eb5f6d3aad98589f17ebd883e93b9` |
| **Plaintext Size** | `2079` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000507",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2079,
  "plaintext_sha256": "6cedfc7b321f25dd65976fc66107f5d2e10eb5f6d3aad98589f17ebd883e93b9",
  "salt_hex": "21b35335fa9fa36936a150709d9bd59c3f274314a1af3dfd02abdecf3ecb1258",
  "nonce_hex": "2889a86469db005599dc7381",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000507|2027-06-23T00:00:00Z|6cedfc7b321f25dd65976fc66107f5d2e10eb5f6d3aad98589f17ebd883e93b9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000507 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```

# [BBH-2026-1-000533] S1 High — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000533` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `AVL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `a9acc78f5453c72ffd6a00190f452c816a80bfaf239488eec261a504a16b640a` |
| **Plaintext Size** | `2060` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000533",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2060,
  "plaintext_sha256": "a9acc78f5453c72ffd6a00190f452c816a80bfaf239488eec261a504a16b640a",
  "salt_hex": "b7142a2b7a7fc2a23a6b87bd3d920e4a7eef4784beb56e6f063f18fa6eae1e31",
  "nonce_hex": "bb6953a0bbe48be94bdb8dd7",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000533|2027-06-23T00:00:00Z|a9acc78f5453c72ffd6a00190f452c816a80bfaf239488eec261a504a16b640a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000533 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```

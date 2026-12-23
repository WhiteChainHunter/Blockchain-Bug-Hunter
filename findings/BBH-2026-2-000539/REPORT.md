# [BBH-2026-2-000539] S2 Medium — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000539` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `f0aebd580855d8293b11655559fdececaf399c8b37467a475a734457edd759af` |
| **Plaintext Size** | `1643` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000539",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1643,
  "plaintext_sha256": "f0aebd580855d8293b11655559fdececaf399c8b37467a475a734457edd759af",
  "salt_hex": "659e852d8d3de979b80f88e7a061d73f60f99c30931c954cae670263eba2a689",
  "nonce_hex": "071c79180d45e034b32bfa59",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000539|2027-06-23T00:00:00Z|f0aebd580855d8293b11655559fdececaf399c8b37467a475a734457edd759af",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000539 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```

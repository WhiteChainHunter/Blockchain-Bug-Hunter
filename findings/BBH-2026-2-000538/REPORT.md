# [BBH-2026-2-000538] S2 Medium — Sealed (`AVL-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `availproject/avail` (`v2.4.0.1`, commit `c2501a130b`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000538` |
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
| **Plaintext Commitment (`SHA-256`)** | `11c48d153a322cdce77c3546c107f576e9ee47879a5d966c786f65c0e454c8d1` |
| **Plaintext Size** | `1592` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000538",
  "key_id": "AVL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "d290d430176b1d9682a41ac489ce00f61fffa248a4a744d0511758cfb944c764",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1592,
  "plaintext_sha256": "11c48d153a322cdce77c3546c107f576e9ee47879a5d966c786f65c0e454c8d1",
  "salt_hex": "e40ccb5ca7fd60fa9d2ffc45092897a81c30fe9394e5b680541e4a2bc93d3148",
  "nonce_hex": "b90090297877c0e00561b9e2",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000538|2027-06-23T00:00:00Z|11c48d153a322cdce77c3546c107f576e9ee47879a5d966c786f65c0e454c8d1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000538 --key-hex <256-hex-char-AVL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id AVL-2026 --key-hex <256-hex-char-AVL-2026-key> --write
```

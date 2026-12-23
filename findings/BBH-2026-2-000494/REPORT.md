# [BBH-2026-2-000494] S2 Medium — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000494` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [kaspanet/rusty-kaspa](https://github.com/kaspanet/rusty-kaspa) |
| **Pinned Commit** | `2607c4629fe3eddad4e957247c6955358fc96e04` (`v2.3.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-v596-xhgr-7pg9](https://github.com/kaspanet/rusty-kaspa/security/advisories/GHSA-v596-xhgr-7pg9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `KASPA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `1f7a1633733b0f9387ca3f6386b3ad10a6e94e6f73da9132b961c2425e97321b` |
| **Plaintext Size** | `4057` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000494",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4057,
  "plaintext_sha256": "1f7a1633733b0f9387ca3f6386b3ad10a6e94e6f73da9132b961c2425e97321b",
  "salt_hex": "76b421bb251beeb3930edcbf4eb3ccf23752c03fa3351645d9d4743dd29fcf3c",
  "nonce_hex": "6327b91417a74cef0c2fdf87",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000494|2027-06-23T00:00:00Z|1f7a1633733b0f9387ca3f6386b3ad10a6e94e6f73da9132b961c2425e97321b",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000494 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```

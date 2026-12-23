# [BBH-2026-2-000496] S2 Medium — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000496` |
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
| **Plaintext Commitment (`SHA-256`)** | `2c84166485f18bdc3398effc970bf8da88a2482ef2edf4b7afc9601bd8435b58` |
| **Plaintext Size** | `4149` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000496",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4149,
  "plaintext_sha256": "2c84166485f18bdc3398effc970bf8da88a2482ef2edf4b7afc9601bd8435b58",
  "salt_hex": "15193ca71c5e67da40948d6a3818c5578e92bc4fbc16266848366c6cbc430cbb",
  "nonce_hex": "bfd554c82a62aed555b04c7e",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000496|2027-06-23T00:00:00Z|2c84166485f18bdc3398effc970bf8da88a2482ef2edf4b7afc9601bd8435b58",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000496 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```

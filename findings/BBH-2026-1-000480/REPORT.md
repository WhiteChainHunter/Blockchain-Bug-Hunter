# [BBH-2026-1-000480] S1 High — Sealed (`KASPA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `kaspanet/rusty-kaspa` (`v2.3.0`, commit `2607c4629f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000480` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `62d6d6754619f6fa862ebeb7a358c6fe25df7312ca674d251f4543f125db1830` |
| **Plaintext Size** | `4652` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000480",
  "key_id": "KASPA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "556dd18f4e4f61903baee480bd7404a5b4bb0392b4d3fd62b40ccec0ba9b4d4f",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 4652,
  "plaintext_sha256": "62d6d6754619f6fa862ebeb7a358c6fe25df7312ca674d251f4543f125db1830",
  "salt_hex": "b961769803db42391333922e3ab7e4dec637118188ebd0b7bb05c36ac728c04e",
  "nonce_hex": "2cc897d6e0e4a4d41ae63dbb",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000480|2027-06-23T00:00:00Z|62d6d6754619f6fa862ebeb7a358c6fe25df7312ca674d251f4543f125db1830",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000480 --key-hex <256-hex-char-KASPA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id KASPA-2026 --key-hex <256-hex-char-KASPA-2026-key> --write
```

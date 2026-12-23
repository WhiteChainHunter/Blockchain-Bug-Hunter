# [BBH-2026-1-000323] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000323` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | Embargoed |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)) |
| **Disclosure Window** | 31-day coordinated embargo (Sealed `2026-12-23T06:59:38Z` -> Scheduled Unlock `2027-01-23`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ERG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b9dc7b2dcdc511f0f2e75e10acf80b84318b97147c9fefb54e4897e8aa7eb50e` |
| **Plaintext Size** | `4332` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000323",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4332,
  "plaintext_sha256": "b9dc7b2dcdc511f0f2e75e10acf80b84318b97147c9fefb54e4897e8aa7eb50e",
  "salt_hex": "01d8a096022b436d66e4dbef2eb9877733034bc76d9a1823d6acd58c89f4682a",
  "nonce_hex": "da8f0b52561e68bdde55b44b",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000323|2027-01-23T00:00:00Z|b9dc7b2dcdc511f0f2e75e10acf80b84318b97147c9fefb54e4897e8aa7eb50e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000323 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```

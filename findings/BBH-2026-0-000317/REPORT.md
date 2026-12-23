# [BBH-2026-0-000317] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S0 (Critical)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000317` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | L1, L2, L4 |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)) |
| **Disclosure Window** | 31-day coordinated embargo (Sealed `2026-12-23T06:59:38Z` -> Scheduled Unlock `2027-01-23`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ERG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `7139dbf07ca22deaacabef187442f8ce0562eaed190a24a5709f0ef13a0e7ca7` |
| **Plaintext Size** | `6013` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000317",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 6013,
  "plaintext_sha256": "7139dbf07ca22deaacabef187442f8ce0562eaed190a24a5709f0ef13a0e7ca7",
  "salt_hex": "89aaf4619dcb63a2269df98142c43795be409437ae1b21e3d72156174b3d7d63",
  "nonce_hex": "e7c79ef4fbcf2c3ffc1ec3b5",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000317|2027-01-23T00:00:00Z|7139dbf07ca22deaacabef187442f8ce0562eaed190a24a5709f0ef13a0e7ca7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000317 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```

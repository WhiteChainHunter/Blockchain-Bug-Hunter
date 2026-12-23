# [BBH-2026-1-000328] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000328` |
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
| **Plaintext Commitment (`SHA-256`)** | `90c0c555678fbd067b032e9ea163a81a90dda680dd6b44d13bb6414eb27410f0` |
| **Plaintext Size** | `5260` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000328",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5260,
  "plaintext_sha256": "90c0c555678fbd067b032e9ea163a81a90dda680dd6b44d13bb6414eb27410f0",
  "salt_hex": "309e9bb3302aa17eb0304aca25ecfd93c0b9b5466b416f9d5f9dfcbfcb0b012f",
  "nonce_hex": "caeb9ab0f3535fc9635e35e8",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000328|2027-01-23T00:00:00Z|90c0c555678fbd067b032e9ea163a81a90dda680dd6b44d13bb6414eb27410f0",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000328 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```

# [BBH-2026-0-000320] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S0 (Critical)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000320` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | L4, L7, L8 |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)) |
| **Disclosure Window** | 31-day coordinated embargo (Sealed `2026-12-23T06:59:38Z` -> Scheduled Unlock `2027-01-23`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ERG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `09c26da9ca2074a15df3fa996f7da2648c01ef3799f9a021c0e77cad2a368d64` |
| **Plaintext Size** | `4148` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000320",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4148,
  "plaintext_sha256": "09c26da9ca2074a15df3fa996f7da2648c01ef3799f9a021c0e77cad2a368d64",
  "salt_hex": "bf7a58dddb9884984db319b10c57d7aeb76fa2debc96bda9fe605e8d7d309ed0",
  "nonce_hex": "116174693b6d957ba5407994",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000320|2027-01-23T00:00:00Z|09c26da9ca2074a15df3fa996f7da2648c01ef3799f9a021c0e77cad2a368d64",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000320 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```

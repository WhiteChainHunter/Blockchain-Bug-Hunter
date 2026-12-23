# [BBH-2026-0-000315] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S0 (Critical)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000315` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [ergoplatform/ergo](https://github.com/ergoplatform/ergo) |
| **Pinned Commit** | `c1a69f65df2228ce26b7d1c2360b472ef79fc55c` (`v6.0.8`) |
| **Audit Layer(s)** | L1, L3, L4 |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)) |
| **Disclosure Window** | 31-day coordinated embargo (Sealed `2026-12-23T06:59:38Z` -> Scheduled Unlock `2027-01-23`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ERG-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `75d3fd64208365b9290328f87642db11dec402f12ee6030118d5ac9cc22abb93` |
| **Plaintext Size** | `5249` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000315",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5249,
  "plaintext_sha256": "75d3fd64208365b9290328f87642db11dec402f12ee6030118d5ac9cc22abb93",
  "salt_hex": "cc1c7ca37cd13645fad512bf5d5934eb9548acf509d7c6d57dcdb8dbf7cb26c2",
  "nonce_hex": "cb76d3056f9c52bb0c28284c",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000315|2027-01-23T00:00:00Z|75d3fd64208365b9290328f87642db11dec402f12ee6030118d5ac9cc22abb93",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000315 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```

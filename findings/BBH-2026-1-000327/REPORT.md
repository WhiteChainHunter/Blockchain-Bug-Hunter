# [BBH-2026-1-000327] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000327` |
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
| **Plaintext Commitment (`SHA-256`)** | `b45896bffac523ab388ad14db77eb27123e28200c69c3f699e42a69ff33808e2` |
| **Plaintext Size** | `4076` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000327",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4076,
  "plaintext_sha256": "b45896bffac523ab388ad14db77eb27123e28200c69c3f699e42a69ff33808e2",
  "salt_hex": "71cd6fc74a057d85564ebf8f9080e01a710c37a080434fda3a8bd24837216bd0",
  "nonce_hex": "456480bf4f8197ca5b65ced5",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000327|2027-01-23T00:00:00Z|b45896bffac523ab388ad14db77eb27123e28200c69c3f699e42a69ff33808e2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000327 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```

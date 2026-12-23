# [BBH-2026-1-000331] Encrypted Security Advisory (`ERG-2026` · Coordinated Disclosure Until 2027-01-23)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S1 (High)** finding for `ergoplatform/ergo` (`v6.0.8`, commit `c1a69f65df`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds via `ergoplatform/ergo` GitHub Private Vulnerability Reporting ([GHSA-25gf-rqmf-vc94](https://github.com/ergoplatform/ergo/security/advisories/GHSA-25gf-rqmf-vc94)). No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`ERG-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-23** (or earlier upon official patch release; extendable upon maintainer request).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000331` |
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
| **Plaintext Commitment (`SHA-256`)** | `646c97093b87511ac74c85fd5711ef31dfca076427e57e239bc443d6f0be6971` |
| **Plaintext Size** | `3656` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000331",
  "key_id": "ERG-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "6f5b955b667ad50c60ac21813db5cfd437fc71c4cfb723a708fb583e5a3343d6",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:59:38Z",
  "unlock_after": "2027-01-23T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 3656,
  "plaintext_sha256": "646c97093b87511ac74c85fd5711ef31dfca076427e57e239bc443d6f0be6971",
  "salt_hex": "b29983ca5529e6cb470b8106a8b7495ca8dcfb62f7e798df5a41583affc0851f",
  "nonce_hex": "197fd540c693635d67268a1d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000331|2027-01-23T00:00:00Z|646c97093b87511ac74c85fd5711ef31dfca076427e57e239bc443d6f0be6971",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-23

Once the 128-byte `ERG-2026` key is published (on `2027-01-23` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000331 --key-hex <256-hex-char-ERG-2026-key>

# Or unlock all ERG-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id ERG-2026 --key-hex <256-hex-char-ERG-2026-key> --write
```

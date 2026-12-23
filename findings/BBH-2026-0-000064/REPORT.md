# [BBH-2026-0-000064] Encrypted Security Advisory (`NOID-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `ignotusnemo/parano1d` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`NOID-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000064` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T05:22:22Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-7gq4-6hwv-2ffv`](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-7gq4-6hwv-2ffv) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NOID-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `7b8fa2e3548207a0a43021d0351fefffdf7f2fdb496e1f52866d36c28d2f92f4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5f204bc8e209a30b5e14b4cfa86bf133e6f1b2bd15d99c0085d4244c7a4a12b1` |
| **Plaintext Size** | `4357` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000064",
  "key_id": "NOID-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7b8fa2e3548207a0a43021d0351fefffdf7f2fdb496e1f52866d36c28d2f92f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T05:22:22Z",
  "unlock_after": "2026-12-29T05:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 4357,
  "plaintext_sha256": "5f204bc8e209a30b5e14b4cfa86bf133e6f1b2bd15d99c0085d4244c7a4a12b1",
  "salt_hex": "ce52b20c05816532cff4ceb66c977565d0811b410f891de9e752d9e27c9d2f1a",
  "nonce_hex": "e7b37848139ecbe5ebd1a006",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000064|2026-12-29T05:30:00Z|5f204bc8e209a30b5e14b4cfa86bf133e6f1b2bd15d99c0085d4244c7a4a12b1",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `NOID-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000064 --key-hex <256-hex-char-NOID-2026-key>

# Or unlock all NOID-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id NOID-2026 --key-hex <256-hex-char-NOID-2026-key> --write
```

# [BBH-2026-0-000065] Encrypted Security Advisory (`NOID-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `ignotusnemo/parano1d` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`NOID-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000065` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T05:22:22Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-hqgx-6w7m-8r68`](https://github.com/ignotusnemo/parano1d/security/advisories/GHSA-hqgx-6w7m-8r68) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NOID-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `7b8fa2e3548207a0a43021d0351fefffdf7f2fdb496e1f52866d36c28d2f92f4` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f69ce0c5660f45c86298067e71a9fc00005c0f80e10857b8256edd2c71a8dc27` |
| **Plaintext Size** | `5347` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000065",
  "key_id": "NOID-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "7b8fa2e3548207a0a43021d0351fefffdf7f2fdb496e1f52866d36c28d2f92f4",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T05:22:22Z",
  "unlock_after": "2026-12-29T05:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 5347,
  "plaintext_sha256": "f69ce0c5660f45c86298067e71a9fc00005c0f80e10857b8256edd2c71a8dc27",
  "salt_hex": "3b791420468c53639b3f2f0028f09e7ee1b56aa355ea5a588fd852de987ec491",
  "nonce_hex": "543d7e0b14f5ed6bcd62708c",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000065|2026-12-29T05:30:00Z|f69ce0c5660f45c86298067e71a9fc00005c0f80e10857b8256edd2c71a8dc27",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `NOID-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000065 --key-hex <256-hex-char-NOID-2026-key>

# Or unlock all NOID-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id NOID-2026 --key-hex <256-hex-char-NOID-2026-key> --write
```

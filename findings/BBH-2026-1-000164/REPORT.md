# [BBH-2026-1-000164] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000164` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | L1, L2, L3 |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T08:11:16Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-g6m4-4vh8-8h74`](https://github.com/warthog-network/core/security/advisories/GHSA-g6m4-4vh8-8h74) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `WRT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `40e8ac1a16c72318fe62599eca24d0f546806ee27686d593f6da067cb0e639d8` |
| **Plaintext Size** | `2510` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000164",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2510,
  "plaintext_sha256": "40e8ac1a16c72318fe62599eca24d0f546806ee27686d593f6da067cb0e639d8",
  "salt_hex": "f00b71091c83c42b402d218f314e43132136df410170108953004291b7115fa6",
  "nonce_hex": "4bef36c861a2d892e278debd",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000164|2026-12-29T08:30:00Z|40e8ac1a16c72318fe62599eca24d0f546806ee27686d593f6da067cb0e639d8",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000164 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

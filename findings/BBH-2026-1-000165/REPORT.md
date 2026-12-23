# [BBH-2026-1-000165] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000165` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | Embargoed |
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
| **Plaintext Commitment (`SHA-256`)** | `293304507dcb5f8ae7f68122bed6b5e5eba113e3bc32f18ac74f8ff2ada68da3` |
| **Plaintext Size** | `2027` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000165",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2027,
  "plaintext_sha256": "293304507dcb5f8ae7f68122bed6b5e5eba113e3bc32f18ac74f8ff2ada68da3",
  "salt_hex": "ce8e2dbea64112f2ce0d4e304602804b29c6d3877b5d89e2b3b6cb018cfe1d83",
  "nonce_hex": "a94e00314b6870a63fa798b3",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000165|2026-12-29T08:30:00Z|293304507dcb5f8ae7f68122bed6b5e5eba113e3bc32f18ac74f8ff2ada68da3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000165 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

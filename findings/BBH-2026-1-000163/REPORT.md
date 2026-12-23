# [BBH-2026-1-000163] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000163` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | L1, L2, L8, L9 |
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
| **Plaintext Commitment (`SHA-256`)** | `a3d6a8fba732df1e0de8251ada4590111a37f59f66acdae9dd964964b7cd09ff` |
| **Plaintext Size** | `2754` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000163",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2754,
  "plaintext_sha256": "a3d6a8fba732df1e0de8251ada4590111a37f59f66acdae9dd964964b7cd09ff",
  "salt_hex": "2b614dbb9d257f3a11ac21a68a03c890615bb356d889e48427820cf8059d140c",
  "nonce_hex": "2a0b56bb3c3bb6bc3266e164",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000163|2026-12-29T08:30:00Z|a3d6a8fba732df1e0de8251ada4590111a37f59f66acdae9dd964964b7cd09ff",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000163 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

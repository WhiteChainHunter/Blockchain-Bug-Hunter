# [BBH-2026-1-000168] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000168` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | L4, L5, L8 |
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
| **Plaintext Commitment (`SHA-256`)** | `f2d2134df3a6e2fad5ec50258f889fcfd4b3790f014dd8476d3242e3ad7dc264` |
| **Plaintext Size** | `2535` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000168",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2535,
  "plaintext_sha256": "f2d2134df3a6e2fad5ec50258f889fcfd4b3790f014dd8476d3242e3ad7dc264",
  "salt_hex": "83e2fce41d2e2b8e478fe70efdd8fddfb7573a9b62774d6987c8a55c56119bbb",
  "nonce_hex": "7db76ad85aba6e0618092717",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000168|2026-12-29T08:30:00Z|f2d2134df3a6e2fad5ec50258f889fcfd4b3790f014dd8476d3242e3ad7dc264",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000168 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

# [BBH-2026-1-000162] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000162` |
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
| **Plaintext Commitment (`SHA-256`)** | `6b300b6f5091bc62a871142a5e543584b84d944eb2fdd8221cbe5290fa2ffa2f` |
| **Plaintext Size** | `2828` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000162",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2828,
  "plaintext_sha256": "6b300b6f5091bc62a871142a5e543584b84d944eb2fdd8221cbe5290fa2ffa2f",
  "salt_hex": "be4a5c2efcdc54db6f52ab65fa64f6b14efe1c19a829275e2aeb6c8c0045038f",
  "nonce_hex": "bb95402147fb14518439d242",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000162|2026-12-29T08:30:00Z|6b300b6f5091bc62a871142a5e543584b84d944eb2fdd8221cbe5290fa2ffa2f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000162 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

# [BBH-2026-0-000161] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000161` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T08:11:16Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-87hc-wmpw-x874`](https://github.com/warthog-network/core/security/advisories/GHSA-87hc-wmpw-x874) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `WRT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d9a69fed8e0f4abf325fa836e8fbce8d3f312421ba7663a69d77d6770141c60e` |
| **Plaintext Size** | `2201` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000161",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2201,
  "plaintext_sha256": "d9a69fed8e0f4abf325fa836e8fbce8d3f312421ba7663a69d77d6770141c60e",
  "salt_hex": "c86873bd8a2d6805ab749af88d45daaa5cef6c10bceeb169407f6d2333959f3c",
  "nonce_hex": "5b242e2858f51915282e6343",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000161|2026-12-29T08:30:00Z|d9a69fed8e0f4abf325fa836e8fbce8d3f312421ba7663a69d77d6770141c60e",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000161 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

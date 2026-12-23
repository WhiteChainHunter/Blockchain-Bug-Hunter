# [BBH-2026-0-000158] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000158` |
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
| **Plaintext Commitment (`SHA-256`)** | `7d3c5a189673589d50c193416fc3367f3d44c6eec3fdc8ac8b2ca79ad004fdd7` |
| **Plaintext Size** | `2467` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000158",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2467,
  "plaintext_sha256": "7d3c5a189673589d50c193416fc3367f3d44c6eec3fdc8ac8b2ca79ad004fdd7",
  "salt_hex": "c4e085697f1287b4fdc6cd4725cf3d8ec4e06f6bfd547e8feea2d33a1404f4b9",
  "nonce_hex": "38d64ff38ffb313e8dfeb542",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000158|2026-12-29T08:30:00Z|7d3c5a189673589d50c193416fc3367f3d44c6eec3fdc8ac8b2ca79ad004fdd7",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000158 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

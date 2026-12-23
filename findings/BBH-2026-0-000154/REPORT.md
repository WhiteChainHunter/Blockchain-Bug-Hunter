# [BBH-2026-0-000154] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000154` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | L1, L3, L4, L5, L6 |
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
| **Plaintext Commitment (`SHA-256`)** | `5a361f76f05eb00e91fdcaca33bd36918312c87332c95fabb978a12ab179ac5f` |
| **Plaintext Size** | `2854` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000154",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2854,
  "plaintext_sha256": "5a361f76f05eb00e91fdcaca33bd36918312c87332c95fabb978a12ab179ac5f",
  "salt_hex": "1e70f2f0e2143136393313666ce9f21f733fd54b9fe354dd8ce9281c2221723d",
  "nonce_hex": "9129b67e909e1e0b567b6052",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000154|2026-12-29T08:30:00Z|5a361f76f05eb00e91fdcaca33bd36918312c87332c95fabb978a12ab179ac5f",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000154 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

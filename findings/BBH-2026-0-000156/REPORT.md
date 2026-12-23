# [BBH-2026-0-000156] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000156` |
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
| **Plaintext Commitment (`SHA-256`)** | `147856ebe0930ac6ae19399f4773c9ce614314334f1a6b26da14e63c31fa2dd5` |
| **Plaintext Size** | `2266` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000156",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2266,
  "plaintext_sha256": "147856ebe0930ac6ae19399f4773c9ce614314334f1a6b26da14e63c31fa2dd5",
  "salt_hex": "d8237a9e0d830198e9e22d09d5705a420a446f165a66a1e8623f985981be3803",
  "nonce_hex": "c5f99262974cb636a8037870",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000156|2026-12-29T08:30:00Z|147856ebe0930ac6ae19399f4773c9ce614314334f1a6b26da14e63c31fa2dd5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000156 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

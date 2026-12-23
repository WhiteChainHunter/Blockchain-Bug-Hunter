# [BBH-2026-0-000160] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000160` |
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
| **Plaintext Commitment (`SHA-256`)** | `3a81b703b03761fd691555bc284293a55e05e00948e47697b80551e6202f61eb` |
| **Plaintext Size** | `2680` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000160",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2680,
  "plaintext_sha256": "3a81b703b03761fd691555bc284293a55e05e00948e47697b80551e6202f61eb",
  "salt_hex": "cba6be66e390442f2dda12340656fb75117c40e5a7fa59a12b7c8f8889d2135d",
  "nonce_hex": "cebadc0d0f0a2222951a13dd",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000160|2026-12-29T08:30:00Z|3a81b703b03761fd691555bc284293a55e05e00948e47697b80551e6202f61eb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000160 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

# [BBH-2026-0-000159] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000159` |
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
| **Plaintext Commitment (`SHA-256`)** | `8ffdff1626321b29f419687bf14d930780d2829a30c1545de54c90d05ad11e12` |
| **Plaintext Size** | `2459` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000159",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2459,
  "plaintext_sha256": "8ffdff1626321b29f419687bf14d930780d2829a30c1545de54c90d05ad11e12",
  "salt_hex": "fbebb3095f54e947473e3f12c94385a24b5f23df4ad8eee6b2b4aa075db8373c",
  "nonce_hex": "0a2f56ee480adaae4ae5db14",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000159|2026-12-29T08:30:00Z|8ffdff1626321b29f419687bf14d930780d2829a30c1545de54c90d05ad11e12",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000159 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

# [BBH-2026-0-000157] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000157` |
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
| **Plaintext Commitment (`SHA-256`)** | `503033f9db12822442e80ae73ec89762a5b93eabd806e1c0bac3be55b82edbc4` |
| **Plaintext Size** | `2089` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000157",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2089,
  "plaintext_sha256": "503033f9db12822442e80ae73ec89762a5b93eabd806e1c0bac3be55b82edbc4",
  "salt_hex": "2a0ade000a27aa926f1873f7bcaf8561417279220477dc494911dd0cb3609105",
  "nonce_hex": "60e481b850cedc142b37814f",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000157|2026-12-29T08:30:00Z|503033f9db12822442e80ae73ec89762a5b93eabd806e1c0bac3be55b82edbc4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000157 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

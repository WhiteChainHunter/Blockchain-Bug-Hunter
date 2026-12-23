# [BBH-2026-0-000155] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000155` |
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
| **Plaintext Commitment (`SHA-256`)** | `7f3b723d4995d49de9c57b2e4b5ebd51d3191f835ee62189a5365cfdb9dd43d6` |
| **Plaintext Size** | `2398` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000155",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2398,
  "plaintext_sha256": "7f3b723d4995d49de9c57b2e4b5ebd51d3191f835ee62189a5365cfdb9dd43d6",
  "salt_hex": "77ef9a4a35b0bd1cea1b0270b0d6076e384937ca2116a1378584b01c00972129",
  "nonce_hex": "1b8324de86618a333fde85b1",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000155|2026-12-29T08:30:00Z|7f3b723d4995d49de9c57b2e4b5ebd51d3191f835ee62189a5365cfdb9dd43d6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000155 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

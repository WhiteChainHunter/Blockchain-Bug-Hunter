# [BBH-2026-1-000166] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000166` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | Embargoed |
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
| **Plaintext Commitment (`SHA-256`)** | `f86bacbcd0eca63bb736615ae7225b3e084f442f13d01adad07463a37cff95a4` |
| **Plaintext Size** | `1952` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000166",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1952,
  "plaintext_sha256": "f86bacbcd0eca63bb736615ae7225b3e084f442f13d01adad07463a37cff95a4",
  "salt_hex": "c8fa59a120a1ba96cbd32d69c15da94bc830fadb16413ea2997df21addac25e8",
  "nonce_hex": "4a879c1f7a7fe0616379bcd6",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000166|2026-12-29T08:30:00Z|f86bacbcd0eca63bb736615ae7225b3e084f442f13d01adad07463a37cff95a4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000166 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

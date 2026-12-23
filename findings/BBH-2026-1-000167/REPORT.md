# [BBH-2026-1-000167] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000167` |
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
| **Plaintext Commitment (`SHA-256`)** | `14fb5823419e9866cb69080ce3891ad20ea88545596dbc9b14631c05c45c2337` |
| **Plaintext Size** | `2531` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000167",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2531,
  "plaintext_sha256": "14fb5823419e9866cb69080ce3891ad20ea88545596dbc9b14631c05c45c2337",
  "salt_hex": "b3aeef585c7bbe8dce8dd502f44194f6aad3e1a8b72b251db866e2c4f446ad19",
  "nonce_hex": "f8e2d74d2968c7aab23e576a",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000167|2026-12-29T08:30:00Z|14fb5823419e9866cb69080ce3891ad20ea88545596dbc9b14631c05c45c2337",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000167 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

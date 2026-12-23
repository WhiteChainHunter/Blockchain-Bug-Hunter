# [BBH-2026-0-000153] Encrypted Security Advisory (`WRT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `warthog-network/core` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`WRT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000153` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | L1, L2, L6 |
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
| **Plaintext Commitment (`SHA-256`)** | `d35c1e38119123fb60ea85bc5b61efa618ca343cfbe26593f67d211703aa8f17` |
| **Plaintext Size** | `3046` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000153",
  "key_id": "WRT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "824d35f765df334a290d7b7ab12cd70a25a581d3a3551be0939402288f96011c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3046,
  "plaintext_sha256": "d35c1e38119123fb60ea85bc5b61efa618ca343cfbe26593f67d211703aa8f17",
  "salt_hex": "4028b60496c214183611f658afd53b6bb8c057f11d881388cc7c99c24b516db1",
  "nonce_hex": "ca1d88063b85672ee081091d",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000153|2026-12-29T08:30:00Z|d35c1e38119123fb60ea85bc5b61efa618ca343cfbe26593f67d211703aa8f17",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `WRT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000153 --key-hex <256-hex-char-WRT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id WRT-2026 --key-hex <256-hex-char-WRT-2026-key> --write
```

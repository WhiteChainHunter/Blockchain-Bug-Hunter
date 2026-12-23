# [BBH-2026-2-000299] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S2 (Medium)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000299` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T09:29:18Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-f3j2-653p-mx4w`](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-f3j2-653p-mx4w) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `PRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `fa33fcc1c741b20ac10c79075a39e404fade7a70718a7b3d952a44f80df1ef58` |
| **Plaintext Size** | `2042` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000299",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2042,
  "plaintext_sha256": "fa33fcc1c741b20ac10c79075a39e404fade7a70718a7b3d952a44f80df1ef58",
  "salt_hex": "ecd356502cd0a503ce6c87538272041bdff93705a3185526de80d33ad4b55812",
  "nonce_hex": "dd85518ee7650880b4c24847",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000299|2026-12-29T08:30:00Z|fa33fcc1c741b20ac10c79075a39e404fade7a70718a7b3d952a44f80df1ef58",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000299 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```

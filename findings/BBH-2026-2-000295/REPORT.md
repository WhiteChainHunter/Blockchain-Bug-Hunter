# [BBH-2026-2-000295] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S2 (Medium)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000295` |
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
| **Plaintext Commitment (`SHA-256`)** | `a61cd356e2716152b9d6bac90af33c75727a2a1021b789b14a9e36dd9ddcbcfb` |
| **Plaintext Size** | `2516` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000295",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2516,
  "plaintext_sha256": "a61cd356e2716152b9d6bac90af33c75727a2a1021b789b14a9e36dd9ddcbcfb",
  "salt_hex": "9fdd61078968af760ce62f9e028a4cf628c2df1ab6749b2f2a9c95a1a08e040d",
  "nonce_hex": "e9f9e9d1cc6a87a5b34fe3d3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000295|2026-12-29T08:30:00Z|a61cd356e2716152b9d6bac90af33c75727a2a1021b789b14a9e36dd9ddcbcfb",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000295 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```

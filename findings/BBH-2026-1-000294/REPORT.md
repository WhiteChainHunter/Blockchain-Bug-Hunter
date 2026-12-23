# [BBH-2026-1-000294] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000294` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T09:29:18Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-wqv9-xq2v-333f`](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-wqv9-xq2v-333f) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `PRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `974e2b9691d5dcf175b97461c147a5bcabda7bf0e0a2766a3785cf3c72a410b2` |
| **Plaintext Size** | `2655` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000294",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2655,
  "plaintext_sha256": "974e2b9691d5dcf175b97461c147a5bcabda7bf0e0a2766a3785cf3c72a410b2",
  "salt_hex": "9959b59fd2f345172f8d71c9ec5b49a715d45d509928dc98f57151382b719a7d",
  "nonce_hex": "aa66f288b9af040b168b83a5",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000294|2026-12-29T08:30:00Z|974e2b9691d5dcf175b97461c147a5bcabda7bf0e0a2766a3785cf3c72a410b2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000294 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```

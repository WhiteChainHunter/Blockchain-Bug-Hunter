# [BBH-2026-3-000301] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S3 (Low)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000301` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `ddf8a1ccd7bbcc9687ed812c16d5b3c54dda19b562a3c41915bbeef8de74994d` |
| **Plaintext Size** | `2180` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000301",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2180,
  "plaintext_sha256": "ddf8a1ccd7bbcc9687ed812c16d5b3c54dda19b562a3c41915bbeef8de74994d",
  "salt_hex": "a080b6e14a0ed862e7a82199990641fcde4fab1cf8329f6d98edfde7757768fc",
  "nonce_hex": "43bcc3310f99b758b46bc09f",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000301|2026-12-29T08:30:00Z|ddf8a1ccd7bbcc9687ed812c16d5b3c54dda19b562a3c41915bbeef8de74994d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000301 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```

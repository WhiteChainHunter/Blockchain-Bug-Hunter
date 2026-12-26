# [BBH-2026-3-000301] Encrypted Security Advisory (`PRL-2026` · 24-Day Extended Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S3 (Low)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **24-day extended coordinated disclosure window** (unlockable on or after **2027-01-15**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the extended embargo window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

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
| **Disclosure Window** | **24 days (extended)** (Sealed `2026-12-26T14:24:56Z` -> Unlockable `2027-01-15`) |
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
  "sealed_at": "2026-12-26T14:24:56Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2180,
  "plaintext_sha256": "ddf8a1ccd7bbcc9687ed812c16d5b3c54dda19b562a3c41915bbeef8de74994d",
  "salt_hex": "a1ec686b18ecc53cc6b0b1d55cf761394db3087ff8501a700ee3df292e02b7d4",
  "nonce_hex": "fe06fa75df12e672489cbfec",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000301|2027-01-15T00:00:00Z|ddf8a1ccd7bbcc9687ed812c16d5b3c54dda19b562a3c41915bbeef8de74994d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000301 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```

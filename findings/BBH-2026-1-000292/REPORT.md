# [BBH-2026-1-000292] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000292` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T09:29:18Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-6rv8-mfpm-xgvw`](https://github.com/pearl-research-labs/pearl/security/advisories/GHSA-6rv8-mfpm-xgvw) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `PRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d47edda2686c2629cb1b141d20ac5f7996ecba1669ee6391af66b56865a1d788` |
| **Plaintext Size** | `2998` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000292",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2998,
  "plaintext_sha256": "d47edda2686c2629cb1b141d20ac5f7996ecba1669ee6391af66b56865a1d788",
  "salt_hex": "424bcd9312ac87f2b0524ba5f5b0202513e1788344591282d01da484c7397ddd",
  "nonce_hex": "2cbb3dd1d23b1d24ba99b83d",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000292|2026-12-29T08:30:00Z|d47edda2686c2629cb1b141d20ac5f7996ecba1669ee6391af66b56865a1d788",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000292 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```

# [BBH-2026-4-000302] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S4 (Info)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000302` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [pearl-research-labs/pearl](https://github.com/pearl-research-labs/pearl) |
| **Pinned Commit** | `18ef9a0f796bba988ff2ce7220854aa8ae09af6f` (`v1.6.3`) |
| **Audit Layer(s)** | L2, L6, L9, L10 |
| **Mainnet Reachable** | No |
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
| **Plaintext Commitment (`SHA-256`)** | `85463d8780d90853b457fe93fab4bd8f9764c443714a4203c5091b1e1585f9d2` |
| **Plaintext Size** | `2868` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000302",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2868,
  "plaintext_sha256": "85463d8780d90853b457fe93fab4bd8f9764c443714a4203c5091b1e1585f9d2",
  "salt_hex": "551562ae625a29f9292fc59c7ffe7d987b3d3ca30e477275e5b9cb48aadb2175",
  "nonce_hex": "314a2fa7a4dbd612f53ea9c3",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000302|2026-12-29T08:30:00Z|85463d8780d90853b457fe93fab4bd8f9764c443714a4203c5091b1e1585f9d2",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000302 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```

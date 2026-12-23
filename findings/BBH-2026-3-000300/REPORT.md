# [BBH-2026-3-000300] Encrypted Security Advisory (`PRL-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S3 (Low)** finding is submitted privately to `pearl-research-labs/pearl` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`PRL-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000300` |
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
| **Plaintext Commitment (`SHA-256`)** | `fceb401fc18adcd657c1457f022f3f97e0a9ba19096044bd979f854ad562e49a` |
| **Plaintext Size** | `1808` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000300",
  "key_id": "PRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "a4fdaad8fa74ae09dc62e3b1b83706043a13679eb4a8e7cd968ebaee0c453803",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1808,
  "plaintext_sha256": "fceb401fc18adcd657c1457f022f3f97e0a9ba19096044bd979f854ad562e49a",
  "salt_hex": "a4997a8210660ee808c78dc37cb9e10ab9cc974feee3e1fe574ba893fdf51fd5",
  "nonce_hex": "68a6b3ff9250458b1563662a",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000300|2026-12-29T08:30:00Z|fceb401fc18adcd657c1457f022f3f97e0a9ba19096044bd979f854ad562e49a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `PRL-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000300 --key-hex <256-hex-char-PRL-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id PRL-2026 --key-hex <256-hex-char-PRL-2026-key> --write
```

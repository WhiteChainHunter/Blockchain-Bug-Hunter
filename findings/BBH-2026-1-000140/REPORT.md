# [BBH-2026-1-000140] Encrypted Security Advisory (`LTR-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding is submitted privately to `lataris-network/lataris` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`LTR-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000140` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [lataris-network/lataris](https://github.com/lataris-network/lataris) |
| **Pinned Commit** | `30b7fd23e0847b121b5dc3309218edd60523a5a6` (`v0.1.1+`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T08:11:16Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-45vf-gg5j-q7pq`](https://github.com/lataris-network/lataris/security/advisories/GHSA-45vf-gg5j-q7pq) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `LTR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `99738bd19a9ce6c4d207b86fb0d1332fff31d643b03c31650387ae2400aa515b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `f320d482936beada99aeec34476297540e5b1975242585ba3017a8c3b35e6bf6` |
| **Plaintext Size** | `2373` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000140",
  "key_id": "LTR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "99738bd19a9ce6c4d207b86fb0d1332fff31d643b03c31650387ae2400aa515b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T08:11:16Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2373,
  "plaintext_sha256": "f320d482936beada99aeec34476297540e5b1975242585ba3017a8c3b35e6bf6",
  "salt_hex": "71aff13d98241244e03d77ce24a04f12cd9b6ef5ddfd1b1756fe95f777be332a",
  "nonce_hex": "ba57c9e4cca3906b0c371c78",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000140|2026-12-29T08:30:00Z|f320d482936beada99aeec34476297540e5b1975242585ba3017a8c3b35e6bf6",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `LTR-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000140 --key-hex <256-hex-char-LTR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id LTR-2026 --key-hex <256-hex-char-LTR-2026-key> --write
```

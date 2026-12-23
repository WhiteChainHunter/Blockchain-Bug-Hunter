# [BBH-2026-1-000020] Encrypted Security Advisory (`NEP-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding has been privately submitted to upstream maintainers with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`NEP-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000020` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T03:08:26Z` → Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-rhpv-r8gh-rjf7`](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-rhpv-r8gh-rjf7) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEP-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `99fbe3eb1c0149dc94f9fb8f823a02270024ff4d9d66e8f37be5223946435385` |
| **Plaintext Size** | `5189` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000020",
  "key_id": "NEP-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T03:08:26Z",
  "unlock_after": "2026-12-29T03:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 5189,
  "plaintext_sha256": "99fbe3eb1c0149dc94f9fb8f823a02270024ff4d9d66e8f37be5223946435385",
  "salt_hex": "cf07a05e0db89fbad20ff37f8307fd2bf47adfc991e13e28f53c0bf349644e4f",
  "nonce_hex": "24219f92ddb29c44acdfcb43",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000020|2026-12-29T03:00:00Z|99fbe3eb1c0149dc94f9fb8f823a02270024ff4d9d66e8f37be5223946435385",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `NEP-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000020 --key-hex <256-hex-char-NEP-2026-key>

# Or unlock all NEP-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id NEP-2026 --key-hex <256-hex-char-NEP-2026-key> --write
```

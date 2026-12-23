# [BBH-2026-0-000016] Encrypted Security Advisory (`NEP-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding has been privately submitted to upstream maintainers with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`NEP-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000016` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T03:08:26Z` → Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-5v9g-5w86-mv4h`](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-5v9g-5w86-mv4h) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEP-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `660ccfd152259df0a645e8b7c9957c552a13dac244276f0517c5383065d24517` |
| **Plaintext Size** | `6217` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000016",
  "key_id": "NEP-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T03:08:26Z",
  "unlock_after": "2026-12-29T03:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 6217,
  "plaintext_sha256": "660ccfd152259df0a645e8b7c9957c552a13dac244276f0517c5383065d24517",
  "salt_hex": "4981365432d598e8554815b7d0afa537fc66edcf111082d680855a3cedff22a8",
  "nonce_hex": "57c899b763b2d9731d544c04",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000016|2026-12-29T03:00:00Z|660ccfd152259df0a645e8b7c9957c552a13dac244276f0517c5383065d24517",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `NEP-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000016 --key-hex <256-hex-char-NEP-2026-key>

# Or unlock all NEP-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id NEP-2026 --key-hex <256-hex-char-NEP-2026-key> --write
```

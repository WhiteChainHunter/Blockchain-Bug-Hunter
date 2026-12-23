# [BBH-2026-1-000018] Encrypted Security Advisory (`NEP-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S1 (High)** finding has been privately submitted to upstream maintainers with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`NEP-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000018` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T03:08:26Z` → Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-vhpw-4pc5-m9m9`](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-vhpw-4pc5-m9m9) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEP-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `4909a3a24894391d7e824a9bb0c417839c321d1902b1da667bd417d98744707a` |
| **Plaintext Size** | `4287` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000018",
  "key_id": "NEP-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T03:08:26Z",
  "unlock_after": "2026-12-29T03:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 4287,
  "plaintext_sha256": "4909a3a24894391d7e824a9bb0c417839c321d1902b1da667bd417d98744707a",
  "salt_hex": "ae26df6a7a87b33897b04628381939dad3a8a0c29a6afda1730812d6be62f6a7",
  "nonce_hex": "f6b984597bc98f301702e664",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000018|2026-12-29T03:00:00Z|4909a3a24894391d7e824a9bb0c417839c321d1902b1da667bd417d98744707a",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `NEP-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000018 --key-hex <256-hex-char-NEP-2026-key>

# Or unlock all NEP-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id NEP-2026 --key-hex <256-hex-char-NEP-2026-key> --write
```

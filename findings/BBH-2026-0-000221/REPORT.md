# [BBH-2026-0-000221] Encrypted Security Advisory (`INIT-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding is submitted privately to `initia-labs/initia` maintainers via GitHub Private Vulnerability Reporting with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`INIT-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000221` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [initia-labs/initia](https://github.com/initia-labs/initia) |
| **Pinned Commit** | `4fbd602e218b4e902d2c62bedd5d7b1263db47d6` (`v1.4.11+`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T09:29:18Z` -> Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-48x2-hpjg-jfpr`](https://github.com/initia-labs/initia/security/advisories/GHSA-48x2-hpjg-jfpr) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `INIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `da0e4368e73d5e6754efa3c260fd662442da880930ebe426f90fae46814f384e` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `9e2c902d52005623de3ffe46091e39fa03451617aef55eb64a2d748f44a04e76` |
| **Plaintext Size** | `3882` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000221",
  "key_id": "INIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "da0e4368e73d5e6754efa3c260fd662442da880930ebe426f90fae46814f384e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T09:29:18Z",
  "unlock_after": "2026-12-29T08:30:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 3882,
  "plaintext_sha256": "9e2c902d52005623de3ffe46091e39fa03451617aef55eb64a2d748f44a04e76",
  "salt_hex": "bb3507abce363044ae85c0105cf45d71de18a0273e6f430aad5a3e2cadd17386",
  "nonce_hex": "33ad2d454c25dfbdf7dea023",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000221|2026-12-29T08:30:00Z|9e2c902d52005623de3ffe46091e39fa03451617aef55eb64a2d748f44a04e76",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `INIT-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000221 --key-hex <256-hex-char-INIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id INIT-2026 --key-hex <256-hex-char-INIT-2026-key> --write
```

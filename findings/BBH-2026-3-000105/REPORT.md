# [BBH-2026-3-000105] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S3 (Low)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000105` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [soqucoin/soqucoin](https://github.com/soqucoin/soqucoin) |
| **Pinned Commit** | `e7328e85e6dd62b0f418d37396f5db5fe7974ee5` (`v2.5.x` / `v2.7.0`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | Extended pending fix (Sealed `2026-12-23T05:36:32Z` -> Unlockable `2027-01-15`) |
| **Current Status** | `acknowledged` (awaiting upstream fix) |
| **Upstream Advisory** | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SOQ-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `db86d9ba5716489a87f0d7a5e848df017efa8f181a0fd11641eada7d917d51c9` |
| **Plaintext Size** | `2508` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000105",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2508,
  "plaintext_sha256": "db86d9ba5716489a87f0d7a5e848df017efa8f181a0fd11641eada7d917d51c9",
  "salt_hex": "c0b868c11d8d71bff9a6b4a57fe0f9a17419b2863f17c722b831d261cd540e7c",
  "nonce_hex": "cc389220c09ae6a09114d522",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000105|2027-01-15T00:00:00Z|db86d9ba5716489a87f0d7a5e848df017efa8f181a0fd11641eada7d917d51c9",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000105 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

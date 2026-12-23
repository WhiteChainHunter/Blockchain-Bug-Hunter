# [BBH-2026-3-000106] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S3 (Low)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000106` |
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
| **Plaintext Commitment (`SHA-256`)** | `4f9bf46f3fe82296d181049aa9ed0f1afec4e0e722b9101927023307f1b19608` |
| **Plaintext Size** | `3262` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000106",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3262,
  "plaintext_sha256": "4f9bf46f3fe82296d181049aa9ed0f1afec4e0e722b9101927023307f1b19608",
  "salt_hex": "a91962769eeb27fd4c7522a02ec4648c6887629848c6848e3baf3e70b242d0d7",
  "nonce_hex": "c7e705bb586b0503ff370e5f",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000106|2027-01-15T00:00:00Z|4f9bf46f3fe82296d181049aa9ed0f1afec4e0e722b9101927023307f1b19608",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000106 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

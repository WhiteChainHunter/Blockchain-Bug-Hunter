# [BBH-2026-2-000100] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S2 (Medium)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000100` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `354f738436fd8576d30af043a2b0a1cf8c0be8f7f7503554b0e349a65c6d2099` |
| **Plaintext Size** | `3524` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000100",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3524,
  "plaintext_sha256": "354f738436fd8576d30af043a2b0a1cf8c0be8f7f7503554b0e349a65c6d2099",
  "salt_hex": "8b9ef11be96c38bc3a28f9cbc1772ad43676d21fc87f04ef46ce410266ea2c23",
  "nonce_hex": "7579152a9b2d659724f74554",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000100|2027-01-15T00:00:00Z|354f738436fd8576d30af043a2b0a1cf8c0be8f7f7503554b0e349a65c6d2099",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000100 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

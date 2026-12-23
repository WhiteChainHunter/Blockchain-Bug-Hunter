# [BBH-2026-3-000107] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S3 (Low)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000107` |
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
| **Plaintext Commitment (`SHA-256`)** | `91a7745d216d1bcf073d28d98c54e3571d212bef85d228846f1ea42cd868149d` |
| **Plaintext Size** | `3550` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000107",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3550,
  "plaintext_sha256": "91a7745d216d1bcf073d28d98c54e3571d212bef85d228846f1ea42cd868149d",
  "salt_hex": "abd0a0681333611e875695149dbfa43127267b1d769f42005b29b763a2fb1e94",
  "nonce_hex": "9c5d07e1bf68e58c107dbf93",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000107|2027-01-15T00:00:00Z|91a7745d216d1bcf073d28d98c54e3571d212bef85d228846f1ea42cd868149d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000107 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

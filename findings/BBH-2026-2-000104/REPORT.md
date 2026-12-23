# [BBH-2026-2-000104] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S2 (Medium)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000104` |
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
| **Plaintext Commitment (`SHA-256`)** | `96110e248e1b1be4470b5d50e163d68ae1c59a65509627d9006838989d00128d` |
| **Plaintext Size** | `2881` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000104",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2881,
  "plaintext_sha256": "96110e248e1b1be4470b5d50e163d68ae1c59a65509627d9006838989d00128d",
  "salt_hex": "51428cab203104869f8e41438aeb277c654856d93ad2fe0823c7f6510a450c06",
  "nonce_hex": "7da3bb98342be6f1d84ca14f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000104|2027-01-15T00:00:00Z|96110e248e1b1be4470b5d50e163d68ae1c59a65509627d9006838989d00128d",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000104 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

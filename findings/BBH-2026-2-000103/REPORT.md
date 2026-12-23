# [BBH-2026-2-000103] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S2 (Medium)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000103` |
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
| **Plaintext Commitment (`SHA-256`)** | `daee26f4e39ddc5177ad6e80515069a3b92df9fe3daf74ecfea43751234573d5` |
| **Plaintext Size** | `2882` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000103",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2882,
  "plaintext_sha256": "daee26f4e39ddc5177ad6e80515069a3b92df9fe3daf74ecfea43751234573d5",
  "salt_hex": "dc09b977d2475f8c10405e9034608d7858d49cb00679966eb178ab5aa203b6df",
  "nonce_hex": "ffb77d7131870158c354c602",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000103|2027-01-15T00:00:00Z|daee26f4e39ddc5177ad6e80515069a3b92df9fe3daf74ecfea43751234573d5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000103 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

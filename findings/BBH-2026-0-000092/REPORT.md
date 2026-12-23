# [BBH-2026-0-000092] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S0 (Critical)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000092` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [soqucoin/soqucoin](https://github.com/soqucoin/soqucoin) |
| **Pinned Commit** | `e7328e85e6dd62b0f418d37396f5db5fe7974ee5` (`v2.5.x` / `v2.7.0`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | No (Pre-activation / non-mainnet-active path) |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | Extended pending fix (Sealed `2026-12-23T05:36:31Z` -> Unlockable `2027-01-15`) |
| **Current Status** | `acknowledged` (awaiting upstream fix) |
| **Upstream Advisory** | [`GHSA-hh9f-xmjf-xqp9`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-hh9f-xmjf-xqp9) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SOQ-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `3ff367445e143d51c52078fd67bc1e7c42924177b7eb9b8a7092d542b4985db8` |
| **Plaintext Size** | `5878` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000092",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:31Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 5878,
  "plaintext_sha256": "3ff367445e143d51c52078fd67bc1e7c42924177b7eb9b8a7092d542b4985db8",
  "salt_hex": "3e110ae6742eb104d887f200939e386c64661b9bdf4822d0fbe3564edebe4882",
  "nonce_hex": "f9dea9903f6babf064524ce1",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000092|2027-01-15T00:00:00Z|3ff367445e143d51c52078fd67bc1e7c42924177b7eb9b8a7092d542b4985db8",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000092 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

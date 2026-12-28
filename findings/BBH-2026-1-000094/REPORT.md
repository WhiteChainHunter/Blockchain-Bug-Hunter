# [BBH-2026-1-000094] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S1 (High)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000094` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [soqucoin/soqucoin](https://github.com/soqucoin/soqucoin) |
| **Pinned Commit** | `e7328e85e6dd62b0f418d37396f5db5fe7974ee5` (`v2.5.x` / `v2.7.0`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | Extended pending fix (Sealed `2026-12-23T05:36:31Z` -> Unlockable `2027-01-15`) |
| **Current Status** | `fixed` ([PR #219](https://github.com/soqucoin/soqucoin/pull/219) · [`1b8eb2ad`](https://github.com/soqucoin/soqucoin/commit/1b8eb2ad608e502e779eee8b31e80cd7768ad99a)) |
| **Upstream Advisory** | [`GHSA-2ggm-vwvw-mp6v`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-2ggm-vwvw-mp6v) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SOQ-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `408d8101e7eb859c7f534222bae247d8bf8a0de9ed8e80e7e9c6a71b50db82ab` |
| **Plaintext Size** | `3948` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000094",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:31Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3948,
  "plaintext_sha256": "408d8101e7eb859c7f534222bae247d8bf8a0de9ed8e80e7e9c6a71b50db82ab",
  "salt_hex": "1ecbd29b95f491e2216bf6e641382fe1e15bcc5fbb2b284941c439c79a5d8497",
  "nonce_hex": "15bcd800cb8704a48746d602",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000094|2027-01-15T00:00:00Z|408d8101e7eb859c7f534222bae247d8bf8a0de9ed8e80e7e9c6a71b50db82ab",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000094 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

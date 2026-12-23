# [BBH-2026-2-000099] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S2 (Medium)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000099` |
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
| **Plaintext Commitment (`SHA-256`)** | `8160316e2a6ee451fd92fd9fe661b24ab61d6a2c8e3704ae895017cdba0904c4` |
| **Plaintext Size** | `3427` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000099",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3427,
  "plaintext_sha256": "8160316e2a6ee451fd92fd9fe661b24ab61d6a2c8e3704ae895017cdba0904c4",
  "salt_hex": "38eabced10aef83a3c8abe57b6e8129f57429b68e85ae39ad48ff916bebec81b",
  "nonce_hex": "1c5090c6cac67156fc6b90e7",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000099|2027-01-15T00:00:00Z|8160316e2a6ee451fd92fd9fe661b24ab61d6a2c8e3704ae895017cdba0904c4",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000099 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

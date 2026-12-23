# [BBH-2026-4-000108] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S4 (Info)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000108` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [soqucoin/soqucoin](https://github.com/soqucoin/soqucoin) |
| **Pinned Commit** | `e7328e85e6dd62b0f418d37396f5db5fe7974ee5` (`v2.5.x` / `v2.7.0`) |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | No (Pre-activation / non-mainnet-active path) |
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
| **Plaintext Commitment (`SHA-256`)** | `67bd3f9e1bd32332e3175936c338062b1e00ef937bcfb4097d42d3911c9ce961` |
| **Plaintext Size** | `3351` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000108",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3351,
  "plaintext_sha256": "67bd3f9e1bd32332e3175936c338062b1e00ef937bcfb4097d42d3911c9ce961",
  "salt_hex": "b6c1bb0e33968d106e03845ebc8f9016e6bf59961ab2d16e9da57636bd3e05a9",
  "nonce_hex": "dcd6625893793e9910b4cca5",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000108|2027-01-15T00:00:00Z|67bd3f9e1bd32332e3175936c338062b1e00ef937bcfb4097d42d3911c9ce961",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000108 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

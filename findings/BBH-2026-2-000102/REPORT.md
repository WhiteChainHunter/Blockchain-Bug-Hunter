# [BBH-2026-2-000102] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S2 (Medium)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000102` |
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
| **Plaintext Commitment (`SHA-256`)** | `1b749649b610e0b0c2ca97aed81105647edaa18a09d54a14841e6013d7ec84b5` |
| **Plaintext Size** | `3329` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000102",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3329,
  "plaintext_sha256": "1b749649b610e0b0c2ca97aed81105647edaa18a09d54a14841e6013d7ec84b5",
  "salt_hex": "324d0d46b5777cf90d24123e6779e0055eb7d4997105803a03218e7cd99bdcf7",
  "nonce_hex": "cab85b4a3ce94bb48cb32853",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000102|2027-01-15T00:00:00Z|1b749649b610e0b0c2ca97aed81105647edaa18a09d54a14841e6013d7ec84b5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000102 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

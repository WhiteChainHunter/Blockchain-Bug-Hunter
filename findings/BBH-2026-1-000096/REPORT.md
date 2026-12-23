# [BBH-2026-1-000096] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S1 (High)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000096` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `3dee3b92d055ba27ea58c8e3e20ab1436abe7ace1e199af6154533c56c0474b3` |
| **Plaintext Size** | `3303` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000096",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3303,
  "plaintext_sha256": "3dee3b92d055ba27ea58c8e3e20ab1436abe7ace1e199af6154533c56c0474b3",
  "salt_hex": "05c031d367d80bd733d147ab50064b98680ddd2b73e91b97888393c3c3011056",
  "nonce_hex": "823717a77549efaf1bee59b5",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000096|2027-01-15T00:00:00Z|3dee3b92d055ba27ea58c8e3e20ab1436abe7ace1e199af6154533c56c0474b3",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000096 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

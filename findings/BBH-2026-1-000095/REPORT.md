# [BBH-2026-1-000095] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S1 (High)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000095` |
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
| **Plaintext Commitment (`SHA-256`)** | `e1631f1f475596d639a3cd966a69570f5ed1dcbad33794733bbd484bafb65390` |
| **Plaintext Size** | `3481` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000095",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3481,
  "plaintext_sha256": "e1631f1f475596d639a3cd966a69570f5ed1dcbad33794733bbd484bafb65390",
  "salt_hex": "edf2fc0dc5794e4c3758a953fd2f935c27aa0a05dc8d365331f89ad85270493c",
  "nonce_hex": "52d474a3a4deecf8565f34e5",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000095|2027-01-15T00:00:00Z|e1631f1f475596d639a3cd966a69570f5ed1dcbad33794733bbd484bafb65390",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000095 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

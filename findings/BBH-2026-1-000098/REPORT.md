# [BBH-2026-1-000098] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S1 (High)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000098` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `868501dfe30c940090afce79e235e67219ee60872bd60f9341631bd121212a31` |
| **Plaintext Size** | `4140` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000098",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 4140,
  "plaintext_sha256": "868501dfe30c940090afce79e235e67219ee60872bd60f9341631bd121212a31",
  "salt_hex": "ffc9f06deebfeb06529811999b51c23aeb228f7f8eec53601a16b973f2dd20ef",
  "nonce_hex": "3e36dfd791e26832dc6efa83",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000098|2027-01-15T00:00:00Z|868501dfe30c940090afce79e235e67219ee60872bd60f9341631bd121212a31",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000098 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

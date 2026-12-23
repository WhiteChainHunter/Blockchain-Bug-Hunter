# [BBH-2026-2-000101] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S2 (Medium)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000101` |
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
| **Plaintext Commitment (`SHA-256`)** | `f3a9352bca8123c848d4cc70b7a736c8d25550159665ef1863cfb24ec66e10ea` |
| **Plaintext Size** | `2779` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000101",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 2779,
  "plaintext_sha256": "f3a9352bca8123c848d4cc70b7a736c8d25550159665ef1863cfb24ec66e10ea",
  "salt_hex": "1f721c7d5f382ce61368d82bfdeca759026da5e3fb4e6243e2811d4b20c1e4a2",
  "nonce_hex": "251957d04f3bbca47c20c56a",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000101|2027-01-15T00:00:00Z|f3a9352bca8123c848d4cc70b7a736c8d25550159665ef1863cfb24ec66e10ea",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000101 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

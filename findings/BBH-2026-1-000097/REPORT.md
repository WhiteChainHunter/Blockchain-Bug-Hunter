# [BBH-2026-1-000097] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S1 (High)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000097` |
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
| **Plaintext Commitment (`SHA-256`)** | `bbce9d6420ba5c22708e741dc31f32706618c113b2b9d75a82fa685c5d3836f5` |
| **Plaintext Size** | `3451` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000097",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:32Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 3451,
  "plaintext_sha256": "bbce9d6420ba5c22708e741dc31f32706618c113b2b9d75a82fa685c5d3836f5",
  "salt_hex": "c9f50f64de4537b6dcfd1b6d570095694d27d09b1c92658163aa3e63d39f70fa",
  "nonce_hex": "f417ef2fc5acb069da3950d6",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000097|2027-01-15T00:00:00Z|bbce9d6420ba5c22708e741dc31f32706618c113b2b9d75a82fa685c5d3836f5",
  "ciphertext_b64": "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"
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000097 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

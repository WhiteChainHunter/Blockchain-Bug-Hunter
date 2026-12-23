# [BBH-2026-3-000382] S3 Low — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000382` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [alephium/alephium](https://github.com/alephium/alephium) |
| **Pinned Commit** | `29da7fe23ccf8e7a07e2c008aa53082c487e264c` (`v4.7.6`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-4p9q-gfgq-47m9](https://github.com/alephium/alephium/security/advisories/GHSA-4p9q-gfgq-47m9)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ALPH-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `693739c41b04b73200bbf5ec578f28b7dc90a56e9ec868ac7802f67a2910200b` |
| **Plaintext Size** | `1107` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000382",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1107,
  "plaintext_sha256": "693739c41b04b73200bbf5ec578f28b7dc90a56e9ec868ac7802f67a2910200b",
  "salt_hex": "7aadcca0a4ae9d6b7195676ccf794cba7b49667109c6507934afc6b3caac3d3a",
  "nonce_hex": "efb61f9886c8012d236e56a4",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000382|2027-06-23T00:00:00Z|693739c41b04b73200bbf5ec578f28b7dc90a56e9ec868ac7802f67a2910200b",
  "ciphertext_b64": "vloO21mqQQeotSfz1A8PYJDe03MqNBEDKTut7uZVc/W0B/anQrEqnob5k8n6Zq0mcx91f88KRGjEdI9TvhePnXNtlb+OgpnTOCqXOJXxMSh3Imp1DRseytwknWJTCZbGOmRaHykIucQn2tqjoBrkH8o8W042V3u5RxT+P2pDZQOhL50wKwMF803wtmRHyvXCyhBNshF4vSncThN8+ZbqGxQCR+D5i8kj10PudXNdWxX5BV1Z09Itvy9aHh/+tL+Yw4oma4iEvHJTl64P+1fnr7h0HBGO55+LZHjPpp0UG1Of8KXu27AdUcgagrpgDDg4vdu0tQ0ngn/aB7lE9Q8rCBuQW/FxG0S1Tzja1ibYVhDUsV33VLZrZZnkGqzF/hh1uWp9NWvvL+itDzFxh+w2piBBOogjpRCymjyHg+nqw3tjoBzLyOeDkNRa7ybYrxPa+ylfGFnez2b0fs3gSAtShvZBBALF6/gDxnH2x4mNhHD+akER7Ts0tR/cyMrba+CGQ7J+o81UKvjmriL9dZLU1bcNnnKeVMa2PgQ6YhZV+EiuzfFSZSFTNau4DT1K0IIkG2JU76MyfntQp0rv9GVIAX+FaRzeqLO9Ah79DjTBiM7vTVwmq+kBpDzvjlpaGmZ6uUth9CtAGpco7e2bN9vLvnP5kTEl2cXmom6TXH9pl4WgyFLM9O9hKMbf4v8Y0gCGtIWaVhuwMtL7yoeOZ86Tn6xhmnJazLIoJbE/Ci5T8WU5JpB7i+9lXfPQGpefhHRE7ZNFdcfUdS+yFcAVwLMvJjUnDOldyT3VTXZBlgls2ygqGmKya85VyQUpxm91f1PBA6vLP1hPSJhyLDtY9XAhXXgCpS4RMGmma7TnvV/gyzsZjWFwFaEkkS37Sg5MAFNECd+u3DPzLaZMTTtZjL8+6jatvU9TyRhvNgeaorRdJrp1GPpz+xXUpj1zD/2k8+aVRr2SlBYyiviP2uZcCFlFojhm4yG1RrWXWLaUYfRwmwFhRq3iQ5zcCTpgG+oZoy9i9VP5mlHzxtZ7ULXsiI7KsNo0WdA8NFDglSsNR4yYbzmDuTsOfKnJxaGEDZHA00osolMmqW0Si8giRhaRLvnaIGD2zhV9hLiKhZWOTa3uD6TiVUuAN6224yJJg5Yq6HLQP7ACBARfKlnP0emfVrNQFkszU2qFyGnpLa0YDV9aogGq4b0JbW5i8wgI2RcxOBdZlTaaM8hjZRjdHMTRUi5YoKqZwnwYOtWc4iev31DjpU8oLFYu4bbqFecC4rmZ79072R1oU2aheDZfKMyWS/yv/wRlZqAmktgmBPCd5EXlv0gvR4Is7ODGej5eftTji+/tWmYhl+D/U05Mf9bC19Iqmrc7b9HjUsuKpT4CeP4TE6VoVl9GVvHPRB8YD8hFDjlUX0PeVA47rt8y1Dc7sufX7oTU3/D2mD/CX/FiEg9h9XpmTSCIcRXVbUunoeY3p/YwjT3+Niz3mg83LQ3eaLmkXhU1hw=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000382 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

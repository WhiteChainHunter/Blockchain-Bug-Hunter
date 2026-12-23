# [BBH-2026-2-000399] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000399` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b59bc1cc256cc1196fdd8d81ffda9c3b962ce585c63041eff8e14879ea8d123f` |
| **Plaintext Size** | `1429` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000399",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1429,
  "plaintext_sha256": "b59bc1cc256cc1196fdd8d81ffda9c3b962ce585c63041eff8e14879ea8d123f",
  "salt_hex": "ffe9204f798899914070779fef13908224d4590abcbdd6e4fb5f594a269380b3",
  "nonce_hex": "5e4ee37b5dd6bf51fa8866db",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000399|2027-06-23T00:00:00Z|b59bc1cc256cc1196fdd8d81ffda9c3b962ce585c63041eff8e14879ea8d123f",
  "ciphertext_b64": "ZVGkLxXeS9zhaGz8YO6VRVIdSno8t1buP/cjDJHxIbDk7ukOhKn2umnCUMWvhz1PH6Mk219Oxd4HFxdszzzXX+zJYFo0P5KGvBUHXDedkEnDAW+Gy4OCAgpdGruyYxcSF1JiR9aq7Sf2zYMdTM/aQg6+4v0AgWcLZaNx+O9JZfjK/6+zWb033FXURTOMD25/h1zLDIguadKIGWHC435TPEMMFl+YJvQcC3y9OlEZX4Wjs1IBTA+j5ILwikffRwhvhHa2WOBknF0atEEtqHweMPBiKnor55Yfb2nsipg8bz+N4l1K+zeoLJEt4nQo2kHJ0rV89oM2xfe+Hu0kCUDU6HoqzwcVdbLtc6KP8NB1kYwuDyIXz6kR2fE78hMDePgB1YI304MT89LN+w5hivzY+HU17HFd0ZMQmILHmWCoe7GwJzLJVl1E7jGcTRHDvRum49UXW4+xO1/CVxUyKgjUBsd7LzmcdpevAzZvhfA1T4LoRgbqnCQ76UCNuWNuA8+zs/UYknjANeGydnVkxAwcr0xg0ZGPAJ9e8vejKM0Ski5EH2BoZpF6Pem59uJqQK+cqFXQ5nHDk5VuX2yXx6JuDLtEWHSPMflzgnPDrZFynXyoSTrU+uI+mbaC9RqVrHkR3gSgRIMqJmtQCmj/skUCC1ULqfC08gs8C1WKYU5k/XJblpthUO3YvzsJuRtfq0fj2CJgz+2EaWXj/Apc88mKsIqi6g5skKH8YUJp8sbV9036jCvcfItA9gsS2YYGSG4b2fGhn7YEl1Cdt6z1hYRxbXDloK9gUVypSCBBKrr6C7Z3w3n1F9YKnxiFqzkJ+gSeTM/Dar8LvTzd1X0j01jLBPILMFjugp7iSNJ6LPheYFOIyqCpu1ATSVrvWpWWGXuqZY96yO0wncV2huv0Q57t7s+wZO6NFYc68ta3pEO8vuX/TKIqk0bCmJKViVae8uOzbwBTOpHcrnwa7hkrt+Wu4KKvk2mhYBVaDJ7R3ua100AvcWqcIytNEUM5S2vsrqOWvrmQJJ+9SEMNjI+JK1/Ze8PiB9kLhUFKymd2EIhXv64fEibp2QSZfEvbx9wr7mgi6buGQ6rhSuCn1cmZDMQGXj8b5jVFItlATgI6KAqqMWVznx5YJOEPq6TCt9xFduYiGiBMmM4Or9ehrtHFFodjm2LToReIwfEt5gBm52PCbNNfRLaDXUpoKd5z8t8eQe4p3jBd49OxTk1QKYrgFxDY60DIy84KQO7cXTNeA75YFVsCUF7f/X2YTA42ylFJ8liQhHoQPZjOuNcCkrAVL0BUNf0BJACqVfuxLIwF5tzXBwwO5GyUV/v51uu/Ihl2gMOkOe3n9Lrd+OF0cls+m2YXGmp5Xymbf+TPcDtEUU7D2lmUdKoP1szyzdGMPaZbCSpZsuQqlz83rVUi8jjHYmQM5wCdFFwF129Tmq/xyZBhbkwC2rO6fT+In6xMZ+A+4UtTMoAbYaG+yRvFLBjn0EM5KSwJ7iFo4yZqOErQnxgcxNMXvcbOHv22bKE7a4FF3wPrz+wQxj24wMknJdoRrpvRrNDqaMaYmDZ8Y6kDQoDmvr2lp4aKP9JGPs2B5X/rBrYNaSVqv5jDcTVHfIpctcw8k+6XDqTLT4Km9VImEOQ5Z6O2kG3/Y7P4e5umcUDky1rbsXT7zNrtC1wxu4TB1IsH8o0kScXQUS+5XGKbEKbrbc73YrWLOdgSd344h1IyBxM4PWBiaxv4twyVLq0sLrGNyHx+DIPEzXEdOtvZZivVAl/fP84plVd6Gzd5YI4NRKLkZNWC9tLYkWbsgmuk6aBFjwQwHUgKeCeLVO/Ke1mTh5kjdgCJFS+qku3/z2oxgm3q7+pEVdJXCh0uhBVFkE/Olgd+/NN0KOBYPXtXvTMugX3XueMKgkvq3QTFB6VqSfVKtgpZoRk="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000399 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```

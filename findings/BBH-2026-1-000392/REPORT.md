# [BBH-2026-1-000392] S1 High — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000392` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `282bb1e4df56e142c977e0a09d2022a71bb1cc321efc1d197c3a5c907e768bd4` |
| **Plaintext Size** | `1928` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000392",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1928,
  "plaintext_sha256": "282bb1e4df56e142c977e0a09d2022a71bb1cc321efc1d197c3a5c907e768bd4",
  "salt_hex": "e100e64d9436d7aa80295da9acb20f262ac541d02f3e697e6f18fe8e6c93e29e",
  "nonce_hex": "7265d92785b2f773b0a93582",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000392|2027-06-23T00:00:00Z|282bb1e4df56e142c977e0a09d2022a71bb1cc321efc1d197c3a5c907e768bd4",
  "ciphertext_b64": "77C0NtIM3JPxdFG4V+E2hvElZLB2usc7VxiOiyi1UeE36st12enPG2OLO8jCAi4lB0vHXC5oJvlUoVAfwRkeZkYoaStXprvkz4Envf6r1ZCtw2hjpZATFtkt2C+eJhv7kX9D9i//zpUNNvt5nQk/eUqST8F1JOX0NtGRQ6H+PBXPrwi3D9F61mvGr+3yMFd6g+p6HWQ3yKs8wuXM2Q7/zG5gaB1QcBFogDOMiSgy9YX78K6TyGvuKRsCW7Wxkq5WYRdT8FAEXULkv3ZY7BzqRszNu7zylFMCgFSnhnqFwLwJFfcHy6mwr2rmCnzf4/ZVQmShyQyMyN8fOvfKRxr438UANliT9lPTeO80FzRRocH3RKJYeU2hW5sfMSlyrVNlNetwmlAd3wspZanXCMI2AnX8EjaDxVz6K8WC2bxXu6Z5499Ne7ljac9CAI3wXLCTV7AkCwjCXzeIT5WJQHry8tU/dMo3AFEFgf0ImhziLKn0rJSblvNW9ckDBSMYg318tM0kYqxRPm7ZZMr8au7+yw8mSFCnS7vjDmVVgRhlanuY3+5LdwkWsOG1bpZb97oGPYWrpPVrZcrd8DJsoGXlLNbuBEpUVmB3YRjjrpDDDzIJCq7MbFOc3rs/C+isW443YEY7cq00Qzl8d5z06WD9InodFG7QZH96fYS1YarjKcfM6XspFZrawe0VH2y5HqObotaSCSXlbpOVsUTv1T5l+wUwoD+VLVLLtbhwLzWSYr6XNRwbDJj51lhREbgY9WRqLASxK/2a3yydCpLLF/aZ0QMSxEbdCepmIy2a6Cw9bC8vGfZnvhBWV9Lk+igjpUaV/zc4tjZqlK4zgVL/HzEs5VagQMIJFZuo4qSYsSL8ylP5f+giJevS0Az1UKlPmTAEB21gErcTIYJsc2zAJVjUH8pn1OZozBdQRI48tdJi7Ekyslg1MifscJD5FWb4A16yZ3AUK19Tiuz2KjQgPUzRY4LFU0X41t/9CnFcBrKUyGmITxzv6Ijklwgv0Se/2FtAIFS2Ac0/uc1sF+1uR/vTUWwj7ep7wJjJnHwipQhq6HqsPWHyvD9yxbFoDFImt/DjZzytK21ul/2G/+ysMLVyo+NEvnbpQxfc0sz2PFq6UnpeWSGU0Ru6d3g6kOcpvZ9+Rxr323X3PylP2FLnfn+r0pFNYMKlAmrJUVJKUCLIwh4XICy/9Rdsg/n+a8F/6tX7mjVw0WSmpQbVsP2AvsT39BJcghuC8sGpblNORWyDPpD9naJ7G0d0pDhlaUp8KLTL7DAIh6UfYA04FcQZvW3WfIf1HZ/pxxriJLu/hEpkZbkFfjoVVHredcI5gstEWFf0o0XVuttsNPm3wXhQsQsnrCaqxW3Dt+E3kED7O3K8bxqpkZInavFG5mhf+nq8w/yHO7FA/q5PoJ5bd36HoDHP9ZHlptKHl3K/JeJX87zOxoT2t3nPL70s2R2aWf8keIcl+bFcM1hwIKVnRdD3CXM8CRw6O3BLA2quemkMhA1wBAgOLTDT4VeSDnrCsH2mGwDTgW0KzG3SAIwlZPjoSBaPEoldeW+p+ymlALx5m6Y6I6GecrA2TAeIgmJG7xO5TpXY7xCalEzHmy/vyX+bNohzeN5eXzT59sQcw59wdX+rR7BKKxDtcM+dPPpBLO75B/nGj7J29T3tM/tqyCMT3WevVddGUE9jZdiCaKVCCidSCrPp4FpRd1e9CN6pBfX2nNnQ2XF/q0pj3CZuE7EbdOBSPaerxFhFxq0hw3GPmZdGsjffLOf4eeFOTyMpzzjg/1h1ABHcR0fDjDPi4aAPp6KIAEolBSp87ypkaNTHYu469c4reJRxcfi5Y0mvOOQdTaE039r/qlkdlY4ZxGOdbR0sp+G3lpr51wg5SW/dKDQ4jHNVKB6vD20m01RylsPtisHShY7eHzkm3GUAwPnv/BeykrjaoyRpy+9OChr3CLuVTa4SntJvpOPEupTaNLwIVbrO6zM9Ba4TEewSnVki3zJziFAaULCESR++2pLqeieudXbtMx5jOcdoZ8rHxoa0D41ZOvMYpw5yY/rRme+jMkZmg382Xa/rDCHiD9bwLvvCVuAvvYQyYCBYuDL8ikdbN5r+4tupIA0h5XC04ebKXMB/489k7XT2/izhKtYZGsjFLjrkxISVeqqC1JtOrvY7N4n89eohZ2emNc30fUodQ7dmGVi2i5Oyawjnxdh5KMQreCC9LN+cCNDzrK5tfmuWm0ggjf/24HgE+ZeTfOzcrVp96DC8GXE8qxL1spUg4bRNGEJN2JL7LhEe56QpEfTpYDLQDIXVBH8eEN1ew8zD8OVWOBA9F+06YmDqn0AE0czA8ZY0xpgQuojbCJTxvcy4/Bm20F5ZvOGalIewLTK8hUwo1hGdXTlGaQyeCvnZntbw5UExBvuHCTrnKB/Ls2HPjE8ZRBDbKz2X/XOAd+RrN1FUZLvilbXzPzUEdOMPB4Q5A4X5cR+N50S+VHuUpYkp734MXcbfbNK3TSRnkKY6tnqk6YuUxEn5OqbDjlQ0bzz5lBiZB+XtemI8hi9SiJdTIgD5z18U6+61xlageMn31gOq4HuREZWcJTI0"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000392 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```

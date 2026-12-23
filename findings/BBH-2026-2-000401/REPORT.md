# [BBH-2026-2-000401] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000401` |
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
| **Plaintext Commitment (`SHA-256`)** | `251c26690c2ae1c900d726f85f8d945e6109190629ba117695b029b1000ffd57` |
| **Plaintext Size** | `1469` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000401",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1469,
  "plaintext_sha256": "251c26690c2ae1c900d726f85f8d945e6109190629ba117695b029b1000ffd57",
  "salt_hex": "6dbbb4923d15bbb4b35aecf4007474166464a0d31785bf4ee01c44b1f342dfef",
  "nonce_hex": "1263132f89ce3a3b5b61fd33",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000401|2027-06-23T00:00:00Z|251c26690c2ae1c900d726f85f8d945e6109190629ba117695b029b1000ffd57",
  "ciphertext_b64": "qh+VYDkuT9C12BNnVB84x6nn3EBtl6/o+n2dPdPrW4Ws7Af3qtYQMLEbMBx5xaftxyAFqgxnmNYfRzba5P3Fi0dm4mYZ8ZHfojhIj/XBF4agEvQzYi8SBYKKU5h1M9+qpuZwHZvtGJU7cons8DRKvo5P/qYoqLlafpwZooJeYg/omZNGVhj4jYapdCCXSiw3VL1oPNNy1ywlGjhXVqXsWWBQwp0AxX9J5KD93HbPSd4lkFkbxr+gTRm9P+/bZaBVZ/UmoWFhbzrid3R4jr/2KrllypvFPQ+XgnhsSLSlg6GgVgBJcxIIUh4V8Au1Ov818M6QJ7Ih/D+cDwzgyhFeDZqRk7h5OzkDZCDXIE3SfAmmL3Nqqt6PbAyv2IKte0XrmKGeHNg7dA2E26/14zMw6yQXMVaJ3BM81CpTambmZ7w3Kzj3IyXwOY/ALh4G93qp2V4dsXMLZezAV9LXD0I4NvnTNzKpL+4GukB6PvMh++AZF4N07jHlLXMzCIlMEC4nYZ4IrCt+EuD1jx+/MgFE3BFz6akzcG2mjaOpKtTXzv/TDVen1YpHSLnLEI86R/S8RchuyAXzszrymxQngXO+0phwssjTl60Hzl8E6j+HFjgTxYb3KH2s46G/PAT0ttkftIPp0odIQnfMIRe1apYtq5E7hetohPqRldu+0EccS3w0lPqXuk0lpIPFLAluFeYbHwxTK/TLSACju80S3352DLh4Ek3UPl9td4qWpN1q1nLmy9ppsWScMwiU56onO0YeTqQNtFtzWUuOwSzRFBBFBHh8hvwuKU2X2508wM8PlFO5WDfJcq/ey3dK9f/QsbSJApScn4zlzXk0j2WIQBzoUArz8ef9/k2RoPlwIP2xJMLPJNVsohze7vsAnENenB22f3PcIOd2BT/S1qzdbgmNJV/0El9yD99aCfwDAC+PzPj85zH9YUy5I+oyrJRnzGn3AuuJfTOVSdc/3TdkBOTJK/K8xZFEkgP7Hf4qm4qC/f1zQBNVorvviP7aQGaArMOdiMcoPia9gpsFdAvYxfYDIJv14eUXoG+RmgrMcDQZvlKHGihQ4Mr0EJDCshRaHirIgk6Smbla3qCXvfb21Hu/2792IaJ7pcjjm8JzSAlZpP+OuaPnUKHw0ueJq3vwbG+ChqfW87ZrMD8pdN8oDlzbGgUEBS6xIKcirBx/wIwpxWvApd5Gy2AvMlJcJ3j9w2ZCwD9ahRkOSEsNNM+WH3GvEeccaFa/M3LNg44V9KmAQieU+Pbass8DfHf2Er96car4MBroEeGiA4DKY9TbPhNniJ6P3ECA9rnJ1WjXWqkRONDiykGljnJO0caauubci3lTOagJ5kUbeZG7YZZuuNmvhZHGr/Gu9Z0fKGf+KK22caTE/tvJOIwBhJz9HWX/vUzME1OBYc9cN53KW9vM1e0JNEFupI5z1EEkt4/pV4WK2sz1cHS8i9QI5lSqPbsAcWHZbfyKAaOn6ic43xGHnxzFwZrVbnDKZkTwpOAB6W9DY5yrfhKNmQm+qZe1/6yplBuUmYAQUgdZbUBo5vqjWQ/c3vxlkhfeyPRUOZyCfc+fEA7VW9DTkZ+WPjZFx4MbTdQ+paUKQznfNqPMhFtsPnOy1A6WM7qOm482/cxcFGT8c80G2knhVuzVc/FxQT2RylxNCnL4U0LqWB4nTNwFgszB4AocLRVsgRCte10qg+aedwj9VLKTxXa6JGHnpC3cVozplLLij++QxdxxRamnp45YGYlj4wXcgWz6QK3GdiGzkPaKJXXguVKyhRltgjukBBhMWn581+Q/DLHNVFLluHlOva5tb1qjoTV5yEUZmepYxfU4ZHe1IiW8DJk79X1ZqAM0dKdJRJvnmXoDaXFYggcs6YN8Kd9IqLaP6Qc87mhHlJHTZ6F3+kN0iGwzPSrdpx+x2yggzOmfcXZocfb8RIBnclm909OEH99Xk2a+MEC5woaeNg+gFJXKgk27h+/g"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000401 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```

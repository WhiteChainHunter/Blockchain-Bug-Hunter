# [BBH-2026-4-000638] S4 Info — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000638` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) |
| **Pinned Commit** | `03d739f3e3c139a1808521a8ffad6d900b184abe` (`v3.1.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `4483f0286291e45b6ce2c74a6ae50a4e266dacda52c8b54f7321a2fb278d0ab0` |
| **Plaintext Size** | `1230` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000638",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1230,
  "plaintext_sha256": "4483f0286291e45b6ce2c74a6ae50a4e266dacda52c8b54f7321a2fb278d0ab0",
  "salt_hex": "10c25eece6dc3632e3e171a6fbb9da5b68137ffd1c0126d04f854760fe27420a",
  "nonce_hex": "6a1e5a9680f695c52d8e87f8",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000638|2027-06-23T00:00:00Z|4483f0286291e45b6ce2c74a6ae50a4e266dacda52c8b54f7321a2fb278d0ab0",
  "ciphertext_b64": "eJj5mU+hbzPsVaKGNcAu9OwwuG6yVyBTZnS/4Kkf5xsMVAsumDEkk5g3o2b44INOYSSVk3La7gAMIvk8pFB+PwJJNMg02T+RwczDEPyWhkF//L+0QWp9ncKIkqAIA6tBIGWSetvBMvZCc4CiM2/fmvQOknoQTEe74dLcPAQ1UMBU096RYpsA6eoz5KczGVzc0alDQAOM8CFdRBI6CC5r/LEIGQsUmjSI4oBdmgEBc2nXmOhkhf9fxX/J6C079f4nG6oc5PDA+lxxL5XY5D2E2/u9IN5oEmB79XAGMuxS2N76bhdrIa/AmOiy19LZscN6LBJeWNH8IagVhK58gGZ1/czHJiWnSu855+8upR3fVSpQ31P/kfWSVUiquedN1Auy77Xs6xmSglMVRk6Pq3Ezr16dvSigHyUik1z+xPIv2UK/9Q4PfrkZBPuJ7wFUYBH1ebziKVTuieSrIzDQn3vPOy0mlcnE3zRJobj//FFxHQF3FqsmSSVnYmATYxC5G/sqIE+rKiLJnb+YIA8/tIyNzS9n1hZC+zUN5shasOTVdCvJiHQVPuv4t8RZJWwwOQhpcspqb3HEozj2p3AKlvuOroeoPGPP0uZMCKKNAX0zcvGGmN0Ret5CXKDF+gOJRbwYeF+zjoHzWD3cMv+liPG3AfBtp1E5VZVlhbAfW59dq6dRv+ZdXIBpjfto+UeYN3Rr69xTrSl2U3yO5wqducUal7FrFMBmJ945wGvbNK2Q9e6UphwBFcTFPkbFUC3Gzr2RqvH2w17xPjHRzZi/nRmyd7oiwsReuhaUDvWpO+PGw3qEbrIZccGZVOalGe8jodjD0GXitFMDLYEcw3ll3hScoHlzS1UT8Bs9s8o+kmG7VbwQf3plPs09NVQGDIoINcrnh3WGxAikiNDLJ4ugmBLzptwQ3rmI1PLbXx3KI/wBNOJUKCMoovcRDVZvUsVa4PklYAQYwAgqKioj/3ECRo8dTgWvWNMxEybdwuC8fFsmZ1XmhN2VEIho4vomGmYmyLjGc3unIdTbhJO8R6ixlQLRxWQ0y2zYE/SsaIzzn/bwfY3ftmxdq4+rRUYtc6obmwJM4SK4JevyinU0pB1/kKcaAiJqthdysYxp7Mpc+jhqkUPZ7Jc5Ixw6BKbX90NXOXOOL5e6CdH5ei407es3t2Z5hTtFsKeA+FbUS55o6lvsY1kf4nuSequ6NhFeQMUiFuBopSoU9Nb9UFRg6cLE4TU4JXLfEcnD/FWGZD3ODppksCcXw/Uzfk7p/Py71XaRTN8URtsoGuva74czO3rOAy1Sk46bTZnlJyj6+gC2eu58sMBqUPNEWo2rPtkve4IvEds9wx3iW+/yv2CRJTA8XM43cS/34gMO4gWzie1nosLP2tkAHiAlrlaFiW2SnL1g9pJX/XXzPS3ystnBj/Ro55rtjazThrhDFVZp0wU8jnwzx62uGwv66y5qcXJ/QuMfEENa8OHkbGtUFOGEHXZ6ykFN/Ji3dHfVWHjuPWEmaXwSTs06RAzOoW6F/NK7mq8dGUhKqHJLiw7j9uLuDNqtkmIGuC8g1PulMaDxehVaKCZBWEGWPWewzpiKNW0EDw3bB0Y2lULA00/XeVuDulULCQLNTh4AlxSv7KWR+O6hpo24xljKq9Z+2/Avb2ZRmhMt5A=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000638 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```

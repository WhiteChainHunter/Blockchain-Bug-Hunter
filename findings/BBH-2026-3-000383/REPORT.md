# [BBH-2026-3-000383] S3 Low — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000383` |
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
| **Plaintext Commitment (`SHA-256`)** | `611e915070f11d7e408ed3515b22cb1203e8c36c256505289a09e201f0a5d707` |
| **Plaintext Size** | `1083` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000383",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1083,
  "plaintext_sha256": "611e915070f11d7e408ed3515b22cb1203e8c36c256505289a09e201f0a5d707",
  "salt_hex": "f807cba611e1f7649c91c0a9f862cc2975d20772e296ed9adf086625f26b9f25",
  "nonce_hex": "93392e1324eb02998f12a7fc",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000383|2027-06-23T00:00:00Z|611e915070f11d7e408ed3515b22cb1203e8c36c256505289a09e201f0a5d707",
  "ciphertext_b64": "GKaDKLmdVOAnNKmZThLtTJMzSOyJXYD9i2076Jh22B8yUeVYeTmZJs24gKgFGWLMIgaaqv1Y+5BUkIJCZbATG6Chw9e3kEDghImH0aMqpV0g4O9eugcNI5nfClCEJBHlg6/fy4gy1czogxns13SjfZLMOG1z06e1pLrxzFgLW8gJBEwuWDX/7PuLH8K95dh9YmUX0McvUii85lJgZ4JBoaoQH1hjsFw86bwalH8QHD3MKvmuXG8kgakhvJjZVr7jEVLxL0M36lMV9KPI6+v9CVjL438RNQ8lX0Q01LLca6UA6ytYJCbJeen3gZR7glb1szqkd6omdUYpH+2KvTd8mSSuoYJnNJdPPCi8HpJlOcN5e05IOId9EMtGAZ+RgT69L7ArryQqryxszf6qOArD0AOqdfGV5dXU2EGrevAiwY7JOl4exfAVsKHotcXPSAg2Zd6ErQgJ5UhCObBTpx7v9WLWKg85136RLuqsKeSJEl7yuvYtKypv3amAH/V+fZY19Enn9jMKS85pTAIi4+nG/8MfdpQnx+a10xWKsEm+SMMAcPDrtKz4N3rPPeMDFxFuw+07KxqxhHT03W0KML9TerG4kCWm8S73NaLyNCWM8VlEalMTXlOiVlmNrerm4XIxNjNLDKVneF3IKwugXWkBuUgsYZkFLswyteFHCDapxmoGNuTW6F1GKwxGTWFPFjew2+s2RpBEtF2Wbz/DJrom1PZ+RAIuQSTjCkRLCLtdDmtqZipSTCP5s+LRWap+I0QgvOQafMB0CAN/D0u9i5gJalrgl0lm0ImSpuZ2qEU9f/J5df2rTk/4aAjPVV0y/NbdnXf4ChqReqWmSmKLpsIFcLikUUPoxhK3NjT0d9bvQlPdIM/oFFTbd8P8PmdD9yPiPcT5Jyccw0B4qp9JYdjeHJXMVRoaQdaEXaYueEhxUaCHQwrGyxUFEzCNNUXaODksC21yYFzMpISBkWqnCJpna56/Ik6KtF1f3xHZekNtaIcthxwzK2Y9dVnxDfMa/0riXEjtM1haWM8J5/xBPsSt2dtVBcAHTgSn9Hihxs/AK6+/hpnZZpDwhhmkFuFbsu0G2If/SFUAXRj/oY5809vqg8NhrA+dhIgIwM3L0kcRBkyzEzWsel9BJxPN3usef7pKGvhynURUAdAP3JLrVXCuLQdCakf1exJJBnlUI/vUMdzTW1H1g/QZKyzTUSocEnyC3NwMMlSY1MVIonux2y5tQZ8Xkaqv5FNmo6u0s7uDGok1959PveRfupKCw9fW6+qNa0+18smEa6xidONYAgux5TPGaCEHb5PYTu0WZSmF1XB2kRmPeEjt34V99alRpiZR4ye1hh7xmgCLiGh7GfY574O3keM8oH1TyXirsOh2YqTe7XkCyzUBpuYkL/alsfJW5CWprmHghoOUwYGxwl3OYXmJdkmRIANtaQI30Woa3qUrBE9vHxJCDmhUxg=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000383 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

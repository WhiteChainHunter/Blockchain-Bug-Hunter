# [BBH-2026-4-000649] S4 Info — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000649` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [piplabs/story](https://github.com/piplabs/story) |
| **Pinned Commit** | `6629ed11b5176592a0d4df825c490ac082c3bdd6` (`v1.8.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `fffb63a684b4cf4cbddefe844bad1bbeb3d3630577774e6f83990f5112d1e2f5` |
| **Plaintext Size** | `1376` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000649",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1376,
  "plaintext_sha256": "fffb63a684b4cf4cbddefe844bad1bbeb3d3630577774e6f83990f5112d1e2f5",
  "salt_hex": "3f16e79714b7a0a4499d478d955a1f5fd59b6a3fd672b5e2b5929788bc449bdb",
  "nonce_hex": "686acbf9dfaee3ecfc8a32d9",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000649|2027-06-23T00:00:00Z|fffb63a684b4cf4cbddefe844bad1bbeb3d3630577774e6f83990f5112d1e2f5",
  "ciphertext_b64": "VpKdrsCYxDQVKwf4EIeJ+HSGUynritUIjEBOMFzc/WipVkuBgoJ2+25MkdmVXBcl/QcmzbExwyyTbg1GZKuAUFGu2NikiboGXAodwh/G4dNWe+z3jM76HcJEI4/ZN52q6prly6rVv5aGHZwgbW4A9cev52Us6WrLPul1mlWutOTtXOr47IjQE5O9n4hEpWAqCV1fviInXtFegYp0ofd9ULGJEQzpSJst7e6wYKjAkdmQggIV9qOuwQb/5+EgYYhJA6Jv+z0SGaHs2r6UNxaMF6iGjbiEz+B86+/erJqm/pSEWf/M6Fs8J+J7oOOTkp54ks9aCoGbN0GYQAgOzegaVmKFrNlU3qlqZQ9ujEiitVSkiwfJv7497c0tBOMkMTcdObQaYOO6V8sFT8942kodZPQQSf9OIiX+3rvOqb5szntspLsdhwgpBgsTz4Z5wN5cVaLgqIrBi8GWvngcoKsrwsGPSqxlqTvMOVux9GPsfcz+BEFcUIeAWpluPx/Al97D8WevUSrK/8uulMtKeep3j27Hn3fmggC9YSD8t3QVfz/MxUEUS29GBaTJRLQYi3bY2cZSrYC8DsHymBw1Wcn2grlRU8QrPJ+fWbi050AtkSrlme+DaAqJ4Kb/+sHIMYyVj836pRUKRe8vkea7UYVfSgvAaUhHwmvs4TWvkSWWsWaEe+q4kspcOPLCPwvp1fxpfVuAT3ijNqwrAOb8eamHfgSiCH8rZdLVj84WmH13fm2XozhxizLjHB7ZwxiTheSGpPYGoaQWWi0SGSeTtW0ZGtnSEaWC1VuySeKHALFRLtyy5pSKF3dJw4FuxEmU4OWF/BZutNX78h+RuT5yA/9I2jwmqfkGtvWFynmVgwqU0q0PIHEVEWlz2VZ2Bo5CTmrWtkFvAy/ai9/RZSPaqrR6SkQKuftlIvJvMwrbWDtbem26cNRtz9RguKN7OZyzA3kyV+7rypzIjzbgbtbG49Y/jsaIbI46NKK0lVMn0CdQPMhedjsTy9oy8om1HifZzsf/eMpA3c81N+MM/sXp/211zauh61lfu0Z24TmAz07rBJ3YEP8eFRVY+q16+FJKnt+8moBW9+JJ+bRKpxzMd3Os8dZopPWd3m6dKmLDkEiW7QbTWqETreeLzK25nGDx8rFGCFyNOvjvtcyR9m/4zJGyS28pL82zBtGMoFPnlmdW3kiomh/V5qbf12jZXjUbeX7dSLj4+eY3YqQtrOMP4iYyRbYmucEJ0MZbuqa9qfR7QM/nkvdii5pfDVWmrjxkglLNUhy3Sot3DkjUiNd4+adTI2yTaluaIvyucOxeHAEYKonW4o31BSJ+EZxpCpcrg/oya/XXjXqFn0lbC6Ms8l2ITUks655hHoaugFS/vMwRZOd1Ex4r6T3G6QsBP6WNZwiI98KBXqthTwO37n4wAplRf/wQ9Nu6NdF3fJPQ/KO35dhJx5omZBqoT30b9vYaZ/SMpZZgoAcRlvb052jloDerOhkVsvtE27yW48XeEZwNL6TfuCN7oQ48BDQBMHe+hdtZRf6c12ZSDQDrGFR5iC4vg9rPr9bDB55VSawa0de+AYMVH2hz+xOQwlPHWoW+ZZ0+UEtCLk+HyevQav7vfbAXiOhnSrV+0u9JiRrVWvNQR0ngGMBZJj4/1WczQufTrjqAOPT+883M+kIFUVSRAnH8sM67AXPcCC95C+i9OjHRMSF2O27zOPAso0unFfOnzhULaWHfh2F8S/y2cNzkWvUk00MGsRpKPWDpOxudZF/A8I7hrtdKEGg4ZhLZ8cr6HPosgkHA4iWsWTpRxldf1iJ6RJogZWw2moH5GLd7yBZ4hRyqteLhUSV+i2DkoHIWLpK/"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000649 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```

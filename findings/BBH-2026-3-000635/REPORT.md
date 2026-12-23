# [BBH-2026-3-000635] S3 Low — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000635` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `effc7e410b23219a19633b7e87c2f1567529ad67e4bd4d6f2382372487efa3d8` |
| **Plaintext Size** | `1343` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000635",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1343,
  "plaintext_sha256": "effc7e410b23219a19633b7e87c2f1567529ad67e4bd4d6f2382372487efa3d8",
  "salt_hex": "a080a2274c1ea686a28181706d8dae99313a78f7e5a06ffb6ecb217ca1186c4c",
  "nonce_hex": "26cad81c16832af38e601809",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000635|2027-06-23T00:00:00Z|effc7e410b23219a19633b7e87c2f1567529ad67e4bd4d6f2382372487efa3d8",
  "ciphertext_b64": "V5b8EPyK6yznb9w61iefVOYzGk62D0jHgwp3+NfCmDo0h2Tq9bU7atxk7uQCs/RC3pf3cutiBj4hebBs8WVsTN7J1mHyTv9Z10h/BZ4zL2hJxIIZizwEmyZR/wDg42xthSHAlEOCscfwECVFc8jsQ5ZTGqN1aGyySGpAf/3GXAYKZH6N72VMIqIa3RjYP5j/IOOgT64lcBmTdTS2wt0cYsrbK8ajF/gRGMw+jg1XTEv8AtgGfT/8T+8mbrcf0kZtqASIr1J1qRDqiYZRMD+I/GUdbLaY6w9/xKeTpFDkKFyvpjXu7n3AUa5j812u1/5WOfS1OwOtqOzylFormd4sdFr/Y16ivT+HYwIqm7bZUVQAbrp0dU0EthxSp3tn0PiciGWrFuhudjikerMgaHgv0IDX3W63qCoxE2A70s2S0BqVmRaaPagkroef8ifeAPC2cxbxvTb/MhJq+Jh/geNYLmb7Xiiw1ByciWYHXiU3Ed4v9s1M3Y5LTmtsN4hgfkS4eL+xuWwbZfyPFnDUND33SJQbw8pLJY2OJ69/6uf3uqNQUw9XhaIQddm2EBi43RG+2F7Mp8lWq6tFazIgq8VxpTpDIWdlDPIgUvuuqgAQ3usMyzAXBSufIDVUZSAuqCg7l4nOyE/Ebzeg7KcSatnDmJfCjRq2PGPzV/7Fv5wnOK5B3OHN/eJpOk/ku4AgdVAPOL2gI8Y9RP90MttltNf4LrLxKJTPmBUqwIm29AJj8bXLoLWc63CvN5V39eldFtJTnox4zk3Mb6J2pdLMCQlNUrb07DueWtrksyaJk6aBvs8C01FM8v0w2gtj99A3l3tzeeEDZDk7KSJAcNuZ3zIU4YnNdNQxzWXWYT2YOsRNsKIhbnSaT95k6Bh3sp1G0vnmSYO0lsNHcUmkDdM/wp3rYUPsAALEANs0KA6trg0s3VIk9lBxGa8dpAd7GQe13EOoPqFxLAhL6WTjN9O2VHnnvL4WLDIamnHpnNyft5nMRtrLYauWGT137nDVoV+BmQcPj/6MxVcyWEVtlqPUO1VzO/EAEE2kM08ONBsDBxVrjyDFbMUDtB/ClJ/oUxuQvtsjjNDgt2a74XSsydM13uvzVXTLBO05umrHKzl59fLCJZoTnNUKO3TTwzVMKuHylIuyK3MQD9xWDCjOibUOBkrpNbb6SzM3pz3oFBYCItAeLCZEC2gD2CSYNpcokdfFoaIqHLdINA7dD0R3RYSpjlaehMJhlKtAtVfleGbRWS8zw1kdE2NKg11b7vEC6zShB4c4s4ZMYTDuXBXqG+myE6AymMMf/M5tYloo9oL/Itj3IhKaU7/wvVHy/18Fs2y5MGge/bq1zV7XLM+nmsZEfdTVuyrJFy3RbhIIXmbVD9ntg8uHS9QyfLBea4/TVy8R6Ggf915Xn7RWJJWDVoOcDXtiPW55taHa3y34U7frUeLx5uw1KAiX4cfJdRNtFgUw7YIz2UqPl/vFY94CYND9s7OkRM9S/TnJod9fFpRn6Fcq8wdySwp94ZaL4hmJMXSgh+FOS45o5YnXXL9iN902NN+Hq97xBvJ5mH9KqbHukzMrO+qq+JTKnFI++VXKssU0IHRe9+BgMfy344TObBNyDqyeLlT+viicRV7IUz8wDqUaipKwLp6j3SpjI+Q5hnA1QQ+YeWVVckJShM6V9xDI/6deuXcLR6jpU1HDqn+v4BgOjbj9CZCtNEmc5Re1MuCAikh6ASa3MyfYNo9Dd4DIjVQXcDFzkonA7ZzC02eFqj7AQkS7QTm3uU9RofXYyS9Etec2yv7PqG/4ZgpAgRpnESon"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000635 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```

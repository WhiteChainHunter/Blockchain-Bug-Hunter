# [BBH-2026-2-000514] S2 Medium — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000514` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `bb0b38fc57bcac6b985443f77e120501996a3ada5a5721fb0361b67da4be5b46` |
| **Plaintext Size** | `1359` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000514",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1359,
  "plaintext_sha256": "bb0b38fc57bcac6b985443f77e120501996a3ada5a5721fb0361b67da4be5b46",
  "salt_hex": "029b11d9b28546561fc709f8020b57c169876f5ddae3796c8ab7d9fb5abd807e",
  "nonce_hex": "09e4aa1cac3bc0efe25e1540",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000514|2027-06-23T00:00:00Z|bb0b38fc57bcac6b985443f77e120501996a3ada5a5721fb0361b67da4be5b46",
  "ciphertext_b64": "STEETiwlbgWwU0q/PLjCaJKde+d044qMLPN3Y14guYf/XwaOmBl+nNotWPm+i1BHn0Z81MGeyi9E2W760X2cfyyFdhxDjfvQAioeabcg3B59ERD+WaBQOMYgxvm3XiDv27CrveSYLhE+UfqBmZ2MsvoLTM1TdiGqGVu8MpqclhOjV4SblxbzdZraBdUlphD+nE2dzq9ha400oWzqsGxC3hCUZTiT2xTuABaFvSSzC1o8lqexxXYbiFyC0JmWIfmxJ1oyfiCazB+JkvFYFHB4FJYJw2rf+07adra+GE9eCk3Ra0o7voxKJpLKIik/Wp/hGaJB30XfWeMobTWL8UFh4GKvN8rWGLhYZ+1p/o0H6MsywwUeha15Z7AQ5GNq3Ina9Knt11u6T9NQ3mcX5rR2gKrGU8HxVpxltuBNiKBNz7CseEPzM4FCfvPWGTCHrAccLNFmYtCpc2scQqSCortPEsCEpCn2jS/fAvb5mscKUGFS/0u8NGn0HE2CFU5uQdEWwqB2uzBVf3LjNavpiDKu7ETwGiJ11yLo4rYzb1sH/l7i1RvBv2TWu5lJui/RHn3Jvsg5stCGqU9IO3XU5EWykfq+uodSDjC9MaGJxxrkVW3xTpn+PoAvNFSFUO2mBza95RI1zcJAz8J8dJA8lL8IEtyghxNHrKIDsqRdpJ6NLMDKyvt3Uhg4sbakDlYALIBzoPOvNISHR/lAy1GBqRMGPnmOG6hCqElVlrdjIAMkzEwTSb+J6hWmdrNqflrt2gGCVanBMtiF6NA9wHadcPnXdTCsBaddTtQUvn/w8AEC0CBgR15Kr62EAR2F9ZQ9RXJ96xS/j87dImJdL9H45eAtJY/rSrg+jQ+CYf8tRFCnR8IlkAkRtP0XtbMI6rTtkjqmV3RaLzCOrbt+DUQRmcYjPA5c1R5920t5d1Po0hxIAgvI1y2rHa1+lDwsfE4uboG0AqEQ9kg9pZgNBQFvVuu1cSjsotrGLELgrRG4umLHKFKTtzTv1dYfTIAl4BcfO9eWZx1eUQjsUFoAaDVdApwqMA2fyVlNYC08Rc5+JBnF/q56tnZy8IgvYoUAkZFiN6XI7aBDkur5LQdqwckI1CnEG0ZinuD0ZocGwaOpxnS0F8ndeMiSSg+e6T0jDzYA+e3ALfT2Qh1nJgM4wVG0oIDQrVMMytFNbrJLxD9HvWZheFWfRy5V+h2xU6tdyGMO12+4SRn0rWUJVVJMGplWU0URqABWaytZ+5PRnQwdkJMDNNGyz01cy8lexkHUQ+aLXVECnmQqxQ7ISpNbOyQTCMm/ad2e+tszoRUTFJZhREspAXMgMG8UU5Agbi5CEtU5P53NjxN17YpLuZJ3X20hqW+1KqeqX/18xCpX/t+5g33VCHXq58YsHZXgPjPC7cSGxq992VvNsaxOTrUpRgYZgKkAzNosuFLSQm+XIZAPfUyS94reiYjxaVIWEvcWnHV1IxXr30qfa7vzNC8Qt7+0IqPSLtQ9UlMTz+veEw01pZKNPlGIJgVnMEVlZhoI0J4xAosETZaZxxwt7mOezTRPbVztntLu/rf1kApkNr3DWlPQmin0/E6FmbbzvIPwGSOLhy2l8fP9W5fxNzzm4ffb7pS0tBEWrfbQ081gTnRiGQmMlg5sUAAfKFcWsQq+qw9I/ovTQI2ibKemxKMB5Cxk/qBSpWbp/nBBL8XZ4XNQmkilebRlhLMl7a9xQOBD3EujoUfNx2oVsAgv9yjCIpms1OoTo9CfWyWXzycy7aeJ1aYKd9Q8niqu4LxTGYDYliWX5XKRR1v7iV/0tZTCnvP5/aIuRpJgf5+Zi1JYk/Ql7I1sTA=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000514 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```

# [BBH-2026-2-000741] S2 Medium — Sealed (`NEB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `SilasEigen/neb` (`main`, commit `3950ddad91`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000741` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [SilasEigen/neb](https://github.com/SilasEigen/neb) |
| **Pinned Commit** | `3950ddad91b69abd40a4da73cc2f4d1cab35f81f` (`main`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:24:38Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `4c96f48e77abca4a58e85fecb4248bc8baf73a0fe80e0b1351423d17b54fa55f` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `53f1d6050938529326c051aa2beeef862da1d33ccd71a192dec826d716c7f968` |
| **Plaintext Size** | `1322` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000741",
  "key_id": "NEB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8fae90dd6bb6ec7eb21e63ad027f693d837bec2f694c443623045245100f735e",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:24:38Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1322,
  "plaintext_sha256": "53f1d6050938529326c051aa2beeef862da1d33ccd71a192dec826d716c7f968",
  "salt_hex": "662817bc0786887199206fb8209acfb2a6d9c850ed40a476e9590fac9f757096",
  "nonce_hex": "b9290ad0a5e5e7a195caf890",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000741|2027-01-07T00:00:00Z|53f1d6050938529326c051aa2beeef862da1d33ccd71a192dec826d716c7f968",
  "ciphertext_b64": "jzKN3rHhIDlKsCijbMqN2bK52YclprUwxdyhwaz4ZAdzNdiFoBObvIhnwH3rfrWhHP7LgZ5H+e2XqUb2OJfDXyYUzAaQzb4g2OHR7o96yCRMuPgoagRqjiva/ILTOEzBbV+x1hjV9jr5XA62ayMjAQJi0mRI/kXXjNeOd6TomfdBfsurXO6tQBn52rwHP9E0UvkWmK1lhRunDAOswvi+ihdIbxM8yZSEBY8encEe46UNw3zYB0Eg6/0KdcSmlx0ZcuUtgRxNzhaCdjz71YQppRa3ubdiJKRPmLe2AuwzUycEoLhBG69pUs/wUKsApSnrZXQWgMOumF6H67s4bqUjXo4qwj+9nW6XRhFwlEHCAHfPH8LuDeh4SPOSkK3Ui9LGse0+dK71/GlSwcrzZFpvaNfBA5Hxs9ToeGsxqweje3RzpWMwoEngP/6v7fECp2OOO+gqvbwWY/zd/wdI4unPLT4D9Ig3HJBvaQhE4F5C14n2X8gRCWtO6C/woICEbR+XkkIgOyXDuiRUS/WzJgNV3KiziWv0fm8KI7eRV+Pm+BjrHPN/doNFEw0QLQk60QCmxuqSmRVSBqz/OxqM83Tt+PfRTymjzQxfgJFIrZgDMUZxKx7FALUp41+bPhO8cfISVXcAr5x9FEDWzjlboZNVTuzvW5H/i8HRJjhFvA2uabhjBjqY/bBEXyVm8Lwfub5N5JgPmZRi6/wLGRHkcXDZxNzPxSeYWRWQfMa/+US8lrxW3FFb61VFWp6ec6daT31P+w8mvAD4I/W20iH1Z4ndS6DICiGXwcHLo2ut58HUAw9MDCe4CmaJHSG+Yf736MBSWjpeqNZErRy3DlymQje6/us35tL0Xckz2H9EKd6VouHXfuwPghA0mzRLEfMnmcGGMpZCEdhvT0QWftBoDnbfmogPDg6YKHSzDNCO3URkG4qhEDMwysucHHgnDSu/eibvXyNQ4x85Gr859dpPSfE/TD0JyCdsF/TmugzGa6tmVjCWYvkqqkn6/6cJKc+ivtNUBjTD+hk/hAEJfDgeAFV0/wglaaRS48RLpQjL+tr/NLaSzIQmKoWwy4bvZBvPXe48asSmzUBSnw2e1shY60fbY4wXgSQSIOcZ+YI5EWH0odJRAyQn1UKm+zJTGIpCqWlcZRuMUildZVBoNEtBAQ0QGO/nDYAlRgfoknPggUCF1XxydNOqw3fPFHzRV2waFLwdxalOnZ5O5ZIz71gYexCS8tzLYDvieoh7eikAzixORwhzjDRnISAVU53qZbrHJdPxZmwnhxU/zKkr5u9G0SX0ObjCORLqQKOtrYRHLFg3gwpRkW5vMCFa5XKyl8UcTnq9e9EBX22gDVYg+Wrwmd4ta9csg5lKuB/hpCW+bjOiET7OMS7/Bfvme99nfmu410QQvY/k5J1tqeCAXv9BpMQnj9G7bTwwWwVhNA8IIPtcvgi5iqN+2jbe/eP18lCZ4jrPl4XvNun0S7WzhShxqFcPszr4hJiF3hoXYEnHXZ265f7P8k3oNqNGgYEIYoeznCv1M5+RdsB+4SJjRfaVfd5U9k+qvmsgdSKP66K+1wMfArTclk0KCLuNIk5LDN8MqH9iYhMS0/n5NfFc9TlAWisX4aVId2XFvI5O90o3j7zYUaS2kbqf7BRovk7mNSir739ajqdA3NNeq3ldrc/jqs1+y5zKfGSdawk55h4wkzUoX2sspzUDq/7rspWar3DkYMALrVsTCF/tHsMQBSWWxblqR2bMeJC3L3IQtJL3reN3XoDOhw/IITZwTEqM"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000741 --key-hex <256-hex-char-NEB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id NEB-2026 --key-hex <256-hex-char-NEB-2026-key> --write
```

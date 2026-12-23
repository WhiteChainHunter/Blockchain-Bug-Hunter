# [BBH-2026-3-000291] Encrypted Security Advisory (`QRL-2026` · Coordinated Disclosure Until 2027-01-10)

> **Time-Locked Proof-of-Audit & Coordinated Disclosure**: This verified **S3 (Low)** finding for `theQRL/go-qrl` (`v0.3.3`, commit `7fc5375036`) is sealed strictly as a cryptographic proof-of-audit commitment while coordinated private disclosure proceeds through QRL's official security channel. No vulnerability details, file paths, or symbols are exposed publicly prior to unlock. The complete defensive advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`QRL-2026`) with a verifiable SHA-256 plaintext commitment, scheduled for public unlock on **2027-01-10** (or earlier upon official patch release).

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000291` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [theQRL/go-qrl](https://github.com/theQRL/go-qrl) |
| **Pinned Commit** | `7fc537503648d6008f36ab9a8e34bd8ced1c2733` (`v0.3.3`) |
| **Audit Layer(s)** | Embargoed |
| **Disclosure Channel** | Private Coordinated Disclosure ([QRL Security Report](https://theqrl.org/security-report/)) |
| **Disclosure Window** | 18-day coordinated embargo (Sealed `2026-12-23T06:45:33Z` -> Scheduled Unlock `2027-01-10`) |
| **Current Status** | `reported_private` (coordinated private disclosure) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QRL-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `0b73a157eee3e8450388f1f2d9f9180f96092b4eb1067b10e112e7f05c3e8ce2` |
| **Plaintext Size** | `2361` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000291",
  "key_id": "QRL-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "98c260acb1e2e29db3ad639714f62bd2263edde55ae45eeaafe6ac705277eccc",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T06:45:33Z",
  "unlock_after": "2027-01-10T00:00:00Z",
  "disclosure_window_days": 18,
  "plaintext_bytes": 2361,
  "plaintext_sha256": "0b73a157eee3e8450388f1f2d9f9180f96092b4eb1067b10e112e7f05c3e8ce2",
  "salt_hex": "1c9a6763c196bd8e5f569c0fc8538b5f1acf9576c7c48a31c195abf6eedcc455",
  "nonce_hex": "17c1cd058444243a2cd79637",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000291|2027-01-10T00:00:00Z|0b73a157eee3e8450388f1f2d9f9180f96092b4eb1067b10e112e7f05c3e8ce2",
  "ciphertext_b64": "n3MN7ojJ/Rzd/jR8InJow4mAkxmMOjsWcW5Ydfk9+jaJLGcw1mT9vWALocjt+ee8jaHN477IV+83xL2vgViLqfgPxhzeW7uo2M3lCDJHPp/IerzkuM/Q+3l1oa9rqMoy26iucakmYmLFCYPgKOzKLr1hhp0oJrDT1/w8cJQ2dCZ0c25vO7JycFJMCxCLNPiIQbZHJU0LSK+AnMc5saqEeG7QEhpWCcXC5HIYAW9RvQTWVSa0rdkiMY2QnVMuGeXFxF6v4y4jphbr54GreLmSoNt1vYWe1hqgPELcRd7pXxNbRs1LsO6pFM/dOC9qcGZ5MxcdlduYrcxJxNDgF7m2Ql8PFaKW0haE91/tZq+VibufoFnULVgLTFWq/Q9CWKgZBaL5khRXf7Bbz7Pig6rBl0UhhBL94dXOdZVtAk7Ye7iw3mDIQ8StmCuENBTx1bt+OadPm3a+rutm1LQr9D78N0DYxg7Ww0HQRQYo5VwEOa8IMujHwzaq/ayb9I+In02L6GrHMRxGWrPAPuOQTll/wS4/m6N1Ky4LeN+9heyhA92zjMrhz1MhmJrYZF4zc1/10hRwMTqDcrixOs5XUFP5sTlN+h7x6M4APlt8+PCvXrZ4JEBPmTBQCvWsJ971f4UhVfADFsSTH4i6bSUyEEB4i3OniQVKZHfPKC13J1gxnhffIYZJlNDat6AYiOUVzUK13g0QYrW8rCG3WM1ir10j3D6QPkfUmlDlrqsIoAAVrqlclog3Lxn7yhL82A/fimLc/UhmfNyPtgeRQmbTaxhQXNUJAcTJDCdebIlf+EmuB848i63ilv3R34gW61CcsaKai6ci4sf4OSdNU9HDW26MwgExhJwaeacKcAgHQzxEIiESgo5PnLQMxaV6gHT1i4/EQDAnNlynJ1SmHq1+B2bQnwnWpnjVbH1BCYZNYsI4gtHbBR4pl98p2aJ3RESI3JDyJUeOhRpVHAb1oQCS84BOXZXihPCPw7DuY9HqIAhiu469CMkfIpmQxIwPbqePWDHsbeuDt5TWrE/wOIO/dVTLdFyx/sBOAj/sHwe2D0Fug7GkZ6oZEk66ljs8zi4VrSngtX0ztDawj9NO9XqyLb+v/tok7JYGUL/Kg11C11QuPG30zzmcYIBAzD+i2Rq394bOKmOybhOjFK2ebQjgvzIw4Sk+Fxv7Z98Q2MGfnNIoYjsxhmLraswOLZTFWYhNkqo/WOO4O99phGaAXR8IsEXXqvKV0rlLIBlbN8QcgZ7VkgYz176iOVQ3ADazHgW4UMGFLK29Xu/uBPGE7W2ff7CPhWzPUEi5I+UxhX4vzu+9xLRt7AGVC/gdZaVELqE+HEP2XGmfJEHmeUsMSFsjNVPGqa+QOxNh1Ji35NZaOUia2s2tDwHqzhh89K6RNecbsOGtyj0XT3ufrlfNYu1nLuE6JpZjU1MhcRRCCVp/hNDUqz5SwLMayXEULmkyQsKfRe/bM+0exSYsJiMfMZgPo8dh4s0hB4yHrY2MxmKZBI7Pta3kCWPtfDz4Usunz5zUARzZjnJxwEfvynUcH34U6ejKcm1FS9spViVTZjnN5lpjOTzeH0jKjWxkUTZEKYHLAdRX3QBn54iXfz7JoHVy/JxnnwTx0fjQHjEhzHZ2OaZBNtapQGy+1lns+cUMb/tIFepQKKI9O/aL4whHM/dLnsUUr1K9FPLUTWTanXk/X5scvnBV3+XRcrISBJa6n/trgGaOL+Yw1i4FHVmIhTuTGXSSnTRk5gRSBSF9Ro8V5RJeyzRLE/fMP9o/J3zqIuWTxzWI2BEQlUXD7aj1NqDrCT82fXsWVZIgRL7F0fqOMB29R8PmGJqTqv75UaGcTYGnhhg4nxFwoFHf2dfdIBlKjjc21hRcnU53jUUrj0GzVlis8mUFh7MY/vzucNYjdJ8CFC6hbUdxk9/RFfWXAx+KlEGqNDgmFglIMwqVDHm7coTXHqzldAODPu16/yLI8CPJuYfkh/e2lTRGt/eVx81/fH3wfkKc/Qt7Ve6XF+4GYXdG6JcPcn67EMQcTldYVabrbsVV3xT7j+E3jGkv3QsYHLjYaFSXlmecY9VZ8u4Ld+D51OBvnOPPfTTdSj2CFGYKFrQcjxqRVZTtvyNyP5Qp/DRYGITjf5VNbp1svFVfL/zrBfqih4RMOrJs32iNO/ZP7SOBW4eXZByCF9tLWhouD/6DECHlgSu64qU/0+wou8gv7ZFRgP8tvJbm3AXLkMArMnWjwpmsiwi0ek+YMZ60zXkd21Q5GhTfgrS9LUxb96XyvV3avyHStQQivwTa4mKcJlFhCGXEV5mvl5L5palE+C8RvJvMlMBdLAhFrQxvVlnlbOn+AcANPwhv94Z9kDJUbVLCahCFVS5UyjIg63fS6djaFr9uwBdBhM0ptV7GoPCKvbTUNE1frS5WATh9pTXz+srVM1ls4rLnF3/dJWpd7e41j+qZIVvgMpzyRi07Vzs1BK00aPA5pIvmzvy8DeOZtCrOlqlTdTJdAdzNq3v8MlQmPfYvwvoQ0+9bvW9mVHq4kOFYSyOcU/1t/83oallqduDoLmmAGbCgMmZIfYgnI8YErRO9HvgiTIhVaVGJVHWh9aFKROM/3Um2R20gLHc6PYYWIY5Db6/9XLCvXPFqNjtj/iVjvOL6gveWTFirSA+97W+lfAN26odOXhMb1jSn9nsavFGv6O7eWFM3ZngYE6W+3DsWULz6x2p/ioLUsMQmQDSCbb82ca0pyHUDZfXr5EydbJdnSGAhBlRrEdy+s7BySWxVIDbEk9JHOdKiSnjtcXv+fQq2Sdm/Hda3LwxiaasDDN2cZtTOkE10LjEVzUlegvC2pusT/W0klBqSPkjtx8zaJTjle5zhvBVyJVLxKlLCKfD4eBEa7a2jMl3GxOSi5NcWNneZYRLtcB0sSvcCVtc7Fk0MdtEncgZbR/KMCDBydnIlcgwpV21F/q0KfFyb+YrEZpNedsZPSyQ5F+iJUSaKM5iT99yHeqd/GO3u0PLWFUMlBJJ4Gh7JUM017qRJfjeJk7OTF5lCGM6ZAfjaLLJwrZixejXDOJt4lTi2h2FWXS5zUoCCH9wfP9ciKWa0XmtuhMIssCn8GW05se5sfzPfKqvdDlGIhr6O/YKNbVUo24O17GRgrD3Qyj6IyZ/OX2zZ55vyo3pAHA=="
}
```

## How to Verify & Unlock After 2027-01-10

Once the 128-byte `QRL-2026` key is published (on `2027-01-10` or earlier upon official upstream remediation), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000291 --key-hex <256-hex-char-QRL-2026-key>

# Or unlock all QRL-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id QRL-2026 --key-hex <256-hex-char-QRL-2026-key> --write
```

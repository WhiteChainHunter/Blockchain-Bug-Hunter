# [BBH-2026-3-000384] S3 Low — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000384` |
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
| **Plaintext Commitment (`SHA-256`)** | `b63a658a8e02338e6b51ac2f1f9da6afbea794e1daf0b266b7c60adbcb328eaa` |
| **Plaintext Size** | `1141` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000384",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1141,
  "plaintext_sha256": "b63a658a8e02338e6b51ac2f1f9da6afbea794e1daf0b266b7c60adbcb328eaa",
  "salt_hex": "02171665a9fbd045f684c077ce0315c3788f0722c0261a515a0aa31a298aa718",
  "nonce_hex": "2a69cf5f655e94437b015c5a",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000384|2027-06-23T00:00:00Z|b63a658a8e02338e6b51ac2f1f9da6afbea794e1daf0b266b7c60adbcb328eaa",
  "ciphertext_b64": "r2D/oiW36bMKigMMgFylIIYJyBsHUoHkHGXGdpceF/PtRI0JMugBzDjC9k8sU+RCDJGnap4wLXWoo0IgkAdrYPoX/+vGlDZq/HijJ7Jq4r+9mDTkbGPjpzNO8VE6INaR7yPIISqwzxlQUlsmO+gNcPfgNsUJJ2cvhU9SUF+pAIC6WCw1JoDMiNrTY0WmkUNesPaiCbckBgxFyue80C+Yc+z9ICLjUL3ZU2B2UGEyNkRhQYUYDAswrHSreRoqdpbyq0ygXg/B6VxUM984kj5V1TGMP+uxXiPAC9IL5GBs7hz4usHYfho+SfH95FUDx9ujUDNFiXJv2k6Nb7eAZtyPliC622O2IcNM0q2T4dciBI0jriaW2VEvDhHN6v7WZfPg7ZV/stZE4m7xpuYfOWw5bHBOUszlvfBJeWRYMpBlt7JH50U+RqGHnjr81gO0wVzIfT+ZHs5eFyznnfKcKfLUvoX1mAKPceuD66s4+rmQ5hR4AuiVFnSBEyb4A4E/dERfqRLjCuca3DujbVMqffKI4Yy62GIIY8bJzwlG/6LsumQi/H4Qbxw5wF770PRHAcHqaNKZdTmSDJl44VHy3XnBMkkfuAoPbeSmWG4YVFzv4EZ7ActIm2bKK9ZVbmo0ZCtHsDwSDDUP4x5DFzZ9aM3BN/ifbMQeLjFvsjSSTSf+E25VA3HS04F77GQG3ZandoYRTiBFbAlz06ppPsUqrs7i4/9Rx0Cc/t5/Jd23eU2EM+Ne108QargbB+xZMyQ1gWnn/zR5jEs0I0gafhYMnkWGzeLRaN66+sPqc3y+WrEF6kQNjssbPSh5eRWHi9llYXhyPYauXWORXVVB9FzTby6UJBH0DOP+dAcZMmlbU2VkUhgxN8NPgaqUAxhjf2fup+B8hlP+Ga1WLfhxW6+k2qIM/w7xoiTDhqsUr6I36jJin73WamsxkMzly2xd1LyNKI31mcn/oOQ2+B7GFcyt33L9rumO1z0o0drhpDybjmrYY8fReBuy0Ax6cSxVPURdlOrgMKhiHkHZQ/nfOm/OHKCCtjDQ8Hdyc2vlsw68F426jTHlqIIXRiTmVL+WUQ27IV3wuiIh5UHv0mfbrr8C7WnPGur7KMc0eUXjGw7U5wETm27SVSFVuABi0naLZkP6pkEN+jCkYVw4g/dBQmnyZn2148vx7reD8DDAI6Ym/1GVdCatd/86+r2F3TWFbTgBbKEHbQpK+OxXR5fJzEn8FcG4f0ABTlZPN/G+Bx7hiz54Vj8BaTmSGZyGGACEyc+pyl1hVXmPomJHk/vxEAbe1D1MgJF7LXk4zHYdeCNrjYnFidJozxfPm/TbPOuMXSVcnw0LS2oepYHeVK9qy8pziGkNv1dyU0P8nHvDX/pOd4m8fKRJkAgloE0tjQWDYWISjV4hSNnFvGQ+pgxRtg7dgiHy/oyJhWP0cjEKrB82NeUZ/9IRTz3FyKzvgzBy2oM9COcW9uNysbcZQE7yZsJlr/sheYImX448/4NPnMfzbnPJpYuJ4rBTTTpBicKvG2AN5hvykOjszCA="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000384 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

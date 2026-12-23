# [BBH-2026-2-000369] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000369` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `fc134688271c8727ccd69c73d3e3f8f4dadcd824d834ebdd805c2f4fa059e084` |
| **Plaintext Size** | `1300` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000369",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1300,
  "plaintext_sha256": "fc134688271c8727ccd69c73d3e3f8f4dadcd824d834ebdd805c2f4fa059e084",
  "salt_hex": "29b49f54edab7349fc6d38e08c0789e62eacda0ae3a9a2e9da3c1cda1ab0af07",
  "nonce_hex": "f17a1b4e3916610d2566f1b3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000369|2027-06-23T00:00:00Z|fc134688271c8727ccd69c73d3e3f8f4dadcd824d834ebdd805c2f4fa059e084",
  "ciphertext_b64": "ZQcUKHxDjPsSK6b2G9kGoscodW3JPia3PVjpfw57LeClsJpKKW7/fVviFGvPMskqLiY1I8cu3w8Z8EPkirY6n4av7X+bD57XAL85daaCwrohVtmTpqcv+5IQC0Rnk3C6hZcd97Xo2e252bZMRLQlVMBb55rVRouvUzgKxpXRE61ztlPX20tQOniP+0dMt0szu3n2uZDPCWBkYKLC2oCrXUmRmALDOuvYQvgTPt4PjkWub0LTlDWLC+XTN2bg6obCyPIEw1/Sx3v54wFBaJWCprSe9vUu2wcunOKO6HYl5ArtDHlidohGm1wJmqoohfMAgnkOLvYQQsddWVYt+Tvi10mKj4+p6UARA6BzE/8RHlo3/7qFyehePXYrV1uPJRNfRoE/BFNoRj9VnUhLVLprcWQm5gws/mRhpKZsISAXJC0rYJ/G9UhD2ppp0fA5fXQgJncwk/x9NxzCpCu0nRtkKOgE0C+sFkAg/rLC4wXYRMBB7jCvcVMlLLEO8EKedDWFcWSP/zLy6j1XVGMdEsbpbjRJEg24bVhg4JgHHSVTN95JdQwtxDCjGzIKQyF/5UFA/c8ATajSl8IWLDzdZytAdT1I3U9AeabmllUhWqTxxZIrg9vc7A+NJfqELRLry2gDDY75RS+8f/innAFNrJATfwV17LYxHw66ZLX/Y4x9ta07s4nmYKaagVUgQlNADIXMb1R1QHnRJUOIVp1MtdG4r2W5uqhd1sH5U8QzOL9oa72MKFxM423FxBqCh1NkUd+HkHun2sejFW3oGdQXaT02biV3x60KaLacMJD3VzLTqmcUnJkJ+qaADur0N1Vg9XB8Vmm/cwzK1E3IkkUOgWWMeR0x+aBXa/zVGdviw0b+XiD0AZMqziA47u9sbFyeb3xNxdE78CQhx0k3ZeUnU+DAeGBkN+c1UX98HI0WksDZ88u3jWVa1uy3Qm0pElu2DqVbdoBPqGKFLIviIxnOEO6ngFUgv7XkZSAehKQ2XbJQL3+UqEBKyR3kmZQX8sRoKzLeYlXoXkARxNsePiM8+w5dCszWAHuUgvlsKiZFExkjRsxT/SzL+WGjaJdRTYsk9R0C7c3gZFe5/NUGH3JcsTY0kNMeKW6a1bmudhtYsF6egkxLHiBIGcBZVN44vj+bKMB+9C7M75a/JdN6xJva5BHJpbOkaWvyD0l8pX6wFXj4pGvTQ/iwBdiFs07lcPKPPv/t7XeUqQiZxPtEYhE79T27qLEHwuybG9w4ZHPpg7Da+lr8eWXdGwb1ZL+vnA+TFGWCWqlDu0IF1LOBQxyHdnyHL1DIlj0txwbZgJnWkb1Ww/LAOcCjkL4oQ4AwMOgfhJNt0bCqgGXYqBrVIVRfXVjNfP+9TwmKLAqDImWeoEYApzqJewy1Xzr6BRxbBkUsoihU3FgQfgDd4UbYzMsARZrmfx6gGsglzYM8510B5Vat3258a5ssbF1YqiHSoMQgE/w/rxRmEwG44viqJT9hC7amtjmayutgv46DFmy0A5Z+S3/h6lpxhM7OlfqQDQNSgak5q+/4+IVtx5YrRuKhrxbKEGHzbELNBEBvbgjmtF2tTqHEtTiIwjUvcmBPkPfL3y/nKul5a8UoUbfx9PdrFiUHo9VUWag2MGeI7ikKaU4sosbRLuhrYdY7onf/fEn33N82y4bzOM9GqvumrLmlUiNKC/zMGYXYc/Xl/bHQ3QJoOaCVEctO/tqy32ZCb6jLjblh36L2ykkd+Efb8vTFSfGSDh3L+6U="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000369 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

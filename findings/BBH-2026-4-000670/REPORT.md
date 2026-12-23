# [BBH-2026-4-000670] S4 Info — Sealed (`BERA-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `berachain/beacon-kit` (`v1.5.2`, commit `bde089a033`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000670` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [berachain/beacon-kit](https://github.com/berachain/beacon-kit) |
| **Pinned Commit** | `bde089a0331ea00af859361451ad950b93d4bbdd` (`v1.5.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BERA-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d90b5b8a41f3f16c2f2f06c0e76e59459c3314412b9a94af199ec5e901eff584` |
| **Plaintext Size** | `1155` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000670",
  "key_id": "BERA-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "b9107f6a66688edaa9204b2615ac776a07317f29f3b67a59d98a61c8730e9bf0",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1155,
  "plaintext_sha256": "d90b5b8a41f3f16c2f2f06c0e76e59459c3314412b9a94af199ec5e901eff584",
  "salt_hex": "110bab71f7cbb891bc461a8e46a971c575eca4bbf10719ae6a008728271d9a04",
  "nonce_hex": "4bd9845851810cc48a563946",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000670|2027-06-23T00:00:00Z|d90b5b8a41f3f16c2f2f06c0e76e59459c3314412b9a94af199ec5e901eff584",
  "ciphertext_b64": "XovcWCNKCBFJgnbOVl3XVoJ8tYkF7+RrtsMFqa5WG/ONeA7eGDInYeckn9NOb3iciVQmyxEjC7TAupA8bDK0O2vxGzy1NJYTFsAxrWsa/3uLZVniC7wXAoyvHk4gBQTkV9nHOjFv+rDSoK4ocUrZC1M0TlEYfFp4bZoht6iEDkpMKFzdkOmn4O/UDK5dPMcaEkql2jQg0ch4KVxhb0I8zwQh+Hx0K1yEntOeidzH0/GwB3+cHUhuxhV/R0ckDHQ8HLnC8SXczwAuJBq3yAMWN6rWi6M22UlthKbRlmehbnuuqsrCIFbRuA2Op42G1E89Vf8i/j6o23jlpG3NRzI7M2tho4FGti/oc7ULmP/LIWyoIiguykg94K0KsDVFhFcEgRTbgVpQAw44/qJQ3h6G3oAb8lh3jeO9kcEmUDwe4tzrUpNKaujixsO0vWD6WqdgTlyyJJnKwLNdID+O/tw2s5RwPeB3RJHK58cZWLAThezBVbmYnMNLK0yDZuRS6jyyZyVFufsp4l4Ur6nzKOFWBFc5tqNH4pH/GS5r2B3sK4nQdeoqkLsGt+jos59LjFN+HtlIhQ/mkOgfIdTmOFFDnNfvYSo9315+nmq5KkzmuIoR2+2l0SrXP44yGoTOFs+RwZbG79S75oeRljkFum1i/mZ3KpstwkgdqZIIl27Ma0b3RfnY1o15iWcB7Frn6kuB2tpU/pEVxcrHDS7i9nkSSi45DH4MnIE3NMea3O66KXpsSmsllS/HDtpdm2lhIqSgm7FLmQUyS5BiS1CjdGrdbH7QW/UUZ83vqOboDr5zkSoRR/ghrqevlSiA2V69SUvZwYKBN5Khpl4fu8v7qYBHIk6f9gzo29TY7nWqpgwQ5W5/2aDBun5DUQnmuhN1ZExM4pruCC6Q9oYdgKcM2f+jtGSvd0xYe7eDO+eTTcMBWTDWvUpUvGspHwk9geMTMniZDvpMkrCE5q+SvZRo6w+aCzLj3Xb7P8vWqXarOE6puwAivXGaRL8OmhtU2MO5Y4Gc+3X3iglUZ9jPjKfge31oL+dJSz7qe6ljX0Gly+2eJDAtrkJhnzWeMlWMjodkGLq8nVaydRL6LXGCwjClAAXYT6Td3v059HD9/6eKTbUDFe119Xbi97GFjDMX7SqqPYy5a6fzVjpC/a4v0jsUb+u6pwjlrIDHEEdzP5WKc9K+g/V+iN6B3NV6QrTsLDiHTueLW/AS0VmiOb+Wa6sfkFL8X+p8fvgG3uY6vqMnJX1n+PRPHugMrNx9491CWdZW83+dOwT58Ku82397/qxLyFuno5sVKgsET9Hb6edp9/W5IRwxk6tG10icROJeY4itPaVf9xjupK/y8ekRqae+m5dE0M+vRSL5gXZzeC3rsCpq2QN7BCy09GCAEISCzW68wjdyQfBLEIokru/CXvNCX0EtJLitcZX7C/Ard3oPntTJaMY4/0xHKZA7q7L3gZM5rKT6K3FidKBBStD4gQSKVKC+qK/CZJk3ARNJaGSBJ5Sduih5i8gvXBZm/0x2zY69l8Ry/A0JW/xoZpkG8rUanyN/zTBUoA=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000670 --key-hex <256-hex-char-BERA-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BERA-2026 --key-hex <256-hex-char-BERA-2026-key> --write
```

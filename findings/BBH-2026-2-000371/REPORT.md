# [BBH-2026-2-000371] S2 Medium — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000371` |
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
| **Plaintext Commitment (`SHA-256`)** | `49103dcad8a41af73eebaf496c6004543e5a39b9bcd1aab75dd843f226c5cf6f` |
| **Plaintext Size** | `1275` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000371",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1275,
  "plaintext_sha256": "49103dcad8a41af73eebaf496c6004543e5a39b9bcd1aab75dd843f226c5cf6f",
  "salt_hex": "600ec95bc7204c937c011441dfedcfa29cbad3b5e166a389c73bf5c66d58c167",
  "nonce_hex": "ca453bc94494bc30ac1a8f19",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000371|2027-06-23T00:00:00Z|49103dcad8a41af73eebaf496c6004543e5a39b9bcd1aab75dd843f226c5cf6f",
  "ciphertext_b64": "JoHUVFGfYAx8KOgLDNGBKgrVsWq03720IkdoYvUcnzLhZg2fYuJPO2BAllW9CYtvKYNNA/YIriH3PaqshUh4waVQgTvTn52Q70/w2xh/CH5/B07SBUXnsoDECfy3nKYvDbEMigD6iP17iCOyMxg0ESvdJlghDFZ2ISByKGYLs8+9NT7BDdX39kIqQOCmlVq8rzfEm/xDCnisaxJfF7kc+TyGzEi8UEVD79sfFLOBM+YHNy5QmkQ6O31pp+lYHtzQQ+TXBNU2aRRMldWnfl6smLn1BGD92t4ja/xHvyUrwQoM/s3iH9fvNPRtKZ8L9rqZHEocQ192WmliG0cKacV7CAbD7WnNlCpbglRAfN2rD9uJYdkmQgrYsTX2R/AdNkjZNeWTsE8SiLlS4clXWeRlsze0Z9D4s4HnWrY1ShjWk1/PTgoQ25WUh+plbOi7dy+BL3xdozxkIn1AQCDVh38BXGuskbPhcc+BKU2hzEVzXmgpr7E/BZX0YPkobrphPsi8QrEVXiajpn3Kx0cPeV9IAA9nZvjMizBczk3k4jrRUSCYjw0FfUlqrU/T32e8l99QvGASButckgH9cMIU3kn6KZ67Z3IXpJQWo8ZJFblhy8eAUdScIrO9BdU1CgygbZ112mv4iP3XGob+63/H8Vb1jWkhL78omw1b6YWmVp6R4IvxyfBnS2jP0jb5M5v4EGccbJeMOai7mXetAu7IK6g3RlbahvLP87eV4d/n/SmWVj2mo/Eu64WA85apKpqLmVls88wRvSl2I9xZDUkh2bLjbfwyroJHucCW6wSim0JkXjsJS6I1yswrX3kPd9GS4Frm1ECsfnCAdF1I/n+97ohxDhCRQQSgp4IWhdIrrB2dBuzkr9yZ2h9Ob23k+Mv3dkwgrFdn7hFGNLCVkWeifBmEGaP/BotZOyC+gELOY4I04XB+m/Va4ZRqz6ZeHLUVquYS9amzw5+LM5FqNLB2pZmyQP8ZUtQ7aC3OUQbnwhLFXo+MqWe1mhOkOmPjbcWjXjsBUF99kgGEEjxMe8SkisA4pC1iRPkTGG4pa/tMdKYV9MmK19ZGvlRHVL9e7499fmD0l/5j04w1eqpnQTFmFLeHwFir5Btem2ZdM5tcGbGVZBkDdKBdG30HlBKsTX66zxpKdRVJU4kpr2jUmRI1HtF4T2c1oVHsZjV6osQ64Z7P73w4EW/w43MSGYvAmYgaGcsldUZAJGstzB66v1AODWptZCuRW6Zjajtafu7wo6BOGF0lOSd/26EQXKQ3MgdjjdljRjJ9CAvDJt5mMc+6zxmM1BzAXWQicjIQsdXWikszgfgmAOlWw2iDYyz7VmQTknH5JOSjAXkBvuw/aHzlhp2NRe7yMaJC585iuMdSHMB0x96nVobk5wixa7mrOc+H7f7HwHLRMqZuQlHYlrIN64vGKZ8MMFkntJA2C7IQNcbqQqIG8sNAi76KkhjcyuKPM21Ror+K2bKtN6D8lZfSEb9c5v0zjKn1P9apdKON1Sky+p+UhXkLit2tiC+2gA/PiMk1+xPHzObCihYuHYRwE6kv+YbT398HSqAW2cI5Vd/B+KXPRmXIJlSdNlFJrSXRsyU27uCHNHu0T+x7SRkwdNkAgDKWUaOexz/GSWDKOtL8DtTJD15hezE0GVKZ4ZNtI9bRV0N2mOlPEhqE4YqU3he5SKjmvvGvvocb45JtVbbjq3sqituRHm1F9Syj8g=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000371 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

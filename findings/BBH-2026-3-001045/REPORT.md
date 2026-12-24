# [BBH-2026-3-001045] S3 Low — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-001045` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `6c88237013d5f5072cc0d4e943e09401478a3af879295f95836d6ad0227491ee` |
| **Plaintext Size** | `1241` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-001045",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1241,
  "plaintext_sha256": "6c88237013d5f5072cc0d4e943e09401478a3af879295f95836d6ad0227491ee",
  "salt_hex": "4d319da5865d7500369dffb8ba24ee6168e2d18ab597a1f3de6743900052e023",
  "nonce_hex": "487410a60f635d1e9a63c9d3",
  "aad": "BBH-SEAL-v1|BBH-2026-3-001045|2027-01-24T00:00:00Z|6c88237013d5f5072cc0d4e943e09401478a3af879295f95836d6ad0227491ee",
  "ciphertext_b64": "4/5kGX5JKBn4JS/sHDMf3Q9yo2mvPr5ffQpgCF5HVjgenS9euZdPT+f+O5WssCtoKCJ4wyCp5w+WbMUJ35eSbLXhsfLKwFyILFx3lrJIAI+rPwJd6G0zGE4jPDJer3n65nCNzfsKYv4VAmXjuIGmTJ1ZtwjMEU8Vk5sqzxuVUK17UPGWbfCNC5ZvIUAK3WGUTS+c4gk5MO38qEPe7wl+vdLwl4E3o8sMafF9PwLxouNi8Jdjbnv8dQu8V9V6zPcKOWBWbbHQz8XGG+Mp7LY2iTvXI56NubXFApvHQd3NKq9GGnOFOWazXeZzSlIFcwEtatafljW7dLwrXpn/qar6cy9Ur7fwaFJ3Gc3qMYuYY0l50AXDC9o7+xATyEjieLVDuHDzUx+NCbwjbFcdcOLvMRCMgxPczVu/iVH4qFCLM0PsRESTe1MCAt/xS60R81dvYIwFza2zAaduEndN+iOK0/bGswfGhD9sGDb1t0dpJsgPAArSVDHv4rQtRSJoq5n64YdtvbmIMRT1dKwwJycaT7GYMHQ62Cd6vPGuCqk06ihOM8lBuBSzuxwe5PNe4xMZc7wYq1yneJsvJwRRTHl6kzwNgi0E+thE3ZERVCu+4tVO376YKTGA811JrElHZEAliGR+ED5XVn2zuEdBKYedBSipACyapaP8OIlVHKIblk1F2HSd4sHCNzUU+rZP17Vchev2bTkgO3oKXeLdS8Zo+aQqTD/xSHAQAGaloAWxLAzNZ4d0zR4HTdAgStT+TEhPb2FOi2sZgzbLwHTKoGymqhFMW8K7QyO+/BuYaI3N3XzxLtmGmutIc9V0UDDCEHwTabK4kfxxGDP5E9k+EvSbYnOClVIJ9pzzFAuNAhUMS/wyWP6KHIsddBWEmkm5aFiO5r/hzNlJ5ZK4xM2S/TadgiYk0Z2j2+TIxJ4kpNpDQtiKWA/TlU9eLQFUHd7Qa2BZc2er3MjKoEbkXDA2kk1juur0ktZp+Zwd5WUSLMNAY7LMzij7Bs11pIOQplyOPEryOa854H/AhghkjDNl8xHO5ZSacYnicyP5pRIKzBOZ/tquoy2u4/haR19ro06mZF+oBJnPRnbMS0n/XLL4YEThjXybX8TosRCZG6+ab7XAipk+FqBbmKu6GKvLTvWW0hAGCFCWc4uJU1mIJe+dN7qkN2wGxBMl2H0qIptd3FOy/quswimJSDyviO5/wQaxPJYBxFHw4a3b+2DNtpez1wTfoM/NIsLS6CDrb/14uKHUJ4B1RXKEHrFFgvAjRQgARInx6PDZsGTODE2Wik0YrmOFY9ug/6KMo7i+GJbSFVVl+Bjse6MT4S1xoNRQdIOTHKiDa8tU1ke9z+09+wsabu+XvzbXigCJf9lqxXpSrDFQOBuraSQD4mxZgZUgVYoHhBobm6JnthncYQ5F1ipYvdcdB66ohRjVe1UL30NWLwHa7Shtvl2PwDLGe4Uum38NaMfwFyaV+6sPfT1lJGW7zvxpYlnr0w9xlXQkdatR5tDaTLAzLC3adULofDIR1J+57Wg5U4pSfzlnIcNLMMkNYiuURWBRJ7aJyfOiNJtM8bjXtCxh5G8UK8o3rQhPSwmmSyKALN2edLHYISlHeGXNJnPOS+yLpmKRg2lr9yL/p6YR3rCNI1Pqmq3ULnrZH7CHzgh+8GLsSHl860LW"
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-001045 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```

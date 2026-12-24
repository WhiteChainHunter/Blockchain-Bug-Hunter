# [BBH-2026-2-001038] S2 Medium — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001038` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `0eb6901d911588da3bd03bf95aa6580bfa7588d1df80da9a4592b14a1856c205` |
| **Plaintext Size** | `1206` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001038",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1206,
  "plaintext_sha256": "0eb6901d911588da3bd03bf95aa6580bfa7588d1df80da9a4592b14a1856c205",
  "salt_hex": "939c494ea7fa8c36ec03e057ea29756e2eb8af17239e3c0dd6d5ab08ebf638d2",
  "nonce_hex": "c8809d6c2864b75312cbadd6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001038|2027-01-24T00:00:00Z|0eb6901d911588da3bd03bf95aa6580bfa7588d1df80da9a4592b14a1856c205",
  "ciphertext_b64": "Y7JJ1cF95KduIig7XlxjjJ2d+HHseUdd65tVKCEdSlOtr2UHog5BsAV69niX/gBGEuORtm2gFkvY7YUgi29HT7LdO3wUMeqrgs8M90fzFeWcf/S4FJFtK8s3QppsaX/BDq3mx/cpIJX1u3aVXJh1lnAonUVB8FKv8cis3xivqzl2jBIE6Hc/vvV+8KQWmC5pxxqkp1eIId1iqvv34B269iUps4KhwACdGNJufZmMMINPCx5k94Z6EyRbes6zkyL6YYnURLIj5fXUy0mq6acqjf3/U+j2KEdQIVoRAOJkphcFWQbZY96Jlx8vGDsYaZXTdTb5GPtRmFO6a32wwMpXI19F75aCn7lYlID8rGRYj+f6aMf/pzCMboSJ+j4P8EUJapABCeE2prZzq1Q+WllbtVwvX2iQUUOUyOysWhrHIWIIVlydkG4TNbctSvffXFD6NdxCFg/fo9phnX4t2WjkzA7d5cPhoj6V8V9wsCur2I4QyHbJjEK1vlbWw4L3ZqZ86KbufdbJh8Rcnt8TfTd8diLDGW32ju+SjBBW6czOQ7KiUAyW3AU39aRebL+XjfmnW7ezC+eD6v5zMYe8A7BFT51Q0w9plE3N9nQ5iLfDKouHOXTf6kPPPcyWd3Okr86wmCf1oo5t2H6pOWOvGVprw7ajpnuzKAG3namy6UK6BnuEH2o6hfBKnU4f5ieXIn7Fph21Ecyw5rJRkR57CdDlC1qUfY6C33bSniBIfywIm5kkyfX0/+zzyw5K5oMUcQazuWhx3IQeJqNTgO7y5vpJ2ZfrNn0T2DvU5wepYS1YLT9y+l1dln7qfAGTvvekU/ufdOZS9/9CddPJk4WOKBMBKQmgzARoa9pGO7ZCwdxC0xCJrqrF8kKiZii/pduzF2Cq3WrZTEDnmELtyQT++5ozJlgZPYXXJuHfbS9qwUO0ejqcXBt4wZVzmaakTr6F7x/2OpD8Q83BTxsfXhMzxqi8kJcQyyEhBCv1nG2NbDg+frJKLZ7HxwoFavsWW43zj1Xs2yU6sUW5aYI1I9w2LvH00NrWgz0YdESuUe/cmjOJwiwE4yi/m/3UtY3/ONnhfDYh7vfpiFvbIXfgx/bHj5+HAVOEGXMwpFmOTiqomkN1497ipt8E2B+53W3UOhSSuQX94PZ0UTAwYORB4g7i7xx+3teqZrsbSZ++WUDgNLiejme9xKBjS1Z5omVp/F6DoPv3VfuyrN8D+7i+Crux8KStwgNMJqitsX3oTPSVMYX1BuTN+2oBQuwLvB0f0p2P/uOzQEKE4O0ji+jaHRWw3bCeYlsRmmZrnT/Yb32FmPHgqkPO4zXxtFygWnzHWLBxRGWOj2aCg1hMnM+7fNlAyD2wAJpddb5u7rq1dKd9n/Aoew8N0kw6qiS6lWefyuPnbZx9C6Vjwhu0jf3/3vrrRRG+xQIH3eSFTuhHzx1Suk4yXZYECpEh8D04Con3ZkdZa1jx0qpRta7noZBjntpbKoUZkUpm1dflFhFoS5f15sxQopsXIcUwTXIAyGPsEyagGLwTqial7ui6fBYmWO66f7sUvJb48xQ12QUAhjIS7rJWGj1pMbcunNtVy4BA+GCCn0Poi7Ulc6OgsmY3vZdE0W9WxFyGQGFFaA=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001038 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```

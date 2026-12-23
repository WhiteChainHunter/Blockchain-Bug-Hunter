# [BBH-2026-0-000386] S0 Critical — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000386` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `8da3c148a6a0de5b92e28131f7f0e1e0492db5a26b102e3c69446307041ca6ff` |
| **Plaintext Size** | `3019` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000386",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3019,
  "plaintext_sha256": "8da3c148a6a0de5b92e28131f7f0e1e0492db5a26b102e3c69446307041ca6ff",
  "salt_hex": "fcb8a36ec43c904f1761c9df5ca791ebea1759236fc1bc76e8ba24064be66520",
  "nonce_hex": "41972bf3560a758799fd5c6c",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000386|2027-06-23T00:00:00Z|8da3c148a6a0de5b92e28131f7f0e1e0492db5a26b102e3c69446307041ca6ff",
  "ciphertext_b64": "YDkZhK67yuQ/wHr3pLkLmIJ/KH8i6HCV9EOGxDV+g/nBgbgc9iSf6V1HzzbC5FaD8ZTz9dVeVQ2YwyHdZo9E2e2gX8U1xEpTAWqU402h6WyEomf9TL93r1zn0Q4lBseTMcvEBoz7pXsrLhU4u8kxCMTfYgnt9AlVUhCi6U/PfVxRrRn1lsGyrSJO2r8BphkabD4DmWkZbJWALbKT0aPR05YDbiYCFNxRocbe7bqLyPzqUeq2/WRCEXe/ZyHO/qB4VWRiDws0IjVt+LhHtH5W19LfB9NM08+2OFgajkxn2oEHUKihehjqfd6wwpjkAHPmwRrsmd5E87SlIzyvbgyGSq1ia10kFs0NYG69zekwXimUIuER/VBGRp4fF487Lj3xQdIEdPn8FlbCy0vtopYCaEuiSqDSgt3UPh6jjf6CdBSEPhQgJwAq3pYxJ9AHpUyRXu8mZs88bFUnA65dFT7PUkhuQdRDLiMA3ZQUUmgHfrsG35Pha5KZ/GeZse6qcUIjvFCLIwhMkf9RmtITAKJXiAc4L3TeYM2N8Ae1oA9P5gdWvs+8REbb+xWv9foW77caa4VBbA9CQinvl09xPe3gTqQgvvdnbihp0kMm3LnsC4hbxlfGSIP+qQ5YlU5Je9+6lF5pJo7lYle7KrB5nWA6xgv/+xcyI37pAORtwrngEmVUVA66xg4KvqJK7GeUEpt+7vKbNb0vnVG+CnK/ZUrMtLNsSSszaGbqEfjGHFI0dwjNc6sIY27ZBKGtfCZKm+tC1lSH03laBbVpO8sAA8EzHDDGEar75MGRN+ppu2dOQAcUFRZ9y9jmm1hKikJH+bAExB579bKdjVJFXxWx8H0USs5ccKxN6ghCcaJCAx4OmeYjOB4nJtLSTeGVOya9aB3iv6EUX0/vtPuUc7EH8z4RMVVmZHo+33spGvFNS43vHRqIamcdRtW601O3UO7JgMWk/ZTuli7/2vgWK9MajxbBWqX8CAb7+D3z+VCe33873pLxmHudsk2LZCLpVlG5tdh/UtxyoCyaB4CREfbOINJLCqBeAwZq9fGim12rwPlNq41P0BrCExPfm17TagY3fAGJDIwZoQQTvw9Q9cdyxwl6FZc3cEtLpuOb2Kqe0bIN+yQl8FMrkHJJlatwaDzNQewdPmMLfXrlXwPDD4OrY7P8b8YOeWR604QlXJEe+mwbI5hO3xs3YEW84Y9EfvG2krqWsgIIRUIabQXDpkdyTSq0ELVmwtYfIM5zgnVDtEb7FEi4b9gA1H8593xcZJkOcxyJlEGIrmuE/AVS1tIbSha6+L3Yg9GRpQC50tlEy330DLxCX+FN7x+hBlek0SvlW3FJNwA1kgDJ5jX9+lCkTIukltlfmDvsMvHU3iQfiwY5qQ0KnZPXr4eDPHGFXkAY/UR4WAgXP8C+GY3nViyuJaa9oRd69hI3qzV4aqzmMS0pWVABBU6wkKyKXaYo+ipez0DANXg8KOR1WzgwZMzEmzjLZg5wJF9VSke/3rLsL6DsP08fk16ubpRhkjhKl6EDVrYUPZ1W62UFqhZp2Je+YG+/Jdt4MmLUf+VqWsv2cACyjM2/MNeqbgz3uP0hTQqUms91um3MnfWie6wkieus/mlb6Q+7iuH+hxsbQ/Lk1yPFlo7zYFFxthDy6AQKgKdMbexTjkNjUmuaC5W0lcHzAF1L8CBBc2caKI5l6+8k2sy+dT7MpynRT9T3pYrcjDQXLcNtzeDwpH6RxSCC5lL8bZL8qixAF38WAAyDFCdlWD9eYnvKSw8vbNeu6wdwk5r6rOelQaVmNeK4oD/171kXdeVfKcNM2iMlriuwd+ozONoKx9zLXWGNdwDBe53KTd5Ax5Opjjcmsq6bU/QTdSPqhUBHKdj5lcaZnfI+qJtewNV4JZNREfvp3zVQxxDcBi83T0WEORGDL+VWyzJ6KyWX1AKIgJkhSJS7gS6P47bfdWEI1VEZYxbn61lU48tE1SctwRz+VEbNxBU1e2BqHDMjogFryztJomnGQLZkUiTQlpfXPGIVQ3d4y8X2e5FNb0dd3YXfQO55ZtMhW2GJfhP+a0ma5Wumvo9X8UH7aunDz1rDQwrUhD+sXavNE1rCjPRBkbS46gx1PoShMYAtjbeRjW26dlfI+eHsn/QFb9GMQKEO68M68iZywRexjXnqjAvAl7m6IktelOrb362vwuNZ+mgwnKd/o8R4CQS2BssfbPzSp6OaMdq4dQellMiGIbzm5cjUcS8QLmT3viacnznvYrRE97lB41koSLu8W0Nk0DMHLnE16TF0lWAevTVIwCvIfRN3VQelhiCZmIfLIWDIbmBIwWSgXJyUfhx6lNwUDVl9W2U5iSO6BU7G/TgP54lukaW11LVSxol4g25xUExrNEBthZvaAIvsad3V2xc3r5ecRpS+n0YKqhrmPm511tjVEGz2jEYD8/0aQ6veE6TaNocAUKUFMzqNHuBhngEsJnExva/o/UQH4WVpufBkF3idYNdIHrwKHSpvc/Usy4AcBWbf+hR0wcXtoCXKxHL4N8yqRJI1wdR2eQv4szC5u9vX2CSxWdEcZSIOwMUf/fP8S3oQCodCCHRwkRR3glsGViY0dKjNxVeccnKsNogRPTxwyBIlRosMW97NfBY9mhe/Q8iEscB7z5SbVvoJ0xiZkF7L2pPXTUKbnTUVHrMCay42xgpcfKmGp3SLhmbAd844OY08giEbd7PD5KFmq91pz8Xpw04rIjRXilAOjbrEC165232elV4d7LlkCdD16Q/aCEHw64GBOWzrAj8ZP+2fz1DoHSZTOtYYAsE0zZNl7JrBAtrNWhQQGA01PFbNKRUMSFTT9hpOR76Tl5hCX+1ZSutRxwUS8NQMVjFNsr9T5kzIBcoblh/v9JmX+B33zyE4n9qZCHIHg+BlC0yN53PMm1HEQeXsC/+E5lqRYVYOvoIa7cXGiD7geGyOYP4a7diFmB53pqX/uAor40ObpSEl/hRTMY28yChgLqG7hOC82unTRRABtUWfx4MHHPK4Z44WdHl6zS+mj1YS4rlhfhiWNbPQZ+02XF+H2Xko1hXxv2LI6B8L3OtwTPb6T2ECc5IBLlwxJrOc7HpqFjpjZ7KELsR4JZO/xqO1LzH1ihfxAmLFStJS1xxZFRUyGTAveCfGkGzcQLdDzfVNDogvldl0E51+qt0v5lw2rxWXo31JN4Wj/PGTe3hD/1/wXLSmZPgjq4W8O2xFjw/XZgTer1UWksLZfbBXf2ELtibNqjadOPbkzhnveLyP2whkwsjSpq+fMF4mRXz2+IEN3v93V/YJY/gToM35ny3TVqJ2IVlnWbV8eH/V9ZFIsaJPKaZt3OHLOpga46Tdjl5f/5W5S4mynGvjCXffpp70uwTCRYNmQXQ21vxAO8H4r0tWOlWgiuI9PRcv6rZw5/2hvwjrtXhXh87IZ+ofIHp+ksxLp+k8rSw7Jwe8upP3lt/u/TSeoh+P7qJ6QsJEMyJutLyAxKu+QrrfqZ1a6SZjCJPN1eq2eG+dCmM5SvKwiyv/J3BsNpn7dnIBFNcnj4esMrSWZyfs2j/yVJ+oQV2kW5Til3CjhHmJ568F/YFhsWEqNzV58+esqSpeGLaHFZ22GMiG/7wdWYw2sk36cAVE733yD9TWXk3BQuMixkRlfeD1uTzy5qVFV/r2tdek1MrDQqkQrvy3fyHd4eytcrNuHlkXurrlq1pAQyF36ByyPrntjJzQMhdE6j3x/IXa3MboZaauboNImJgn/GgFa3hGwG5b1ZEzpuEwshpaGZagpvfqX8T5BA6cI0SjVLqWzpYV5sEePYlPjwRaO8pbgB2piw9EP3o1jYKnVZYFBuPEfhOvlCk3MJz7rORix675bb2OweNq2OtK8G/RWKDUvSWZvpr9E4cbzDWn9jGQfakak5lyBOgLBv7o+ajlcGRk7KLC6myLSNSoGXIHT5u3bsvflEBxefzIOQ5BHenXpZ+IIP6o7a1RdvgFZEVlwjB6HyEzp6wu+nmOm1XVIudNKytKFW4laAEi6SkMNoetThIriBcK5cgUjA4="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000386 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```

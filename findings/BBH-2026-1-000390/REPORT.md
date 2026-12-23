# [BBH-2026-1-000390] S1 High — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000390` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `81d966ad1566e80ec220c6a6429239cdc7788610e8a1562acbec02659f2fa306` |
| **Plaintext Size** | `1678` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000390",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1678,
  "plaintext_sha256": "81d966ad1566e80ec220c6a6429239cdc7788610e8a1562acbec02659f2fa306",
  "salt_hex": "16e6f844171ff458059d1b86cc1977993b8664e5cf1503b55d1727dc89dbe10e",
  "nonce_hex": "9550b36815979fb9e789ebbf",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000390|2027-01-07T00:00:00Z|81d966ad1566e80ec220c6a6429239cdc7788610e8a1562acbec02659f2fa306",
  "ciphertext_b64": "2h/jayi4C7x45WtgWfincoi4oNEWWQIt3Kz/eaayVOBh1lNSbGqgfZkzCz5yG9bSPmW+hS/+qNxrFylmmRfNuXvppXOTuIz4EKkEKRiJz67gxz8znFiAcstdWtr9SlCZmNsKucw7t+sCzofKeeZa5luOefPLWUXIvYgHgATfVeAwEMFHrmmzrijuZuNfXkSUrX9olkKH1WDYpLnwgdWb+om2PY9scHuO0UUC6IyleVfKO8VH49zv26BmidjLlOhOxG60wDlgKgfPpzfHRkvfwZWoYHS/0hU080igb3i+BSD/alYAMDS4kLqwDR5pLKuVWqaXn8GyJE/13h3isa7/Be/jlV4+/r9/pTmD8DCU2D1uIlkZOCncLjJP2y3rKYc33l8ctMYHGVgUyjzsdTusGl25sMRJEYPeOdfB3Som6QWmj/GolKEbGP1hGmDsyWjwwPCs5A+U9PxHaz6fW5/xVrLsx9vZboWVk2FOThrHP+F1yIFD2Gp8Js4/tLxkhrPCBysuRbiC7+eAAWu5lILAR1Gzpv6hTQT77mjXRcyLD+EGs8xuTQMyYSeZy5D8GWQ7H8A8tKYxuR8K/Ni5pRVu+Cg4BNIZk8k1pPVZhKYzaaJ8APQL9zxVvQ5swe+vlE9sAtHXfNWA3zZ6oaX/XPsLKSDOlIai5cH28cWuU8Ohw6bhx1Mi7hmwxXJci37WjZR3rFd8GLIX3GdXe5nfSQlbY39QPLDB9L6M++TignPT8VTaJYeiwMmHF+WM3veCq3hdaQ7TdsPE5cSsurFFLGDRSZlMMdhG5FKA2AuMG01NykB2UYkPe4TCn82QpWKkNGx83Gi99+UGE5r4FNpSYL7RDBX02NUDwSyDthsKidvuyAaoXUwjIidNulNKGFFAKMIhFvF2ur0THLYZLfRzwyar35O5ut7wafc/0BiWar+YQjbwZNL7N2KpDyiUx1BgToT2Y7MkoRa+1LXk8AsWGQ7v4fyTy16FT6wqAjgn4kxb1y+TDdUXeSWN6WbB/X2kM/TLULhGRL21nu+bZD7XtR7h0hs71TZgujnZvexnY8f7pmkcVoZC5Np0n6PQNFu7EGEExIdzimWKaieEjf1oDFZVNV+8HEuHFTyD8MyuDeW3ucrn08QENENIaDDT+msGOTOi1AWIXc7kn9H3i/VZg6+LA0PCouvQfJSxROzSgWWMf/luYZwX0HYhRBsEBED1/3FFETSh7U6XElNWg7prDqaduVZfBkszfOZ7bH+W3+woLgzCwe+rlUOHHCUnj2eEJZAPcIOknwuA5wcdVA3ZzvDzDHnU4mrL7azST9OEOXjxkvYD+z1TokfkBPNzjHASlgi2dby7fj53soo6bN6/2BvmM7hKHaD6DkCjXzB84r8OLGMtmB4daLvB0xg2DW1J5YpQZHfQ6dRqgL8vpGWaay53Ha5SVEJB4RqMrvG5xeZHaTPNP7f2L7LwuQdvTI6GnHJjnUBusBtjoO3aLLCh9gJSVD/6piqglAPVoPus/CNd6y4h5IxqBndH2f/fq9eRspFZ61XVOT/u35fqBlkK8btY4tQ66p+a91gG/iCa8lGOj3WU6JxCbWU0s08yZtJ0z1NoAq3nsJ1OLjrIQ0+fT5tfSp+dbtmBNAk9r0+MebHZRKeeIRioqeyYc0HOPJChT18+J0UY1s9jrGepvgWszNWSF+K+YVIwPwqWVKF326+Sty+oSFeVLH9G6ttl5bKLqztsAiFZ7WeI5nIJfKJs69ALiYDGMWNKpO7b3CZ1ZLNXZpoHkFli22JASstt4SaQmen63IvNU1ZiuodE13aEEL2RVlDXlveZ6n2nCNNurjSDqvXUwpgg8qzp8Whed7cDXyWkc86GOWdMoi0yNQac8Zme5gUVlLefB1+HaTSRMsArl7XdVb88NQyesBkmGlWOqoUGWhz3JZhaNpc4SBksgC+CZwkQ5Pif5daHEhkxcFtzJ16azqvq70mFbUQsTOA+6wGfrbRXFNu/Yc/vEjzMcT5IGUb2aDbwYVXOd6sheX9pUHFxEZXbrEgCtiQ3ujyVOyXABJjo3ihj6W6F6UlrtQbzQshig/h8bwbAWpp4DEzPZfLXtx+xWMx1l4U95UlZINwfJta6Hpy4IYf+ZfAKek9cGv2qLA9dk7248unn+y+I/H25BPMIySjpqUWtfFq0pGPGoMODvPfq0wacyr6orePrLjOKJ/GdKZdi4tzmV9nZntN1bMuUCoMk0RqZsPUEA7KK7fIqwOLazaBqTsTfUUw="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000390 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```

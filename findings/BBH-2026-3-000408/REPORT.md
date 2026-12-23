# [BBH-2026-3-000408] S3 Low — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000408` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `f32aedd695440c426aad8340eebc407313e3cb4f001d4a211dbdd61b0f1d4198` |
| **Plaintext Size** | `1057` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000408",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1057,
  "plaintext_sha256": "f32aedd695440c426aad8340eebc407313e3cb4f001d4a211dbdd61b0f1d4198",
  "salt_hex": "ea0a0220b380b9f49df837eeae168fd8d04a9af95dbe7674a9763fa727208419",
  "nonce_hex": "c02004fbeca0170fb520e855",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000408|2027-06-23T00:00:00Z|f32aedd695440c426aad8340eebc407313e3cb4f001d4a211dbdd61b0f1d4198",
  "ciphertext_b64": "OKf7PGF63tujFjSSeb+1oz5W0N8g4NuR+EguZ92ylTB3Iypwj03SyE/aEdzgqfUHBqNdh1y+AkxuGjVm9g0WGGcWysnTxEKEua6HSYxriGNuK+DPcQwuEkyFxnoAzK5w/ywr1KIfw6Xi8LjaRVMD/fsZD4WOeoQUiqWAHtU1hxeY+7kBK0ph+zUWroCENRyVI0Q+RMt2u76zj+wUghkmyq32LSA3QnlfW7dLQWjyuppgz/PTh0HtuYFUkXopS6PYCeobZRDLNUsPAppve5QlVc3iWJObfYpwn/c9Ib+yckJ4RhF5ID4xJVp6QXpivKMwWsADw+b9aZDpA5bljN5j99BGMhPd+IU5dk7V9B2vXRRl/QGqmJKHFD9p7EIDSy2eSgEaGAFwb5r992QmQQFdYLKwreg68ZxpB+cruEQzjqUb27lryjNA5fTX0Wq6w4CFARJ9s7T3WQUZe4Fwr2EoMvI5KOj1tbQuRDOD3HsLEJ4rjHft5NxOGVuxUuSy8zOzCQnQ4bbnAMjx9iyUbot3oCRRAyF5PgG/SWGSs4qh+y4lNGJIOpAwxh8dy1miNHJH5UUfkOSYbHwv6Vu92JREc4vwSJMHswQ8TPCjhWUMm7Fl3+b0DNRXQIXgulQ39s+GsULIjoh635VevFi3wVopG4N9nIDRblpwmLuVp7b3hyQSyNGIEc0DMHXHN9ksWSJiW0lpdn6N3WdiDrBGi6MKyiYa0CneXRsn9nx7t26wmG48KkDN2qXwewOQq35Y3kVAkoibq+/PMzaubYqDJz+YyoHqmO+Nx2h0WXYY5suMY9J/BPTdi3RywfBa1a01KJfQovUYBMwIVnGl0i6DNCQwuIekaLaBnGPkwwB1FvdXfJth2bAx4O3gDPBSAR+hY12pkY8zEXAHYF75BeS3uKfFhe9DWtQlQURMeM8Kkuu7gDzhjgzSFZRArVtXkPFxtyU5YvlEvS/SAewsYkdYCaUwZCpf3kqBNjX2WdqAmlIYe65Db/Wvx2DGuywC5E5XsLMTf1nhC+n6s4sRuPXMMpYRHG+a/rkjYIMEfyID44kTtKn8pWZ/rCOVfYOr5s0SBr9jV0ZJ83tocrt+BfLvyR3g6tBVlw3eqfCIsRP9KgST/bKBlhWZBgpoJjlMkqDxGBjV86RapfZM+zb3BbVfq0gMgYRy+p+RI41jXH4meBfIWfUlNxgZtFVG4PDfnBeBuhmBf6XoWpnwje9iIZxUX80d4By3XQh8CgUrmZjnNIZ8YpTgEFoYCJY0aPP+h8Mo2tCeZyCYuMknG41YA0K7ReOEczeAxN1Sb/Hd1LjjfcO4jfKn+wFGR3ftn7UWbhcKovjJ+sfXr2Sf3OMvvNyVvzvbk6zOf7m0uvkxsDiqyOiMYPvYMR4MrjNUooEObbhRoURxZSdR+a7+MjOwVXSQKSYrCfM="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000408 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```

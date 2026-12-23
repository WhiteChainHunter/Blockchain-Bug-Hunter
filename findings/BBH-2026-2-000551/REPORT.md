# [BBH-2026-2-000551] S2 Medium — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000551` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) |
| **Pinned Commit** | `174ea32c95ea1a3130802f530b9fd1a6ac43dbff` (`v5.0.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25vw-8q7v-42pq](https://github.com/babylonlabs-io/babylon/security/advisories/GHSA-25vw-8q7v-42pq)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BAB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `72bc70dd0c452c6e1294b5d553c8bf2ca10f2699bcef2c26db064b7c05e302db` |
| **Plaintext Size** | `1568` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000551",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1568,
  "plaintext_sha256": "72bc70dd0c452c6e1294b5d553c8bf2ca10f2699bcef2c26db064b7c05e302db",
  "salt_hex": "710187f66c59f35a4e5741a465ce2f2b0c56ba6984e7b3adebe1dc5e1479b8f1",
  "nonce_hex": "78fc8c44de850283288acb1f",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000551|2027-06-23T00:00:00Z|72bc70dd0c452c6e1294b5d553c8bf2ca10f2699bcef2c26db064b7c05e302db",
  "ciphertext_b64": "uoA7VRkwVLnqx4SBF6NIAuXEGK/dsrtb+nNweKGzDi6HsKBCUYLoHV7cPcLh8NIG+WH+sR06PwCc+Kj2A3MdUTrX8ioTg3GM1nvtI2rgIJZD/Eqe3PIpALugHg7o12oOLm8lxQ5k3dbmieSJdv8JTJyWT8PeWSFgc+06sirDyjSLygl2kFa4+eCfWf8Ib8l8HQrdCjfPNYelrQ3c+EB3k6k8e2iKifTAEgO0oeyMfSVqVXWFw/OefuHA4O+ERYU4JDMZvfSv56ajQMvlbwvjWhLZKJrUCayWyIsIUGyDHgK8M7e1+afSVt9zTNUQoT0UdNE8ir111jqIrbWvsTCuvA3LGLcNji9Hm5KUiBw5rXDq+DFvT3DWEMjLj+YDAEvCvaGebs/x/djW2O2s0fS+otktE34pABw84w3p4StYN2swcmklYqx8DiCuwzal81pB6Cq8b/ljjV25IRR/bNfvveyGXzzraOHccDyaMFYD36uMb03BqWpVOk/8ZtuM1e0mSeDOj7P4vibmsmZMInd7RbAAx5VSrAGs1c9pq/UTYjIn+kscDyxU+q1SeLgaJKIr792wiCPQuNakAhZ29p8NxGCBE3DYxZbHUb7+tuVa2cJYFTXdrvijqH1T+c56JhaJ4q+3+39kASZQEWAWwg5SCOc8NK61TEyjPwhT/PdBLSqzQgsuSr+0kIJAeOE7hKj6jzc8HZQX/Wkr2bmCMF08uExvTDAMbLMoOb5dnfvXzwytTBNBEEpJ9teJElS2zcPvTRPWqnDevKzUWG4DHQE01HiV1uPfuLQwDDC/rZqiOkB7fjGyvumH5c5lCzKEu7S33DPm8U+ba3z+Fh5EMIV0P/QEfv7oQvZ9TASqzuv02IZX/82VFwpM93GlI7NuHaxoVhGVTYSS9C9b3JC2v/tRlVuoQ6IqnLNyoWhXJcbXLceq1/Gn0HFMpxvPr5QOV6rbrBM84FrSRv4p8qoqIka6ZjlXRB2Q+jeJeDLvItF3HcSxcNNMvJGBPU7NH5saNyBRLnM39UYYSN2LwlhiGKp9+YwAOz2Q1ZwqenYjum+GldozDw3Y2++A4s1tpNy1sQvf5NIRR1G7jSoijmGJVJm/E8a0HCEwUmcgYGo/a7lLU16pwD4n3Sja1UOhawW8r6YJ9tuI/2dM8d5sz/9bXkkOaSNq/PjUnNJbQWKVUxJI96s+bYmCgqJBX/bq98p9EQInkirgptZR2lyhedUgxF4vUeFyQQhIc5TQiqDonTuAXrrtGjD00MOI+EqP3M6Z6dRCLnaYbjH1ZhzV8QO9ikgMAVsSuFxQXDgRPVrZ11cNSbOytMDnvHPaI6TOLi5wCT/XMFIc3vIeVhyy8yaLyHynenTBm0EbtPz/HU7n1IFTZ8lpg882vtCWjojLIuEFX2hEWflAJbQEMQjpMXQ81xW0ekfR6CLehFMmXx5s/1ZneYfaIzLGUimpvSJP4+3MmomYS+lDrbQ/utJsjqk+VJPYe3S0HeccyJqOy5j14LQjCeICgZFxzKmfpWovDbK09psGnPucV3OW8lfo2r+ZjL+MYinF8yH9GdA7MBYehzAhhiXPAIbcoRl4tkCRAHuIQZ3716TfovOuJJpm+QqA9G6VDiNkFQ0++0ULUmifg2aJ4Wf3zx+Vt1G5mcV9B9IkoRYcvHJHwiTGwq85ohlF5ir8GgyCegzACgvHgx2xgINaNvODIyxMeAN0sj/OO7oIU4q+tCsooBnoJDxGJsx+IueBh/AlK6WMpddN/xeap/FxIH7iGlOd8n6akY+Ae7jHAg2inIOzzfnaEE3ncVbtkTZ2Rw7KOYdn+wjqZxjJx+aDGZhbEKjg19Bk2RhzW+1YNq64ITEg7GHkBsDLzuVkRE6/Pun5T8Zep1FfxDHZXUINP7sW0q/ZQkYQkjpIKkzpOa3yNIBtkgrKGohkQGcDwAHvL1A/C5nMHZCRExKgetWQwpGrySn5Yq2/76ICPNvVtZn6kV2FBSBVco0gbuVUab13hpGP3LerbqrO7MzCZO/3RuTf+8mo/Q0pEsu184PVTazaXPX9H6g4vBWgEvWPRxYMtEgMEiRhArb1c0PRYekNAj4izNHTmRK6ZgDgxJ2XjUC3"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000551 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```

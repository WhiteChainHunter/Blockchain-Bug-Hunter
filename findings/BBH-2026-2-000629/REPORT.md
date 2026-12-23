# [BBH-2026-2-000629] S2 Medium — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000629` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [chainwayxyz/citrea](https://github.com/chainwayxyz/citrea) |
| **Pinned Commit** | `03d739f3e3c139a1808521a8ffad6d900b184abe` (`v3.1.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CIT-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `bc192579da7220f42134847a3917b692fefc852b73206030cc71e47fe4b9a74f` |
| **Plaintext Size** | `1400` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000629",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1400,
  "plaintext_sha256": "bc192579da7220f42134847a3917b692fefc852b73206030cc71e47fe4b9a74f",
  "salt_hex": "bcdeea9280b6783df1e08c5118337ca5701f308a5fb7cf571281cd33ee246431",
  "nonce_hex": "c5ca9457f3b221bd3dca6f29",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000629|2027-06-23T00:00:00Z|bc192579da7220f42134847a3917b692fefc852b73206030cc71e47fe4b9a74f",
  "ciphertext_b64": "tWvvXpC3g2Bc29T0T4XP6w4S2pdF2ibNWdlHqaG8c53XWvqZ3zAWATcmDV4HeLATJ6X3Hykd0fU8hLupTPoq5kU6Gtt78KO2lq10OAWUano+ZJjBhVfn9P73IFRWbfUcMihChqPYeJgrwcBaBIavJykx4UeV5VGffrAQ6ZrnvSOq56sKQEGcFIjyoTtyuhHHfgz+yoVS8HEC+HI0prHsma485Aqw9zIk500CaeZ/pwRdcZYFq2J18ieeixN6wwhch0kQO5Yg1URV8Ietv76pGwqrF9M0QM8J26V3Lfd12EvpQkfG0JsV6JGCqCRjC30Dt9hHlJ4rXbpF1TRDBECt6j+ktntIptsk03gTKukNdZffgq2o8/+UkoSVs3wUvljk6E1zsoycaOzgbrW7NmhABO8MByf9CkchCsgHvShUWZzaX9TMXw/PU7ordvJvCZaRaWwLfge8p0i9nQtrz16/meZJvY+mdCr5xMA802Ux65cXEGEeYKY+qOZWve9I0KJfLboC3QBE2hGEoO79LtLppvyEvg8I5u7+NX1nvR2DJ87jZC2qHL8uSTmLKqSyDB9YmtJ7aRWxLkDCUU99jr4j5FkylXMMl21KA4n77b+zBnqslhvLlzcLJBacPOzqvCq5OACg6dMSf96LNHT0HTqG96DBTqyMtDyrX7mJx3p6B0jC5AeKA8eAC4hGc7Rt6IX+T4ZY5G4dfRHRndD1p/0EVBOwmk/qUgt0wWpXvLjPnv9QZKgR/b1pHfDmw89fbfCjz0RC5OJWM/c2slgXZX4RE/6ErvXk8ff04YjPhGaGZAi6vo3H84t7DjYT1gln2IUAdLyx4DjApt4KM5kQXrao1DeB82Hthxb0YKGHNX6K42MgcMVPA7fRtuGO1U1tJP/qg4qPv77bMLrytot1MXBYOSUs/CC5rohGtZ26cNCMScvQ6m5MpvfJxpVSX7fwwy7RkoxjwVb2a14DGc8jvyKFwdKaxk9bS1xdjlWun7iY/NRA/AUowiVFE60ppJg8/S1jRwXT6b9UIgkH1XPJI34OQh5B8x1pTZsAHFdwCsxuf5y4uxfSo4rMutGVKhO5Nn7dkcHg8XC6UKKwoSN5M5S6GYUK0gXbjkgnEgnLLOTWuBE/g3F292+i3NWwuKv2sitvnXdhq3fufZyMQ7IG5SFiGs0zBTCxIazrs4hW6ouxFUxZdxTVrxnc6rvCW2EcPgOn9jNHp+2WXOOkelBHcgCclBAn53rGSSMHc8Z4ZhVYX7hnrd/FIk9uXk3U/PZTC+j8vdIUuxig7aQgwFq0JHodj+ClUIQNGiMMsNY0kXEdSql0Id4gwFXuxd+Tfve/vhzsGhg8H0NvBLy63sxjJpFNpyNfStSbnY/H1OVgg+9m991fORVNshnCFMpRNWsLa4VAC56bB5iHb+NN+YfLCU0Z0gqEfn5UJyOjCVZH8F+2vpaQU5WpNSJg/0OTTsJRM/XNkd3xvqJ35ZEdzQCV89upoi9HJnl0hp79/Va98K08mBNYFi59YCb5NIn9bkmhj7aiADN6uSTQUAFmY3XnBgL+faWWEsoOoHjh9EV6Z12k06fd2Nf1IhXiRDNSUhxUW55snfma6bHpbfgFltIgjMAQLWKTYmV41xKy7XNTzFD3vK7Qo8VJgAt/YBJA0mFTAhQZSbY+/aD2cuXzVGm+gy9Cqm32lVB41st8WYNWK6OjRhqp/ak+jgM21RGtMVImpMBps7XcN0mvl5S7tcQqJJ2qt0a54VlW1kQeyOkeYxFe9YGfRhdjifE7b1c9p8j3uSsc0p8EfyCRA21T6ZuNhaAQTWTdmY0rY2nODrlqCXWgV2xpOg2/OKBCyCSCKeYjihfi56MKx1oQgW9BUvBZavdOMZEifqsze/FF"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000629 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```

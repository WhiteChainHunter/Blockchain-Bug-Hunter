# [BBH-2026-3-000632] S3 Low — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000632` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `1a271cb9c37b366119d3c2d2e660506218f52ce6db0d70cc8b64d2cc212c548a` |
| **Plaintext Size** | `1420` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000632",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1420,
  "plaintext_sha256": "1a271cb9c37b366119d3c2d2e660506218f52ce6db0d70cc8b64d2cc212c548a",
  "salt_hex": "bc56bb28b617e47f0aaa0333803529ce53640b1874b73d03af3080fc7d3ceb3f",
  "nonce_hex": "4aaa242c4fff8bba90f6ab27",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000632|2027-06-23T00:00:00Z|1a271cb9c37b366119d3c2d2e660506218f52ce6db0d70cc8b64d2cc212c548a",
  "ciphertext_b64": "ZOxH5OvLSJfDeWjWFA0S2aHH0OZXF7YcXzsQccTgvR3ek7DLV+K4HD/NZBSteQISVV55lSK+WnYOj8xAhWyan/yOb+n4QCm4QWqs/0ydTnbXfzVXfxYZlNwCm3xrqfIxVztARhVrEh6PCv3L1mli3m8jjuZWSY95y+UQrzfhcP9AEvzYd+H0KtPS7hqye1pHjn8R+2nU9CRLkDDnPacgtG1EwSJ2u4q50snkuemMyTh7wew0zfgHXOiDqhtBPETkEUO8SV3ddlR7Ag9HjDZ1H4PLzboNwcacm0xkXwemJHd0ttylxlSVZUUWI/+o+AbfVIQ7DOiqcOQ5ntLoliNApQR6V+TAPXMAx2VSlQLbgstYHq7hoyzbW2UOnIdR3kQIiPbzX/VPYyvGTXbQN6uFkWE97y2bx/avIMeLvevcrjfEc5GMARcO4NDcv8OgFAWhB9IgbOS1KOOOCvvOpOWBrKrNG2DxKBS694PPJvKUOKy9rD/Gr5ccIHRR3ZXIIe+q2Q9qERzcmDucxXIDEm1jThA1BwtICp7DPVFZoKPdWiAN8zJ7dwQjPvU8laiUKvViO0MVO6hLNXK1BZ8bcMYwthk0GPoEwB9r+s2FXriQr9HWmdkxD8RrKUus850eMBPqoXKjPsqqsmp4so0HklrI8qgij+3DekyL0LrZrlnLvl3T29wjU/rcaam6A/t98jdtvQk9IKSZANS7iOBIa4FDjwh3/unuqOzCudJ1EE3QY2OK81RoH1MhOMCmq+mrye3XpayltZdPilyol1it5SYJ40G1YrYFJX9LzeSTdaFpsZw0IdZuaoHk0aIxpcs67r8AOrPc/isfOCjhi8K2V15GxuGI1VvasQQm0WF6IOXSdyxasNFXEXwO9Y8oreZr5wjTZrTrnJFus0julj/Q5jXsLFhyAywmrX5pWvhvpMCOFCkuX99gOdguLXwvWKHQkTUQ7skIgXQ2IH3hHIh0x1iDe/WuMonaARSiYAtoDiDN/zbJUyWz5kKHE/iSfP1b4iBOc0ishcYDFGc4e5cyBi/oWBE+RNVY80n7eUihiD0pOJHZAZ35Bg4VHo8Qinrbd+axx5X/boOZbMDuw1H7smwmF0Dq5du/QVD0S11E8xmy62V5G1gnycmJdZ0z6GdOrqZai2SHku47jxA/6PYH/MM6hpcDtaG9Mw3TAM7xCG0QD+6QoLcF5E/VKSUQWp6mU6Z1p9g4BENpX3a3fUszUG3jkWB2cjT44FYU7wlC5dwI0Lvr0fFy0g607JP9tKZO5CVthspC3kr/oeQRRMV0jtpFT7Y6IfTnFZzLiQGEO5cp7Ue34lYMnX5b01tJ/tTJkxnSg64R/4C6jcFNkFeogrg27GhnHFQ7DiYjLWOoFif1L05noXHvk2PE+yCa+avq2AOEbzn/5/0wUgZZfu4G6gGO/xnxqG3an3bZqhe8YdeaMCIdcnqGYiJ3cL7Uo59JJOkzX2uT6CrgbEUiGM41YMwk4TFxAk5Sqq75jkkGH3HvNnxiky8nW7MZPh0+ks8dT4EzDJLCr+KzhU+sdDd9sboBM+6IdZq+Cw1lHWZCR7AQWhlMdWrx6KyoL9Yf1G/y85LxSzq8FNrGPBMmVtv3JQfrkJdCQIsXF18g15JQL8r5+ISd9C6tnW5BpCTyMTm/hug68Sw7thMPBBdD+BSbG2eY2EYIsz8RxZbQeFnoWxvTHSNlFU1VHUJtKI6E/2SDT47S8FfqPOMLwQYYiMINBrD1XecUyqx0HG4CEe2cV3GjbWJM1Soff3vwMKMSx0OuU8F7FGWAg5MRAZ833Vy/hDnLxgSVGBzlyWsifUv5rWVfux+TjtyHdcU/ECbAXgZWsGyegSzqvFvID/LHdHZu4oupOgt+QUP/LbeRtIBGivZOOTeW+7kN4QM3uLefTYQ="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000632 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```

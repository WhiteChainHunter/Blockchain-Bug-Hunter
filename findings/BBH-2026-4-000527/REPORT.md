# [BBH-2026-4-000527] S4 Info — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000527` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [stacks-network/stacks-core](https://github.com/stacks-network/stacks-core) |
| **Pinned Commit** | `6f78a6186f997907378635b08e53c145f8117b01` (`4.1.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `3d73e77f30194496511f432a72b2c804d96effc9a84e507f1275cae6f27bfc9c` |
| **Plaintext Size** | `1204` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000527",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1204,
  "plaintext_sha256": "3d73e77f30194496511f432a72b2c804d96effc9a84e507f1275cae6f27bfc9c",
  "salt_hex": "a28f9547b8192f4c7f686c8cf925f95591cbd8c4f764ccf67ba610ee6ef8ac39",
  "nonce_hex": "2442e321696376b9dade6bbf",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000527|2027-06-23T00:00:00Z|3d73e77f30194496511f432a72b2c804d96effc9a84e507f1275cae6f27bfc9c",
  "ciphertext_b64": "puO0j95qvkcyh6MtzM8ztouJaAq9wZPCL02xveA8YEo3g+nN1jH+p7QpLElWxsb09I22Mlpu/5BuG6zOMeh7HQQ+C7T/t0N+e6keNxgq2ENTeic2dBNecaBhMcHdm3A3URCbrLV+wNZOg7pkOuCHecWRpQgm2TzNURwANGQoNMvDAyjrdg/fhcRlunEQ1IAFT+pxjvX5wRBwUWoGHqnn7TrQv9kRtXHIQcP2XDnHG/K8WrX1exUX7h4uy3fRNXdv3oU0How3dmUyO69mnrga77q9XqIgd2d3920QZMk/rYnFtIWUGqWbDz7CO5puyXI3apl5FSf2FN0zlsfbTUcONWmcto2AYjOexFhUsAIhHo0v+WTrTuqIpP6k6sTgRxIqVK4INmg6G8qbJ8NXkC/kxxaLxpc2wAXnj777UIlgte1iGv/uFPciunk3Wsja1g0SYT72wRKPpezrZ930Gh82qvhWw57Y8N99JaVVnNogkWWfY0cq+d7fcN/f/E+WPxpVzeuEZ0bz/A06P0+fc2BmtAeGLs+a4qbS46oSouZO57hEWZXZxC8sw1U1L34V1xxUKTFf1JahiNbdLhCVcwi23SO846N3KsjS7c7Agn7NzpFLYp5pa9lzVw56pkmkTzxMyA9LPvhPo/4pDQlJTaCdCrh/OgB2bvvFMajECRlLoOCj3+CFduUETBl4ZYtR4Ppk8fnYR2imweThl6677ZM6j9U9/OiHBJ0jD5ptArDESOqKRrdCbf4I2N+IJBz5UThF8q/m+ElISUBZf6Q9lBYJlD23QiiLyIb0RCrNQK0Bzbnpy84o13c5ZhA5GwdG1ZuOztGiugvKw+l4jMMfsWR+p7BIFfg0RorwL2beqDf4K62XhZhamC9hp+Ckkm6AgmW1s1wJNh0o7YQutQAWA52r7sdiZTf/w7sKsbUhWeaTYnpzF99LwMdH2mxcLmBipMMlF+SHiddvJLyJOfLN4EdFMwNNxN0g6vH2xYQqDgzYQPI4vfAWZY9t257LwfRtVm45El3Cg4AEvGzL3YQn72Djx4CQp2Pf6Sy0hweuF+MFdUKLErPw8b1Wcqq5pmcNlkWkCkflXVkCMskj/5YN7KZtyFRmTbuSHIGgppkLuviIflBA3LmW17CFWZ3RqG8uSMFGBhYNaJmPI9HK6MSIJdMv6fpsucXYX6cbLOn9gg7Dh0LvYiTpVAQ3qhn0bSit73YxlIbvaQT0rONpXckEeA/hU1bCihlWkRuCDJRGHfRioTNhszC0mD3mEmlx4LoxqIdihRh7FHXUPF7G0Db4XC7QBCok6TNWH+akLdL26I//irkYbyD5C+jnJsw1m/qM8PPZhYhEzEx+iYn3AD+hvY1h9J3a2iJyMg3KPeH8bzJfVzzbsJV0Q6fQpa0xB6HK4eV3Beuz8xEqP239yCyZH1PzM4cB6+y87vwcEHXJIE0fvHYtmb/COjszG42h9aMypqz5sLzjcy728vBIuVHWOv0qLmk+8BSe2H6uymhQjaLjQa2Mn3qvk/cMfwv7WMnF1aIPB21c6DYeJD5Vun/Rb0H42vwCk+1rg+XshyJSiBqTk77+Dt4R6geIqhSVimaPts/ZvHzyJiHb3YV8oCuWAO9bHY2xf8Y="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000527 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```

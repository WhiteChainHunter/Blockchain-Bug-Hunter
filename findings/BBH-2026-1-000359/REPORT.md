# [BBH-2026-1-000359] S1 High — Sealed (`ALPH-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `alephium/alephium` (`v4.7.6`, commit `29da7fe23c`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000359` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `5b37e563a92136a2a21bf350da6662efab3879e9ee594a8ad6b6837ad93a5e52` |
| **Plaintext Size** | `1429` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000359",
  "key_id": "ALPH-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "20670e49c11528b191f36f0f37c1c2c6b9da3ae5c978bbae4aaab861ab2b1c5b",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1429,
  "plaintext_sha256": "5b37e563a92136a2a21bf350da6662efab3879e9ee594a8ad6b6837ad93a5e52",
  "salt_hex": "179fb13682fad6b9dc6b0fa27111241c4cf17815016f0e44b22112306287395c",
  "nonce_hex": "d49026a3cc9981a6231b5507",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000359|2027-06-23T00:00:00Z|5b37e563a92136a2a21bf350da6662efab3879e9ee594a8ad6b6837ad93a5e52",
  "ciphertext_b64": "tCYfnJXZwyLUJCXE2b4O+iPmZl/ckFkE94TLs89Vb+qxd+PgQ+0IuXSF4FsJryQpog51SQo90RUPmdPUC0zu4tHTAJ7p5+DATGXYxYgxea2AsvOOBaXr4iSfvaWTG612Hge8M7pc3UqBs+WXuvrJcEPLWIZLJF+mqDkJ0ARUCAT87edmOxe17nub+3jsAu5oJ0F2kV4ID2m7tmdEns84JuVeB05aU9Oe479+wunnE1Ap89HXTDROwi9wiRJ/9zR2uU1zsIvPDU4DIVYbq+0HWh9zKhTu7BlfTx4RPb2VuBRxhCnAX3ZP4C7WTkbBMjFJmu08BW4PVZn6ZakbOOoC7cZ4DV39bKRN4GmvgBRCVO7wHmMMiLDMoTN3YcGA1OyY53mg6Li61+kAnnI/GSIKbdujLLhB++j0+4fItoQD9jZK/7QfAEh5Znn6zrD03rEblRWgp8dW4yamPEdXdovv/RUU1pMX6D/r813vG+Fw1mCRcTBXYDlDERRiFJcFxEpeM5uv8RkFCutufF1qX2TCzjdNdMNKJ3Mx1oohgIp9OjYKV1EbqivOCu48uKN8d9P11OrV/U3XISnrKiAy2l9fhNx4B1xoQS4tWIY+bNgAwMbpK0WcjOs4IWj7TbMIj+HW1xum3L5gDB7tOChvSr2MIJACI10Ei3N02w3CZuoupxBqY82K15U/miocx8awDPMKZ7hb2b6XJXvB8e2MmknLEpwjzWIP9t1SbZLesAtKEAlMgOMQIE3D2ucE6EfOEIZPgKxbHbxrWU16tBcWa8kG3dzWIpprxSLFNYy2U9Dky2eG8LjsNn8GIwiXhRSY1EX9jJHPPYzg54bpqBb6gMs2GS12VgBi4cYMBdIAtYXGB5C5wgAlKSiQ/1+N317MgyfpHOZ/qcizp2AZt9HnunIbyNRNcGsD7GVYCbBTJ+bFk4FtlQB7B/mfEzCtAqQMUmo1SygpFr5SiobHtDE9fiWFGLTMe9DwFD7M82shTQH/g23jFgjQsVYRV6M6TuiCTE/2Wfleuw+84dCf1k3i1IaeraLfEa59328KO1TvOBBTBbZCA6NIohALj0VUTOnykED98t+fGT43MmsCbJK6DYwWU3RJ0uvr4HjnrTKpw3/F5bOd2qH1O5rv60PLzfDsMkws/bl9ezKDxoc0Mwse6afMUxSAV4lnWeMwg4EJZOr9e4oUA0uwokNnuuXPpEhoAxYeTdTo72ktDmV6QCR2sygCvj0y5PBWJV5oU4G99Ljby1ls/05uTioIpkI/PV1Jdxvc4Ac3xVw8/pNlEtKSUm94iSJSNpfFSiKc2AttOkA40fjgCcgLbm/mvudCEL6my9CItpOrQASjesmu9+8YoHqGa5YmDbMQj70vpiexHFtiSvKL7i+qzaZZ5hvi9ub0w0UEiHLHTLfI68rbQ6PePXfq5JvZwYj9/oM1TsH8zA+PTXwTCcaGKkQgG/AWuyEVLWKcIMnhw1w8BBKapjipDEPXk7XXkXYnbrP+hxTyyfvaKcaquh2qYPHi/cnZEiGfnmHaZRjGkagX7PfWj766ujdTWF2DVfwkucVTrQTiTJiWx+dgslWSJf5L7vFVm9SmGXNEZjBFxeG0cxeMLZ2LbpHQbXxiDoc/MwwHf0/IJFEhtCikmAV3ss/iMEteHgkSpepdm2T7uOxWuPaE3IzfAbgaVnBtqb2gTj5aYQOwAATz8JNnf277f6W3lTvtioLwxAW6PHUj7xzHWxfW1ZjOdUhylYSn2fQW/Ew5ZN5stoDrNU3Blt+BGwjWxA0yX7Azdt2vEtGGGzeUM3q4GbgUHPJ8HRZI1+sdXC66UjoP7hNOwwokFsFZWQQMbErYGCF9pB5E2MFOtp+iZqlbuNkSX9+GT5Md9KZ9JMJluu2eonfAQuP6z0vYwZToA/2W11b+q7uzTvN0t0Y="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000359 --key-hex <256-hex-char-ALPH-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ALPH-2026 --key-hex <256-hex-char-ALPH-2026-key> --write
```

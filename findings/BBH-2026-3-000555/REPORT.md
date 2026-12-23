# [BBH-2026-3-000555] S3 Low — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000555` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `2573cfe0e955b254303f55803018c02b612975906bb0d4c9b19f9115df2c8a38` |
| **Plaintext Size** | `1204` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000555",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1204,
  "plaintext_sha256": "2573cfe0e955b254303f55803018c02b612975906bb0d4c9b19f9115df2c8a38",
  "salt_hex": "a71a7177d6fd64377b937c0469e039b328a9997253b659f29f6a214293c3365b",
  "nonce_hex": "25d392638de02f6310324083",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000555|2027-06-23T00:00:00Z|2573cfe0e955b254303f55803018c02b612975906bb0d4c9b19f9115df2c8a38",
  "ciphertext_b64": "jwgw6bQzeeDxXdjOSsB3xYn6SM3Q4NJqe6ocUhunGBNffxDyiKuLLN6iWSfk+oEeHdtT3z5Hh/I5cgaWVuqsIH+ZypE9dPjuiN7OxTmPoJOWz1JyVtZaoYCZLzzjROQnTHbqxKwZmOf+sRmJJk97EQOSzopQ7djRAFnadBjQlMR0sNkYHYSRkvNPcqVfgV2sZrrhEsuHqZ5M1Ae3XQs3SB2x76MOfoehRWK8E2paY4lByvJw8OpQGJJuhy/GyYV1pf/TTdiKCDR6kKxHQKDoNF6DSrO4IpOqFIJALLCh51CcqGiYvRnNyeSQWI7PH1uBcfdOB2s+I4CWrju/ed8jDZ3sodnT8ow7zQpAP5/NUoaaJBt8hpwrovgdxUepPGt+dKnHYTfOjNuNbOYd6PgWWWz52PXwEbgaTeg9Nu0U/y3iAiZ1Y2Lpe3f7F5TxLNWo+1qCsopQV+UozA9tGveBwBtYYcJ1JbjbXOvZnF6iwpUNPjJUgpm6Qj+zk+/IbNeP74tMtGJJ2KhwaRgeAJdBryQHwugwor16Sl8StaOnmPQubVlDKOYjCuKVm1XrTGjTGxC3zLcT92gq/mpwvfmDziYMI6Jl9Svz/PBqjlLU5cHsQcN+nAnbTrpB3mHx+3MlK7CJ5WZ/3hp7Ua7n/WXTU/5O5Lnx87yvyBDTOYkYG+ShyVmHrBkEKiKSJmjg2JiSX+njsZ5drAzq2H3C2d1k6l3jU5ks/9BIzigsDWRYIzEFDVbWVBhZJ/1nvw9rw61lkp3nVR7dtFmH6coagkErGUG5s7VuXEIDLi6SWD095M72QHaXUtdaSdDS+QbKIlo2SBEDIIblLc/gJEoyPItdhtGAdHWTUHZ5lLiP2ZI7Q6t+Ls6isXN1L/LB8dHBnBWukl5YUZqamfrP5wHqeyt3DZ/54F2rHMI2JdMuByhBaTCvnLnzK2dpB8BClMRoPF9Htg8ABUg8f+qSwlaBve7Q0566aEmmfbdPayyVB2nG/BykzQX4ElllIZeeU8F+Jwi12XouYSn4mTeXFX4haYkFg9jc5nkC5Z8ERrvvjSnk4vYfkrwaDWgYPslobCyA2VzlfKytVrj1GLYc+sqzPtkL/5D30fR0HPbal6mTwaCEsaSCt/cjox79rmZjym2HmGglySiGNlMirWi4ayQiDB86bjNz3dfp6fjDaf3ENnEmpQ4ratEg8XOfdOsBdGmruSR3wOKBqSV7+yKK0TxHUx9vytS+KbfSFw67mswDG2GfyTgz5vsl+Qd+suejf3bGIVvW8ZhwUmb2YIOhvkjxh7vTD0mKTiQHPoraPNM7fxrS0gr1nmw/g4MwgoSobF5wuFjDftu8Nk2hACCXY09iA+eIvnP/YWj6Uca3Fiarwh8x5G6m6CZklcW2prPirNIFnGFra4LKlbauT4UQWMiajv6w/PJG+0QD3BJkFC/UlS9KmbFgkQxXUUyAm1IXoBiyrCxd9yGRn0sKTa62lsNrWlYWD2qc85AuOE87/rUWtw06+FZPUWmrV+2/s4UpPkCuygdurGzkqFxhdifpGemPBlHZoLLd+fkU/ff1jnDcQOngGFMPJ/ZLvyqRbmETFgmmSeCXcXUmhc1b4RAIfxWOMV2DX/oIcPI="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000555 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```

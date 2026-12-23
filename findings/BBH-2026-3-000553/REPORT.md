# [BBH-2026-3-000553] S3 Low — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000553` |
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
| **Plaintext Commitment (`SHA-256`)** | `0c44cf544a67fa965eb46b64a718ae75859e7e7121e70eb0ed6bb7693e3b7b5f` |
| **Plaintext Size** | `1357` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000553",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1357,
  "plaintext_sha256": "0c44cf544a67fa965eb46b64a718ae75859e7e7121e70eb0ed6bb7693e3b7b5f",
  "salt_hex": "89dcb1a0902148794a709b37374595c915d8a1fe9f34aada7f4d3bc8f33e74b7",
  "nonce_hex": "04c84e33003d7404d8aa4eb2",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000553|2027-06-23T00:00:00Z|0c44cf544a67fa965eb46b64a718ae75859e7e7121e70eb0ed6bb7693e3b7b5f",
  "ciphertext_b64": "tcdTbGYXctqKX7ptNCWGKqDvOv7mkQmrF1VptdAC8i8tMz+SmXZ35nrg+qecW3WT3LmX6VwK6Ij1iDOoes53vIvPjWCCD85RAsJptQatOTUL0jgGsWoVxq75+AIWA+OngjLlV8rjLapvtKMTB0+v2H5W3MiOC3gjc4lF5W7V7J9tsxQX9hK7kVhp7h/dvp7S4qDvHEpcZf4VtLQCRg4A9lzZ2MB/9TlsvvjbXZ/VgkFUW8hlHKV6XqlLaQTiYQh4ebpxHywKwZyH2rZudbZH9F1QeRxPFGHR0WW531QVVMu7CeQQo8oKUc7VHXGJr1nOdUoSdlo49hV21JyG9sKBF3Epd2XWPn9GRBxSFOJzmNcBhYVDN0Lzp+D7h5CLrjKF6BDE5HxyPPqnI4DtZBgKKmqMIoT7VDT/D2MJ9vOG5ySviQZsbZAv3UrytoYB9vQwpLBiNZ3rlIDGEmWy8SwE1IqbFCpHaQxRwMe+b1Ys6W/D97JOxGVC3EGkp9v3FoftAanDEbfxO7g+zwFKqXdNkbDOUkNUOBlJ35UzTzkqlLlrrdplSSDQjDX7x5/HRT6lo9ejw2BxFwodf1dDEUExHrBuyTPfQIkpKGuA73p/je4EeIqgE/Oht/sDduSbNiagezQhftNZZWVghA/5o92+2KJP4qdZUPT/H61JbL7F1LFqy4oNm6xVhWVBf6XS2R8OVFOZUVsjRE5ZRMshqQM1fnUK6wwJdcgJ//R6kY0pO4wqlVVGkZe48YOiItdYTFn10P5nLyLUJueuuSG4gmfIXgfU6X/4167xl0Uij70WZ1hX9zBKmgZ+Wn1bDB5QVuwCZLWuWx+Xtkaxzkr0FtDVbManQveOwMJwVbZ6vsIJD/ESpJEyzqzi4Lx7YHFh3F2hj7soYndEYdJNBMZ8F5m/ZKss/PV1+4wtotLmA2RyP3JQxLjL/9mfqc3MmUuW99vc16hmVNg7S5ewxeWPNuSK9P0qHxJEio9M48wWpEvb2QIhXF7jMtzxig5q0AjdgvrkAUr+vMdJfib0RXALwH6IEd8aaA6a8CMvk1/yuwvfW9wxjGZBYKm64IA5qbdv88WmNEqSk0dewjXKZajB6QgyWx5pSZrzXB0T1+OLVcA5leLp+vCebe7kABndYtkAzvogCR+jA9H2Gb1EPgIo9YenQ/i/J5mNfvUTEimtt5aeqakcuGtBLRydlq5ZXWjqeHAaSUfJYsH1EdhKlFQvT1jbvnfp/Vq2+YseghOZiP91V1hl9/XJ3JREFVpdMUEPgLuODRMpQmgxosvtnNWcci25H3JvUOY4iqwP7nEbVaGwqQTEin1cddQw0DZ1Y49HD84/Y1RzzM1oVMmMZfDggxZSrZS4CVNFFw6dT/pokkdMRVd5g95Q+hVBIjU9FrXzI+S+etNYNmGU+ojZDYvRaKoVA63NOuj36xai7qHmf5PJRu4Qr6THODB4ZxBdp0sw50NjVFCHVof1anizrJ5wedcIIzXwlh7gAAVy7FcVln1t2p+a+89emYpvyht7iiOvpgiuxZ43OnHlT+y8G6hvF+UTcHdOZBEJEj2me28Aj9HYiEa07Qf+JXfDrhZaGgIU2ZHqROe3qq6Da6/pbJMjXZZXwxX56VZev6PU2E3IP8ln8lgGIr4JkNtK9j5CVJbd3vjQAwXtYGEFwbKilWuugO0zDYRrDFW9ocn67OvnRp+lZgqKUfzHcJ5hM7VMkRZB32D09VhNo0x61fEcUtBd/wqqBNZ6HZn99MzYZzSwuIIf2ppYIkEAVtX2Pbz/RPyUQ04yEK+4LnXfN1P1bHiWc6vGq/+iW9Vg+IFwjRQUkx8="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000553 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```

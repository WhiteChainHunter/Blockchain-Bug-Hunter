# [BBH-2026-2-001051] S2 Medium — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001051` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [zecnero/zecnerod](https://gitlab.com/zecnero/zecnerod) |
| **Pinned Commit** | `555283537f451f742ba244f65ff5292735c238c2` (`mainnet-v1.0.2`) |
| **Embargo Window** | 7 days (Sealed `2026-12-25T04:37:19Z` -> Scheduled Unlock `2027-01-01`) |
| **Disclosure Channel** | Coordinated private disclosure via official SECURITY.md security email |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `ZMR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `66c4ff2734a8cef23cf849454f942ac2fe702b160400e8211b204d3d10c87736` |
| **Plaintext Size** | `1651` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001051",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:19Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 1651,
  "plaintext_sha256": "66c4ff2734a8cef23cf849454f942ac2fe702b160400e8211b204d3d10c87736",
  "salt_hex": "28877df0469c4c838ed1434e25cb580ea5d395fa1e40bce840060f6a56ff0329",
  "nonce_hex": "cba36b60233958108dc63f59",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001051|2027-01-01T00:00:00Z|66c4ff2734a8cef23cf849454f942ac2fe702b160400e8211b204d3d10c87736",
  "ciphertext_b64": "sq1jqci+FZmk9OToIHVW8cm3Xbx86+WhPQMWQ1pbs+4rrWtYe9Ttqlu72KfPArVjjqkNuelDwgxXBGLVOkhk0kjirrBQ01RfoaJKf9XnFMulKgJEbnsYc5zKXfJuySZWKCG5UvvAwqapshbq2iVGIJSudk6sKIH19YwnF4ERUcqQl/eZIUFkl1mkoHjbim5bzuRPX/CmWhllvnhiaBWYi3Wj6weDOcJQfyvYSn0iBtoRGpm61SgqUtU5XisAyGJBjr8iuB1mUg1rj57p5exQoWZ1oa0BN3qU00nDMbbY6i/9glx/De4t3Iuab6l9RzvgGvHu+3zxOkuPw4axwCZKiUtxsbLv82Z889Bl1KqLbesOwxJbBpoJNPKQfvZVWy/e7akZ1zEneUhOAWlbR5uazOJI2SZgWel9SOs66NTv+jcCA+QsZdgXKy6W+Dkk/MsL+H2odeiW6FjrL3vtUcDcOdGb+i2qtmEzqcxKaGLdgL5X37+9VirX1Z6q3rCG3KrRViKJE1+vhDIrBzW41IfPQsa5qx1t0EkBJVSkmZlfNLw0SYkhWdC1AXnj82kdSx3OzE2rfMlcOhiVlLpIy2axwSPZ+JQB8lqR6Lum4bL6U/A1em+UbgXlue/Gn/w4k3QcwoLBIEvWkwYM012Cv95r2Ou7UzYarGhAVhlpB8U+MmyRRmHfAjv2AVogeDuMFZ2MecKAEVaCuG0kLGBOHXFzGbSmmr/7ZBmqp/FeIIPOcNq+0vE3OgqAdrA4LkcUKsHyCQX/3UxD6xpbMT7WKbkMmfikHM6WHlXqR58W7n0i3Cwsh3RM+W7CefN+shxQCwbczw+ImuPLF3BfS0inFHsJw5BrZiCChjuUt8N5ZInNe6f+wwTc337wde/SeT60a35SaDlcZDLusX8eGC9updtuLLbK7yeIc0KkAunmeLnofH0IAYNfsPAMGlE4vEnJuOpC37Wkyk8qFXx+EnJZH1czu4kC5QXhH43bf3zDf3/hEEnHCo5hVM76Dl22NQv+FaxmV1IYiI+Wo3ABiQrHQsB/pxQnp16pwUqA8SjIhDC3EYS20vfx3FMcNRF3xxoMGVZEsP7STuh1FblBk38WliCPmYpyfaoFrkk1hkrkpmTaSDxmXNxKJ/ATdgFAmWN3968SAtQ5wuE3GUcA821sRgA3wKTDbcTpAn9mIQakGugFiCg5naDBeXSBtX83q+4fniqxDi/bfF5SrATM9kw576/K4pCkaOBHVlEVxOjG39DnkZ0sojt2pM+5XibbbrMw72I1UUJPGtcKf+HPe5dRuauJ+52gcTnS0wPLXYxnWZ/8KqJ9CpTQBilJtqql3ZvIqB0iyolVxgzALkBJklo70Y5ucRcveHYAJ4x5Pr3d+HePgugjHs9V2xfnQtEzkhRnUMH38PnCjXr7xtn9BMSEv01425rQHRyHChM0+BnV/AA/WAcguqo+CptZpbSMdJp+HiNX2sN02W82iEpqRjKPcnmyjvJ8fogZm0VV85fY50KYFVxXbfZSjsTCfzT/Pz4jnHo3wx42OyTQ9Rim74DAneLaeWHwnpQGBVtqavjbWCZr7fMW+RrBcxxPZ6TNj6xHgUx9G+eCPJ1TFU88ZD+H4iue4KzUKVzTqqAjbbmEvKbPorG/cy9ge4w+UNxC+IAZOUFHGft7B5WbNWufx5DIZTpF9Cn6LeWJsYutyS9RHQRE/uMscd3w6dk9ecCE73wbx6BLycL9668md/b5lNnYJ6JehEoj4s3tFJ62Nxxa3HAykoqhl3BMXqNn/nvHnGoTg5hDcwSuLggfBkhqUwDJCRv7eaMPMsPlOTSLUBiQ4eRUpQRShh5hVzAXu2cHV5VrVXhKRkQJEaojdgMeg4u9OGSguKUNdC+dU4dVw8H8MNkTinr8zSF7PYot5ROIUCfXnDo3Fxxi7p5hORwd84eTFwuv6UKuPTjXG8TnalORn5sJLWxCo2a6BuD/pmdbBambsCM8G201GyTsTrocAw9NsoAfYbt50AKVD1lRkLTqZS+q2yOxQ6sR/GpoKCO0dE1l3oMcwsuCX0MdqMhHuKERkPErA1o+hIRucueYF6nQ3tIBnpCJwx+92ST1qPDvwMpMWlAq0xCpw9WbX+lbQLqwUKr6PYLZbat5kklby3RDv3RFKfs0DSP5WYogqS4xQS8nDwZ4T8kzLEb8Nur3kO62TfiLbaxTz/ovSHua0YEuOkAzGpXqYZc="
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001051 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

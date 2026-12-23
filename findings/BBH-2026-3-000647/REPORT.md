# [BBH-2026-3-000647] S3 Low — Sealed (`STR-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `piplabs/story` (`v1.8.1`, commit `6629ed11b5`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000647` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [piplabs/story](https://github.com/piplabs/story) |
| **Pinned Commit** | `6629ed11b5176592a0d4df825c490ac082c3bdd6` (`v1.8.1`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `STR-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d17b525050d2f20ce106697560a151b9e22a1c80a84e8d8e2043151872179a19` |
| **Plaintext Size** | `1326` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000647",
  "key_id": "STR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "8ed444640c89df02c68e12eda1e38b63ded8483e7a0a9d4d0fbdc8bfaf103177",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1326,
  "plaintext_sha256": "d17b525050d2f20ce106697560a151b9e22a1c80a84e8d8e2043151872179a19",
  "salt_hex": "95024b51a2ea35b182b7c8cbb785504349284826857fd4e8d3b8025b3d99ad48",
  "nonce_hex": "ced855bf989b5732815c7641",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000647|2027-06-23T00:00:00Z|d17b525050d2f20ce106697560a151b9e22a1c80a84e8d8e2043151872179a19",
  "ciphertext_b64": "t3VmYgNdOZwlZ1TJXzDqRBGNFbhBz7ap95v9rnQxqUJUZ9+1A86LsieGLMYnqXahk4UMQnvNSkITNxClMdSaA9hz8va0Ak2KAdvG3LEKJNRImLa3R0/n/4+cz32oebb9iVosBUi/Z/pKZpl1pjsOCBIipzO7YVliEqJrUrT5gUJ5RWsOf+tFCxg+6vhHjZyGxP8UHORfnoo1M5gx71bnX3I1xh7sIfN248UGs9rWnmdpIgQ8PQvqsw/mIT+qBDs/RizdoCMg0IT40tIfGqMzBAyleF9oMWiKmoHGYvncZVsaaxoK4li9CaRza6Cm7ByD+OQh2cUVX1ZePMaw3+QnbtWYrztHUeg6lGcANuQMSffwnoqZterU/rLm1kEZdvaY6kHLOspWrgOUM2N1BHrxpfSAjp357D/QtYytuv5B6pM7Ag2EBh2iCN2mysFakBRne6Sw9XlL2312ldWORGyhaBginroSoUkCHsuq8FQ5nM4W6FfHBEDI9jPbjcZYZgKYOI9gY+Hha3IVbPwfKqVUw+DGWWN54IBdJElQRiKP+pmw4GI+YJa6ZLJ/B30tV2dXG+78gf+YbI6Qd/WFObxpJO0QsvD0J0cZ53E5YLIxzTkjk8J7VBANy8E2e4ri4V7LwTRu0BtQydZkCByU79BxQykkKedI2CpP7W6SOmwutc5H6ogUjTc4g522291GbYoqEENxC2HUSRsjYX7adLO8LTFQgHIbamzxmU+Ol3uQBTElN/jbl92BKsrFccGPq49LEncnjbn8YyqL999bl0T+AR9GCH7BFJ3HF3LHsi3N3dEJ/usrKyRcSq2QlxkHV58Q8oY0td4B/l1Ak/OgNN5GxacrnPtwIpbtuRP9RucA2ihjiYvDJS65F6JLeEq7JM0IQ2Hhw1GKvUysryw8nwKyxkE46Lq6cTOM6Zi/Ml7piDQtCKhyiVEH9+P1Y9r7QGXJjzYgedhiG3pAuz6RV5ZBeyxmias0pOwWl48gVkNeOa2z9mY9/8X+E7cMSt++eSV1rDeUgPPLjLq3rN+sKazgTSudkfAHRVK12Z57bI01z8Af4x9aaKTK7BItTdMzMXKPfjCFIZO6tPyKOweVIlkyK5UdRJHucldxejANBvLnt/D8JPcFeGzqkxkVszSPlMscUWGJLu55v/DMHuOOK3xJFxWSDL3VYElqw3H/e6DIcspZmFBZw+N+yy/gwmzhuHz1SDGv/r9KF5wgDYXSEMZweq2Flg2kHDpsfcYkZ0zEnQ+ELnD9OtGksIkiO1SrcCSxBeTmSeiDKDf/eC4JPO5PDgBLml2lsv8c4GGJYZZg8D7qXoArauZw1YgUIsa+XhFGZBGMLY+BVtsZckFw1a/vV8iWHTR95UhoE2/ITk7edFBzgBuZg5UYXpVekRXXxnOaezK/uQSpfgOr9XQAQX7hK60LzTp3FAL9Hh61entlyp6/wh1bEmaTktzp8+DzP+oXPV4Ado8DXj5bK+Q8tdvu12LkVQBsygEeNlE9Ie3vOA7RWsKvooo7uyKTZxc4TRRLjiCMe4xieM1muXq/OiI+YceDaB471fRQ3WMs7whlQW9WO5X9LtqrrRl7qR0+5DfXKs8CirPYVCkMEoAyJ4ndxWMXaYBgQslgTSsgcLK8a4Tkw9p8ubXBhtplkLCa/UVrO1cpKPIt8sis8B1JqSuEoWn2TNE4+OBEkK6cLnpHiWwxuYcQXZzDMy6TWkJCSxe4RW9cQMPkJi8oFlyCxMWaywPqLXAoTgxLyxheyCkmgFjQWNNRFk/9LsiAwSq/xA=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000647 --key-hex <256-hex-char-STR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STR-2026 --key-hex <256-hex-char-STR-2026-key> --write
```

# [BBH-2026-2-000626] S2 Medium — Sealed (`CIT-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `chainwayxyz/citrea` (`v3.1.0`, commit `03d739f3e3`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000626` |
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
| **Plaintext Commitment (`SHA-256`)** | `6516a706b6f1dce7dffd33109149f853de6ddb168256a2354f43a03b1d684069` |
| **Plaintext Size** | `1343` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000626",
  "key_id": "CIT-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "96df787cceea0ca4d20452066b85c4daf0cff7ac5d199be292c2601d78f0a221",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1343,
  "plaintext_sha256": "6516a706b6f1dce7dffd33109149f853de6ddb168256a2354f43a03b1d684069",
  "salt_hex": "46ffcc73d4ba7cd3fa3e1e3c40ee9b10bcab4b9f2f28c243e639d1ecd6b33109",
  "nonce_hex": "6e94a477358abc881cc222e7",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000626|2027-06-23T00:00:00Z|6516a706b6f1dce7dffd33109149f853de6ddb168256a2354f43a03b1d684069",
  "ciphertext_b64": "DKH5CYHA1j+NFtLIqH2BHgcgvOmowo+t2KY4glcsja+rKCExdHnXETZFBjt1y5PRykb603cbLw1a9AvQnWsgIvKLrqzhDFk7+UPFA342OM++j0cOMqMkRiDO6HpFiB6ccTgACktqZgawGRK8l8l3leJLz1jYSreQikZvqBnLzfPhYG5SvLRtxpXjq1MMWnK5HceY6w+6jSUr7uB085czJ05WcBOOgEdRTwazUh2DqrwhM6dmae4XJ8pvOvKNvMBEGevhb4yaXaf48H5aq9GHcTRoUV2nYosmMvox8L6GrAEBSHXx7vfiY4xvFIjxDGLAyPAoFTdXbep/sGkPMRXa5bPkfgsHKRvZ0deYxuBGekdinGRSGMz4M0fki10K/RxamyetbGNmXbE302Q4l+3xNbXR9OI73P5GhBRZgeX9ElIHhyaevimmKGBe5B2MpPBE2ATPTHTC9ozx4f2avCraIp93sVBMxQJdGo9pHvVSsC2v3RhBwBa8x9KZcch/tEM+7vTgRpi/CG1xIMx2Ok7bejuaxPt/f1WGPd+ejH/WPajQqC71uxFOw+izsLTXaOPZHYGDtTxolgyKoufddKzwN+eDzGO9JXbVHlp7QlxjfyRJhoIHgx27iFZA0dWKzD3JXt2HOFEPXTFGm0W2tYfIOf867RZky28uPbKLRUir+ZeFnkx1ExjZlpp/EL+fE7TqU4qbiXt1gGOfClYxH8i1TR54WR0ZdBf3xM6msTtN/y4w9mfc1OQZBZHjrMlU9RATfmyU2ooOj0ZpB4PPpKxThAbKeJnV5ZXWaIUdQ5Dd4b6MZ9S6h2M8x2W/vXwJGNCAjXr/5oSSjid++SZT1RB2/JA8z4OKbkxSpQYgfIP12qODG+lwqyU/1ACcv6Dfv25p0sEHkVnW2ckuc0g28UqcLimTn+nXKeFZvLjAP3Fo3uVkSxUSHP74fve7r37ewW7/gdBNazMtSUuVdubKDo/noHFFi+J9YjUfmKWnkseTr+shxjr9tpAIzIhdcCzCJACeBekmxBRCM298qR0HBLC3Yi7Np9uKbArntnSJolIAxqhamsRJ/Jk9wT2r9SWX2lKkcz6wsjtpm8E7tOqUN9/zHzdMfJYVwT8e87Q0pf5qWRv3dQoEWxC/4tDSlfoxMNWeKn8IFSihXYqUTeCr96sAX+DEDVDwBnciNDk4Jvl6hL+TJUQaroePGpIWVak15OYd9isDb04P00IfQQFK7vAG+KEzWmyAB4DmQzSlLs5fjzDOu14/RodpLO1kQrHAYUqbDy6cX4dnI5V198bJtLZTIcu/66c9+1bCy4x1JQjgHYy6ICddtNcRxJg2llYxt5GfyRnzx+TaQhuZ8L1yKSZzkaAR/ZhIxtOaYhSwdB3Q1ad3SxOvrJyt5f4hbGzM82X3N92zb21GGZWgIs7MTJXhVLdrRFItbvXvrYWtTJJKhshLWpyaV+DqEf9rPbZb0/bWTNJXJjdVp3jv2MkRZbRoy1Ki/XhyvZnV4BYlDlctgaaGbgc6+13YWL204h8dq4XM8MCxo1EMUBOIQkfwQdJHmVG4IjiuokY8ej2xFuQD/qA5NNpdu7kagKoiuwUGQV30SSHA15EyGKwlvN1GFdXptj9RtSEZd3lTaXA2ncrL9Et04dqp8hc+urCeufTDK/2+I7vHfN1PvhvpqSnuKyxbDPNpkE2cV86S1QF/rWv971NUnM1pJeCkEBpVpccCGLj7uiH8EOr2z93BhtdCzljOUhrGlEoD8rBAaLCfrNBBoWY91yHFVXTPgFmPOYC2HOKbjyQUxzIKczAy8DxrN/Ah"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000626 --key-hex <256-hex-char-CIT-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CIT-2026 --key-hex <256-hex-char-CIT-2026-key> --write
```

# [BBH-2026-3-000520] S3 Low — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000520` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `69db5eab27cd38a54e6434fabfe5da0486eb13db29cc7317b639db00e7d47d4a` |
| **Plaintext Size** | `1324` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000520",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1324,
  "plaintext_sha256": "69db5eab27cd38a54e6434fabfe5da0486eb13db29cc7317b639db00e7d47d4a",
  "salt_hex": "58baee9b51fbc5d09777fa5d5716922b6081e19791659b4227dff10da4c1ba05",
  "nonce_hex": "930b4c1804e81f6a33737b6e",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000520|2027-06-23T00:00:00Z|69db5eab27cd38a54e6434fabfe5da0486eb13db29cc7317b639db00e7d47d4a",
  "ciphertext_b64": "iILCH0uYb9aUgL3/WzFJ4wbvPw91qcT86vMoqp4rG3xqGR1lrYbLtsYoDmQ8/ef1R0URJ5y6AVVYhOFSbGjWtIaDeUoUcuF5OrrZo4El2zF0YDToJZ9zxviSnw5DZPTfNMZRRvhKRgP8fDgcACWVmuLPGa7olEJUpjf4VpM3nlUfWKtvazVgaCmW0ZU03hKYrnzJdX38yuscpMq4qAIYwMasBRLn3lYfIc0xLO31EPwKm8cMvcLsGpJaAN4Zskh3yX0ZP721wLHDhlSKLoMMz2ajm+uIeVAgwtz6Jex0tVbOQpv6J23ePUnNZHrF0tPpAx+/KU4mp3FLIDAPTZm/v4cJcUQOpC7CYjcPph75lKCOhUGQp5aJnNchA2+o1fNrLcV9i4G/38gFjb3Rm5IZakMF/KjinKaQd/hkhihVx5bJs1lo4xRqAWIm/yObl67HBbIGNrHbweearxm+IW9kStRMC8au8D8WowO+bGguOOetDiEDZgTREnDl6U8oK4BgajRrm+frxiTursuXPFb9AN3CSgzBKY65TcSTfT8/ME3tQibmNMgQ+W2ojic2doEEOKOs3yVlIacKHDoMoOxEQ/0CX6Dgv/wVtNOWcds/4QKvPeXnFBDKWU27KeMOkjl4LQQS0giQsdcU9RtfqT88x6MJHbb4ZeHFwi9ZFxBrrvjpSmZxiRmDMQsk0kDUaC/7qwtjcJphwvCA7iCfLuOQ3GaoUbXhyexb/taJDEfni3TsNWuS9LQExEAQRdMCRIodGBPwOrpIA1Tsu4bNt4UDoTD4yNaVhx+1o3lgaRX7TmqZDslr6LlikLYbjLMGPQFjp7U2dGenGL6tmypEntyqk6zDrpp1fHOdpF0Cq/V4cqPldDlJ6vTwT3mO3SMwKzCAZTLqb9HRf6emkBsisBGbi8lRtFdJ0tDv5HXWijevYlf3XusLeV7ocoDu6b1JkM4Y/7nJen/SXrdpKYCpULbB72yXsX33KWXrxGYmwM0KCYNYEt9LSh70ufGuKrv0cNCfsOKtI5yNgWVrAMAXJKNB+K52bFXbEhRXHj/jiqd8/DS77xiNQOYn1U3ifkoTXtCdE/F+q+w9ZEo9gUnB9yDYAUApxZHo1N4xONtpUs9nqBZTA/IUB5py52UZ9eQCSgo0fB31yJQZ8+KPfGsnv+Ax8ZxV5waXlW+NixVoBo73mg4y29TqsYfzlI+VmRyCCCyeUw69V4SQCVoKKCKHLxykZF53LyIBKSOsM0rTowu88ZkILgB69njPN3Fnou6gJ8XxhPbZbTI9xMRziYAfUliKMvzm5Rf+Q5WV9iiyPUJxwykyjJhU8sY/rR5beKNT6hyTv+b2wpzN2Kn4s6J6Xv8t+zknfuunxbQleyyLLvLR1zXQE1E8rfhG/rGBtYLhUBh3GeRdh3vu57QA0+Rs3rKQzqiWd5tMQOI7sxO8kw+bF12z9NudLsT0vMkhzOgUAOZBlU/IKyEayqCN+iL52VuCaIqFcr/BEGxnHu1n1+sQAsib6hU1sVMHytMRAoc8wFoothF9H1zL9u10U2GZWU1iMK0UFWiMH/tXyNr6xYbbj9XDLZxcvumy8LI7ZmrAb/GtfpCdisL8EviHcs4rYoQmCy3PoBnDY1k3uPs0DrnNRA1KTgozbhxOQQ2txnoIJpoJPExudPruK41eiuWFYtXmb2JcFhZeBzKSjZVCOaiAAPjZ21+hHSTbQpuPGWSElDXhe1lT9lKJoPfzWjeGwuHOonQy2FGMbfQNhsPFhfDEC+wGlPpRgDIqf4Er8Zk="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000520 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```

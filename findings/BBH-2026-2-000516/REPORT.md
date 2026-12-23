# [BBH-2026-2-000516] S2 Medium — Sealed (`STX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `stacks-network/stacks-core` (`4.1.1`, commit `6f78a6186f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000516` |
| **Severity** | `S2` — **Medium** |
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
| **Plaintext Commitment (`SHA-256`)** | `d8653f6206a1f52fdf19ed34b6b0a0b8a209f0332e149b916f0a80cea1caf42a` |
| **Plaintext Size** | `1454` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000516",
  "key_id": "STX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "e20f216f892af63a7d7f77b9c342de40cc6a808c33e6583870f8d6c082affd81",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1454,
  "plaintext_sha256": "d8653f6206a1f52fdf19ed34b6b0a0b8a209f0332e149b916f0a80cea1caf42a",
  "salt_hex": "de7753c149392444f05f9ef59ae18025ab876a373ef5ed58505073e84e625612",
  "nonce_hex": "6a7a3ece0d7926a0e99b6a22",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000516|2027-06-23T00:00:00Z|d8653f6206a1f52fdf19ed34b6b0a0b8a209f0332e149b916f0a80cea1caf42a",
  "ciphertext_b64": "fBaqKOcKx6p2VIrQM8j7Ki0PWCJjXZ0Qb43J6ADDNT8xGBYd1LFLRgssNAytpb7lLo+/VwaRkIH2vaRpVe8UKb5qyX1jJbN1b7hIB895exyOGqycmGTs0LfXhbMzTsnMAwdNNnVFWh/VLIvRG5cWmb02+oRBM0D9Rjx6Q+7/ZHax4uF5XN2r8/fpNp+oM9vfN9nQelpXHJlGooJkainbj34LTZ4l3Spt6oqghxSl6pAKGJnaRPSqxYGE4PjppkSIoeIzIO1mU9mY4lXwGc4CMjBPP0a2pqq6mKZMz0xF1/D2zIHWH2D79FPrV+zeDUfu9uTZp0Zaani+Zefhmjp+WRogRRGGc6rFL/ZTpw5VMAc7wwwLM0Mdv86u7X1klTCsk/nXLh61edznHTepcKnbtnTENTEs8KCqQYMP9nTi1S0nVEOf9458lTsE/+g+38MY1GpXW6BscE6PovTo+4/Uah5YHxIqeKBewRYWwRCYTebhbxoosYz7S4PHQ4UFn37hU0f9bhAVgd+eEkElxdECN55goTz3Y+VyTkRyP819Hu0Wxf4Fwm1hlXIpsVHPih3tZ250blqpJfAmFWybhjniU/evSPomzJMyduBSLqE0q6VzC2AVhFdtvFByaELUfoYeqFH265kxIMNrH+YLc7/2x3eX/5Z1U8rQH40NwlYeR4efxt7v4ds96GXdmuXqzvz4yyBjUFtbahyjpr6PS/mhSWDWMOt9bwXRVcoS/g41KGMZEHvbLfjE+qhpFTvBzOH8KcWHDb9qPRCgZvIQO2TOvaSuYOVulwDt3dJdrTk2huxg4SUx+IUwi+Jq0bSB09YINAvwpPEhTJ26D0ZQdMiJ0I6uNTqNWLNVyhef9T4z8u1f1IcisgM8nh44b+lLqpf22dgQ+xuOfoBkfBc66tV8B6ONgM3/kgvAZkUU1MQA0BWqEMyYBqKbPKXvizJlbd506OPRY88BuxZbGPSJYsBnmkc5B7zV0u/fRR/Uh5PKsCcS/EKLd8NjdUBDTZ1r8/mOcKQpij5kdgzPdGYOcs+X0Ob18YEA2GRNS8a+EnXisJbOEWoOll0JfK1MF9aw+eYK6cHvSFxH48uN6W3nl+KbT0be+MIBM8khIgyZmAjSX2aM+vIlodL3/ePhvXZ7Ephl20RDPI9Nlq/LXTJ/lumQ7RiBi2IThawir868Bb89VweBrCgQpN/z6TTeTy9ZhfHH04EWDJoxPvx/QLyo33Cqu4WITcmf8K757htEam2+jyBfE18bYFjAWAQKFkJ+86X5sb3wrEGjXKQTdoXhGkX4Zrj4HLQ+uX62I7W3l/oArzXcLLdLGJYy6A3jPzrPEWoNeuKxGmEJGoEO1KUf/Qtm3mn1W+yN0Istm7PB5M0G74aP+4joX3W+r6eJVKBfANLv6EEI9vCnKZQA/EiUiOB5bElx3G2uecEXWDCrLprNaOXXLUqPS+QxqEEsB8ezikyNSpv2rGtObPxeh1Ljgfyb5WdDadJZbCjBFjFMHuP6BwkvXTT2bFopo4WnCcJMXFtm3n15XkaOONl3ZIYWsMaEDIZgKUyXNSo31qrn491fas1nQRiKZVTBkswlkUJSsCPfRG3D/NOO1U5Fm1SJALZveiEaNWcwcldvahkrBdPge0XrDDirJTrjLmNYOs36rn3tc/TnzSuh42ZIS8CDlfegvBInCZZwwzYl1y5U5/Ivl7z6Jq2e/1gHD/iKAMwFt0sFWyu0x97oTFXMrqGzlUtmSvgPWqLy1TSx8nEIMNt5J11qzLU4yqVXI1QLJRRYVZ2bIqUAY/dDwwKD8IJ3aF3yY0N7seUTfY4joLPGwmjEmi7VRX01Ryo9eyrDiVubzyfH6WlDkb6lShqy38dy+QrYnzp/0VoJzu14QlRQzyoqknOzuDrY4Hl/KhUf0OsbOVAoxTs8lE2/udZv5A+eaKzhvTdC0+OdADhP/nzhvz0r"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000516 --key-hex <256-hex-char-STX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id STX-2026 --key-hex <256-hex-char-STX-2026-key> --write
```

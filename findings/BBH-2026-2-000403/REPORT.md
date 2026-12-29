# [BBH-2026-2-000403] S2 Medium — Sealed (`CKB-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000403` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T09:27:25Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Private Advisory (GHSA ID withheld during embargo)) |
| **Current Status** | `fixed` ([`v0.211.0`](https://github.com/nervosnetwork/ckb/releases/tag/v0.211.0) · [`3378caff`](https://github.com/nervosnetwork/ckb/commit/3378caff3ac13729a737d211c47edb75eedb53e4)) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `0332ca36c2087560fe3dbe3bea5ea9caf14e75ed44c0e1e66ecaccc33c45c12d` |
| **Plaintext Size** | `1193` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000403",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T09:27:25Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 1193,
  "plaintext_sha256": "0332ca36c2087560fe3dbe3bea5ea9caf14e75ed44c0e1e66ecaccc33c45c12d",
  "salt_hex": "3d8b1e0d09859d73a4b589efc251efd70d682368850043bc3b779e825b4a4b2e",
  "nonce_hex": "4543279f0255c5e56c1da7d6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000403|2027-01-07T00:00:00Z|0332ca36c2087560fe3dbe3bea5ea9caf14e75ed44c0e1e66ecaccc33c45c12d",
  "ciphertext_b64": "DjnJLbGZii9eTAg8y/sHp9wwy/usmWkewiaBAOs2EwDNzKc66FuWWfasG+N/WjA6Fbyr8USPL/AOnjJLQ2q/VoZd+ri+wi4avOcridnZdCWPMntotwbLr2jhiFV8sigsiYeBFuu+trdAb+XB3ID604Uxixo14BC0Qbus1T2b2zEsnbxjvc9E/Iod8Uu49tLBBoKSwwJIcGaAEnyhckV+0rBL4w+XKYWd6i4v6fnoUib/LySt3vs+mHaspFxYqOBq9rGWLkaR+xJ7qvWxkU7Fggyff0Vr3+RpqaHR4hk0YAWXzCw+l8+sQXtGa9waBF9e0DRFwIhamRz9EYTD0Lk5El00XRc2hAYBM38q6cd/WBf/5poUqhy/y79uihmWaCuoGwu+NdjSHpbz7XSWwIaaIF554CRoSoQL9tNjH74WS3Zriu/MBagrf9DYEyJmVmcvs7DAcQYelpZ2+J2qyevOu2iAljZps33czfrCpmSuen4ewUqbYgxDXm39FGQAKW+Rcap0ED6AHX0vZliclkfVF65USyG+g8ILxkLE0LDQZzMZjvoQq930m6d4UaOIRJp5Avc6vsEL8xCQ2VIOcPkzjHnnf24AKc4f2gglSW5P4SO7P1G34t6LrZzsOoiswPAVzf1DKqL+Wrp/E3bXZRxGSJssldj3ueCTN1sndZFDiKSsWdJdaBwTIzrH4Cguz1qC+wYtgRGzWSq+5pnC1T04YfgWA6Iw3PWMt/IURlovzQ1bmMCavr7n/kvnnrAaCJY85FRSuJNVvOyHV/DKf8A67uMCrk+kFCQ9R0p/vMQMS9XfjMpv1m0wqY7TNHTKhH74A5XKc+LU8gXbQjbKxz8/FkPSoxClfK31GproJK6IWC0jz379h2mE3BC0VW1lkTm5XDxcoeWLmt9RJBJ/J4tbumfJtlEsQjwdcMoDEV5V/YYDgeralcnVDztP/JY65Wd7Tj15AEYAf7W0qwvZau9Op9FvAPn48dg4HshxK1tHE4BDpITkP/z31hTTh+/tvW08H/y7FT9pNnyXtXbROgC+PFM0mvgd1lxeNXLvrwfjZOQVDIl3IM2W1mTN2I4YU1UTzyZ+YZ0VI9L+mMqyMuTewdauwbV9vasRDzzZXy7vD1wXOWswpSIkqER1Bj/j9mbOdEta+ns5UTUH955X2xLIDIM8Jd9CvOfknFhqdqfdXL2PmHmp0tlj4BjVjqTkN0WOq2zIFz4yYCW4qQejA9NpqnKS515bbsWMmAvGi7ckUM40sIlrGUkY1hCbQGAg9Vm++4qFV4wgxMmf7S31+akQ0Yt6d7cZWQ0idf6HTktFm3cydLZmIPI3CzDpNspZIc6itJw97ijGZE/ECUCcwauEXowU9+rwrOZ7C72hLJfZf+mfmzC5zED8yA/W7Bqvaig3rJS9KepyZ4maDI/ZgCGkiWmiI7ebP29+wlSgtOYOfILKbAMThMgQNKnLtVbMi8T37cesx18r3TadvtuT9yNiOrQx6kvr417T9sKck2cjugX5OxmYLi9pUvd7axGEaU7KDjT5oxcwWEdEPv3Ii99YlubjBxLvxNBEqQs1K5qtvesqB+sZwlftyIMl5xpnr1UA0L0NJcWnNNxu"
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000403 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```

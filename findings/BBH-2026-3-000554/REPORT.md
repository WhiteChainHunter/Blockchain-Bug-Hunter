# [BBH-2026-3-000554] S3 Low — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000554` |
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
| **Plaintext Commitment (`SHA-256`)** | `e692537cb5636f647c0c0a784027f2c6c044829f6087b972fb725fe0f93fce78` |
| **Plaintext Size** | `1218` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000554",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1218,
  "plaintext_sha256": "e692537cb5636f647c0c0a784027f2c6c044829f6087b972fb725fe0f93fce78",
  "salt_hex": "f67ad78dbe533424e0953abefa8237053dbcb996cec508c333bd1c59d63ade5d",
  "nonce_hex": "e8b1d6fb902ad54490592165",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000554|2027-06-23T00:00:00Z|e692537cb5636f647c0c0a784027f2c6c044829f6087b972fb725fe0f93fce78",
  "ciphertext_b64": "T6yfLLDgrrYgjKH9Fyt0Ao0AdBHNBR7FKUenvxKf0zrGy+ueQko5VkXObTtMClR6k3xo5rcqvARMLhXH565paDp0docSx6ldlXTeOW9io9FW6rI1/4BptnHDWxVKF+zmkwLX3dj9lB7we8nOCJ2drT3oDhYqu1HCqy2SqHqeTDV87c0zA+r6GdD7FQbYuPgDhqa3brB4CsdLDZRpjMq5UktjED6XlUjaWcBZjPeQqW5x/ZNIeNXFUzKQJR05iEoVnHUeWUgY2F1k/hWRyErlTPxTAn9AUVGOhiNykA2+GvQN7yPUeu9/y6NdKfKiGdn7QBAqJB83xrQ+xLYDrBRiYroEahz+bVSQSKY/eRhapoFT5/AzUP2/2xLiCy9i6AIbEm/S2vMuDrARGIpVhqp9Nr/WP7I/f5XGQP/RIDPsLDxLUJPy0AgsdhgV9Gp4XYoL2UvcdJ85BhmzLg8Dp/IID/3icXpD3NJwbLHJBTeJrc1KIRQE0VpaMpECBBEbOMAIAtaIMS70xvMh08d7CkUWJ2xXnR0bV/9Fnz/EC7xgfZjveT4ft2cr5blfb7D0YZ/L+eCzkEm+aqbpG/Wvxa23hA9a8mxDrStTOT73deusaiUyH78D7mIazloCDtJIKUfYwWbWlzDS/MIrtAsLACD0TMa5aLbICDRLb/A7mbF7tM5RTWv8zBV2bjcM/+srJWCAcQtSjPDJX7zCXkr5xvHMWwJ12//Y93goW5BIA0Ige04X23H4WE4HfyT+tlagf5fGkxmsTlJcq5OCOiZeFnlqIdFo14+wzk93R56+9SRjQeiW45aYr1D76xJ7HoaFWSTFJxzBgGKW/AErqc9rc/Hi5Sq+IdssR2/997Nc4qEtSHorgwyoGMk9TZEp5wLn9pOQ73AOseGHndl4bm5a2XIbj8MjYmYEVPrCmqwKLetdk/T7evfbHTXE4uthxcNZl24vT3m2cM0MdnBpw2QQCQeR0BdGZ3nSOe8w638c9v9PcjYEYjHOH1tAzsh7YGsUjeEUTx7h4EGe/B9rea41Xyb3Zo0cVEw/qeN3JycPdpRjUIKRvrHmHlJQSg5jUPEvSOzX/Qi+kw8RTB34aJw3HpNiFNBGLZXWXZzna9ODzdu8WW53/UfuK5HToT70fuRMCOq0gGXRvbXe6mckTqCSuX5+0Y7feaM0ljMHWBO75KlAEAm4xexWpnZkpD5mmsILjXEgmA23/Rq0Konot2bUurGPqUcNFEb8cHa/SFLhlXbq5E5HqALFag6AlAUPmgBIX6sfsukMetI1PjyJVliC3SgBVfzZNiVyQ83oVijONty+B+FQ2nmBbtAhRQ07prggBzgMjAJMOpkMAOyOutvKx6Cruks8AaD3D2cvAXqJeBdtcghaY/TmiVK7Adc/aeUgKA1FZOz3//9pDNP6AuzafpguGCfzHtdzs/R54SnopypbNAXP1UNXCtvBXZhifDTfGJsjgJEJB76Odlqx8WaixkLE2k0la2eGULyvrAoXiUSgnXWr6D/yDdJ8xUV8y0fdzwPVP4KlEW3+O+JY5YRr/E1SkOakTio0f9Ef97DTSTJTDN6Qr7vB/AgocrDMPHmiaOPGJUUnQW5YDZhunStg2/bQSwayg7HVkkwuzabD3BYWlpCRPw=="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000554 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```

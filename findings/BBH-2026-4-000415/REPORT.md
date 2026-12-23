# [BBH-2026-4-000415] S4 Info — Sealed (`CKB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S4 (Info)** finding for `nervosnetwork/ckb` (`v0.210.0`, commit `81a9785065`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000415` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [nervosnetwork/ckb](https://github.com/nervosnetwork/ckb) |
| **Pinned Commit** | `81a97850650efb68620ae9796b52d5b3c56fd60a` (`v0.210.0`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-jp4v-mwm3-xx84](https://github.com/nervosnetwork/ckb/security/advisories/GHSA-jp4v-mwm3-xx84)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CKB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `1194bbd9237c2239d83db852fc281c064a94ad8c0576d58d42fb8d59644032ff` |
| **Plaintext Size** | `1018` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-4-000415",
  "key_id": "CKB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "25399ee0a7ab1a4cbb3d18e6568177c72fea8d424fcfc3bdc763cdbd0f6f5a2c",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 1018,
  "plaintext_sha256": "1194bbd9237c2239d83db852fc281c064a94ad8c0576d58d42fb8d59644032ff",
  "salt_hex": "bd7af1f6a97c6e9a7f525bad9698198281159259f34a2755e7a44b2a92961198",
  "nonce_hex": "f4f41e0fb2abb6c1a80c74d3",
  "aad": "BBH-SEAL-v1|BBH-2026-4-000415|2027-06-23T00:00:00Z|1194bbd9237c2239d83db852fc281c064a94ad8c0576d58d42fb8d59644032ff",
  "ciphertext_b64": "uOWxNVFLzBOPpLiqFCx4uoWNzYkenHRisazUPZ8B47k2/7y8vb5z+07Rt7MAUfEe9q0NIncRAM728ZTfyjGY3ZovS/9az0XzubJwnzNqNuwv6FpOg/14tLfbFp6rrg9/4gUZZdVQIjYHrZCm2xdiw7t8P7sGhaqBX2BgieqpyQ8OPN+UFc0NL2NR6RerJWHcUDC5KOmU8iYy9guvEgC66aXUWE+PAcAqRi51ucjLu2ofxpbyMxzesUKntGodUcWLa8G/LVuLYpUWxEXlqgmFhIIWVF+f55aNu9MURGKrSc6O7dSZfIMjetTL+HUm/zNWODbU16fVVRyQGrSig0PNgIEvrUfWgmd7Er8IO1nAuuOnPLZwbHDkMK1WNnp2efPgvEN6ODwA11SFcGnUcENcVcuW6jk2HMVob83mmSoxEAcWOlyrvPq/AxXTe9mtADJFnxIlXW4TJkiMFhmmPmtUw70yerpEDO1o68Y/2VRL9tfVQHyg2s0jeCjrVURxl+e9+zWtlNd4SHPRif0QxdaMtQEIXRFGyde7YWx1nNgzsGroiC+sqemBcLXebE6DeBHY6zeB3Pwp+SVKI5/a93Hq/y9GPxgRiLTvwGNtrq+tjiH3Dn+d6j0S+3xbMOvWXeXEasr3EtCj4fJaJ4gZLAnvy0j001ysXccVQrhB+sPrWelvQE0l2FEYR/efUU6juMrjRz4xJL/YK9Hjc85lVaZnR+Zzs17Uuhq/FXCX9y/NxAfrRte5J+jI8qNMJAj4Tsaj2E7bT1ICLcq8FIuY6RKU9QMemjWz3GxouuPaYPPP1ATQ3l0fx3WS3QSh4VwS34NwmdoHCMd95pL8HClIqSSHSoYlhL6FwgYvivvYcRiX2/q58buR0yIpugh6r+J62UqaafqsTtDNoTPFUmSpLHiGEC3PVKpOt+3I/Z+ZPd07yw5HnzFROux+/Ty+T7H0r/Bzzr6FPFqkSBZRKvk/rT0HWy/J27vZXSWWhCbGFBDm5gKsH90MmqeqVVWr/7qw/lpz9r5lMMVbufz1RkK1LMY04Bq85DtKYU+sD3JyoH7EW0synJOgIangymMF20nZ1FUaOXQHSjWR9ioFRy/UOMLWr4L5DrNrjn4rDYqs4CJGY3Di0uKpoydxEq77AytPudpNzJljWd2nD4p532qIGMSD50IrtnAc5ooq2z9l18XLwcEOw8ChL4tc2cKhp+ocz4cEwpoJ1GuvQ32LlB5IQ90a0VsLV3XU0/xpHDiwyEDMjGGA9Gp14VPP9nmUx0Tvom3v68MO60047aKiVwHqiaZoTXVmrPu67od4b1wq7wm40EPhU2cauiAfU2ydAMKB1RCD7Tkb0d6lP6e2dBBFPc1m1tBblfD4tLY0W8Q="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-4-000415 --key-hex <256-hex-char-CKB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CKB-2026 --key-hex <256-hex-char-CKB-2026-key> --write
```

# [BBH-2026-0-001106] S0 Critical — Sealed (`FIRO-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `firoorg/firo` (`v0.14.15+`, commit `001f74e4fe`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001106` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [firoorg/firo](https://github.com/firoorg/firo) |
| **Pinned Commit** | `001f74e4feb1e1f48da2975ce5b1da38a4949bc3` (`v0.14.15+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:13Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `FIRO-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `ef545272aade02d4e957521174487a074da7a56d56f71846eb4f6130613ab7aa` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `5c0892616cba62f527b0b47634fc9daaeb55f39b53887950b7ab184a15b4dff6` |
| **Plaintext Size** | `4208` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001106",
  "key_id": "FIRO-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "ef545272aade02d4e957521174487a074da7a56d56f71846eb4f6130613ab7aa",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:13Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4208,
  "plaintext_sha256": "5c0892616cba62f527b0b47634fc9daaeb55f39b53887950b7ab184a15b4dff6",
  "salt_hex": "78afce2b159d635167153d87a2af855d4e4311994653a31cc554a2ca902f3b55",
  "nonce_hex": "01299aac59787a5e04a0c4a7",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001106|2027-01-25T00:00:00Z|5c0892616cba62f527b0b47634fc9daaeb55f39b53887950b7ab184a15b4dff6",
  "ciphertext_b64": "SrVjJqotmxBKhmZ1tYA3QijpiOv5MeYr2yusTmj7vCFG1pg45pZsYQ2rMEZKUMipoZo0CKpAc9s0X4f0u6l+N4pCIkNYmPJdC5gUkvIgDfQxfInPMJzueWNXiE7IKIsy6MhFz9Iqpn9uOiq3XdERBfgLg2e2keYEo3YJNt3Rwja+0iRQzXoxqvkRH2OQZ8favf8T745prh8be5fGp2lNLzOuts++CFsrZrxUX2p/CxONq52p6Erf9d0qjecxtO/Bt4rPQt370YwCFlnPQWGWmz9KrdJm+uinBaZX+3yGSZ38bTgeaPg4Nx1c+DdVtdZZXn/HVcxJgrqO524UsILDan5FqTaHwqbkxYG/Sec50Cog2tFI9W/QxDWgsIA5gj56G8uVb5khzWy2gfnXpHsaFzihpMsjKg3+qLVavTZey7jA2YEHgcO2R1yMrrD5d+ls2f3nhRNgQqRMDzt/MYIkFcqOE/GzzYZPVkWea5Bu12FxAIzPzXeGMwV7GipqYfBo6/O80LMACpQmKrdpWuN7fiZ39zcKTRQomYMybbE4HWPT9stG+mnBwuZ0qZA9PLTTv1+2CIP4Y8LLspw71zFCliuUnZzWZRVWmn1ZD5ZvAHhln0uoOnP8mpDO6m41LZKTfs/zF8e64gZ0plM3PLpBcEWjeNbsMsti/sdrw8EHYbkbAhWwpq4rSi9alAKamtxb3u7jxCXFV1vKVJKW9/9+vnjki5wsUznIYijHo5qDdqinzH3HsTykRr12LrOGgKdsuNos+/LT3nM56qylc0JOxMIgMonvp3zEY4Ibi/y5U6UpcbtjelYV8F8YhPs+wlIbpCOug1djzTFuHtaplAw5HpxGKad58aS2t87MN5Y9x9hKPi4338WYwiqPRBw/bEYVnxXEWJWkrB2VJty73fHG9JfYO/EgiEUiInTQbBsweRuf1S/iHsgKu8oeq6OpbsO/8AicYHd5/uiJX0hhWE/32jHCB73kvQeN/eNRy7/anh0f0ZrJNiGtyKFoQhDEDoh6KS1DBGrAQ3w7sxRw3THYqpgsh/+bl9uxeyms8ybHwIsVE/TEKpEwkZPDlXhkepL150vhez+8YjAlgx4xThTJAm61MbKH1Dpb8FpMOL/OGi6TCUS3bFgOM7NDC6vBKGnIaFE3Cl9CN6O+ts1fQny9Aibj7O8Dsp48q1SNwnT37cx6lsE9FqN6WuL4XltACXAmSYgcs2M8hXeqHnH84hH8XBcxmC/+ptLpVj1cnh+w1CVEQ3jKxwYahuVtFvrbJB6J4D9XEru6BeA0xsvd64q1IDBWc5raM6TfilCajPiZZ4eOivj/BtXYy6NIKSXEPUcjeRWEWl0I2d13etWJCsj9hh96uWg0vI6/nG9nDM/lyYp2iILl4B0CbJirWjXmrOzu4S6YuI/ZtOmOGKDIb9rgMJWL2HVOPnfybSXz4AVc/q1mg2Xx67aiIiys7qZilGEiTcaI1JYB69csAuDdEL3ldMKmuZKK0HLgNIzk5nmSkrQirRlboxH6ytDUL9UUKxegEhCxFrTDTGg8dVJYO6gYzzYNnuP2hFqZ6Oj5+Lxe+kG3gOWX7FkfxBWR1vkEfgE7qMy21obXob9l0w2v2tdAXCeQbJVOMGfpX9f5Vr0bLbjjDrEc+5/f1DDK1TUKxBF3p7Xfb1KzxWelsA2ackiX6WzALmGd0EX1rPw+UM97dVv34MJ4f5L2hUOTdbx8HdHfQ5U1HHVApMlq43KZVRzI+hZ/0A1nzfU5zKzE9H0Jjl47qKsRyP8TL55xEdU/pMXq4OrKgDBG5cqlO5as/LSlRNjQoLwtnpUN7wTD/vDTn2JNfwljv6awu2rPZP5UlBOdEyFqThCV6Ws7mrULjq6MtswHW2pVv8bk23NckWQSCrotomL0E6khlGxad8PheqwyfWxB6pzWiT7aDCTuq6vO/ncTTgWGpwXBSFSpZf1vZlvbK4XDfoJU50RvKeDd/Wf5VahMsJzJrJWBw4h5BauvRZS2V1ECWf9K+Hd+B4PA/OkhC+/vg9lt58i0YR+8BRIJTrvKchans1pl0o33dP8kpNHp8IwmW5QD/EyLmcTzM+C1gDiAQl7jdIridejl7r7oItvI+APDlI/ZvEon2xgpcICIcx5fy4oQFQk2MEve60uyhyXWHcN9OdxowKtt/WD+LZ3OH6To5NILfqILNDqCE0BMCl69CpZQN6+tv5t4VwE9GYGLrYcYt8Mk6oftIDctTnhyPkprY/l/DZaUk0A8MMxE279UvLi9boQVZqZ7aYAZApw7I/MseUkwmYFE9qonETOuhVWfZqESGpAMrbHLcp19v9D/fY7AmU84pMMj7z7szy7B5P2guC7E1PUfSCw1igGg+LAr8K/X7mln+xRELkyYQuMRgON8RYgMu5gZVYbaDfhtTi0Rfcjq2VfHey2IuUwaY16YI/dhRhh+TZ4SShf5Mw00p+p7FVjx0G7CIr/HpqnKyLUfnd8XBsWuBE0okNi6RTSqoryEhsgoM31geWRzKUXeiu7O9ZtTudp4cxwDS0Bfp7BkTio3lMgD4X9UOD4m+5NxlAK32+hlrGYHNYkfdtcrWoz2mfEFi7RT0qfWZnnIO5NpcQx0jIbOpTO3FZN0Ha/dPmbI/kRqu+FtQ6lrCY9dYADGTFHZqRGX6dsb9668jORmWzLPM2wL68ESfHAtII5uYhM9Kq+swd246yARzAvy4op1NonQ7GFYVaIq6A9kIsntDLOT/MwLt/1qDHRYxyObBtdeDE5YqK2QYjY73EhDbWNlQ5j6IDoU9n+vrANrPK+tkKnTFwdkZOpM9C13N0ebHKDbz93+ZWnZBZtxhSCvah9fIrGBFrz+ZqldlZMa0F+IKo2NRS4/1zVPSIBYxWRVBt0B2NlVyBjQbuKJPKtLXNpVCWbLCMxXULDCLexdr0dXogFZn6XS8TYS+bMXSQxDbVKVtfzP3zxsVHMChphnsKkcZ/3/+hohEzm9pQY4FICxLmc5MpSlbaQNlJl87i3mnrxkZJI5WffU4+ekVF8WQhVcs0d9HkaFjGGDxOI87gR7NhQ04VaC5JDeR9JFVn/kxE50ChQ5Pdc1tXgOQ+KPADsYGA7l4D5xIo4JVBD4a912/GWON3vao1GA59noMiSi0ht8kvz+gaKewYx/BSOq9OUY8c/k3hi4t5QpxaMr75WEbEC99bkwdbhp6ki8FBgwJRT/VpOII2h4wXjv+9biJ9Z0mqvGXmrYJCTXdkSDKAa3GeEhw6sLcmPQF52psNZFm6PfZSrXhmNSNLuRYIuVi2O4li20U5U8VqxSCzq6S9FIcn2GEsuSxyJleqbWQB3cnXFQ94JxI8qqRDzNuwL9QdLiNDgbKPatxRZRrb+otfSbq6EiLhaTRA1kDPVW3Ho5E/Bs1GHJ0bC79HlnHeW++tnvxkH92tafpTM9yuHrlaIZYHOlugiE2qjOjKHnd/SB7WQg531v+E3zYoUKI9BkmwYxhfwMwnHXe0mKtsMolT3fVWxrqkgO4s/ebcERfr5Bt5pLGjHt3DAVuEVRr8jBisKXvqPVW7UMSehDnlcueNbhhVMdthl8VfBrJItv4/Iy+/qZctlStxcABmljCpyjERUR5qa6kZ+e0FFqj0R6cOQjmHwmySmCxtV/tCtbdErcmq5NgSGYApe/2DaBqZX3B9Lo4ATNzjwn25bpuJxYfrlMOmWwkmPoWRiJErG14m6npz838fgczn4jETwffepr2h0CppXNE0vCNyqH1qVxqVCG6QyNNWHRRYvtPlPjjVbdqtNX2kQR2lZCvZlvTCyB4RwRZscI8zN4DuCE9ThYsQ2PRtyqw5/YI5bVZyQ3+hoyqXRhk7SMAksbspdux1zpeLbfZVhTXDB8u6aStzPjFvkf71XFIugKLARmgPKXF6+APrHrSowpMGBG4f3X8LFOsfKYFQZfosKFAql8kkjqha44fmQROLkCDfbx0h+5A3vRZjSrZNWINAC0HDW6XC3AKoaUFOwQgXkgczOBz1stBfUajqdkRK73Pt25dWFCPC6huspN63/Ja4Pzbz69tEcJw7blcdTo5Ihrw+4cmabyI1uxcUjO7xadLPudZupLwASDkal1NWeTCLiVlP0vMmd5dRibsjl6629IyEspvhG3iecnkKJ29V1U+2wfvcITyfLUUo/LfK6msp/UpBNf8qub+X5wc4E1QR38SlcWe2L9G8tdHccOwCZK5BmxxMRCEIMJlUHTIX9QDGZClxplisGXedPF7zO1LT75/g0NGHydMLoyGdTshZFmFHdHp+JGQr+kAromgme4jPsjdq33f3lMpl7cELSQ7tEowA6rNe7+UuAUYHxYm8h/X0FXfD0hrBlVjiqx16VMG0eS4fvGkc/CrfPBonPEXLLy8iLxiHczwiUijxkY6TL8zC0YJMuh7GZDWMFNMhLvqEnjTdJHnP9nvLGwrgCWyYBFv+S34P7FhPSvzyX28d8eAWR0cT7IuPsdrj7IgBiyb3bZTtpT2CsSxTd7CnuAnTAFB2xjariNNUUTeAEAmlXy50Aa9kQ4kmKAOtH8aSngtoCP0rCO3clpfVq+TGLte71E7ZCpLF7J48CX4X+qodz6H80vEIK+DsB4rcITkVYc71mKl3uBKXXbgfTLyF6XYaY++25D5QgIMdC97a/cDcTKzUE4TTnTUxM9cM10eiSsao0IDOdcRpT4hfDfRGUGNtNC4+WTwO03PaRQMxYg07Q6Kt9UbIc4+BVV6NSCJOMOC/EMV5qI9c12qnF4JRgflQCb5PEI1w2frllRuEZaunz9WVrPIBIu5zVEis7K0QOTWcVpu9nB9Uz6EX8alnkcGjTRtWKjcfzAwSSQYoJJg1yhyIWWBooGprQ4EM5DGiGai69FG87jfLbjpRg4dtLkxEwGUErH38wpECaYqwWEQjHIaDAUpiZKIhpTYlxBOmXMZfN2zi46Lakn78fysXQaiaV+ivYE+DPPuCiyEkmDdBsgqyRTvEM6NqVt7f6q0ge6U3Fd4X9///f7Twl2G4eNYbgdWvugfidClHecPeaszDGvDG2mYemKw+iFXJGGFxSGQmMy/i8KAeg1IZgjN0V9kOPO/mD0A70LF9dorQJTRtDg2ujOTCTnp/GNuaCSjbtO6W9sQvSjgC5S10/8HSYmQ/Hj1d1SPDw5RCCWVRGE6BOTw0TMw4UGXgcPoTZ4dkJ4GxXwGQ8d4mMFkdTBafcMEWjZO0d6RFCzLvyDFEeUk1jFq+GOfW15GDgWcrPbpC69qnfUQHPiqN0+bGbiB3hEhFrJVji8OygdYO6dnc9/+ToOa2oLFBmfSJ4XsZOUXAMpfQeqYqOGE8fKEluOdObvndmULVIJXacWn9xvL7eiRhMMJ6WU3Ai/vGQaTt6hlXD+E59mBTpCgYP6yaSN+yP8HEnEuK/E9wfiVnEz4q/kK79HA4AOtHnEnHMw5ffHqg6P/HznCOqFbLbOayn67HhRGPLDU9bR52+2/gcGwPtHeI0O2j/t5JXwhHtqVsagwPZAYleAA5Mnkh3Nvqh+8/9A48F1pqhLkCg20xJo0Z4FXH4YTRiOCwyH+uL2LKqgQplnnzMX/kkwm3GgEBn57WsXy0EG0Dds8JBGfyTHq42VG/v5MoHL"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001106 --key-hex <256-hex-char-FIRO-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id FIRO-2026 --key-hex <256-hex-char-FIRO-2026-key> --write
```

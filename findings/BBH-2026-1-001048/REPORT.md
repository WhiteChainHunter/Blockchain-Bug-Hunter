# [BBH-2026-1-001048] S1 High — Sealed (`ZMR-2026` · Embargo Until 2027-01-01)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `zecnero/zecnerod` (`mainnet-v1.0.2`, commit `555283537f`). Sealed strictly as a cryptographic proof-of-audit commitment with a 7-day embargo until **2027-01-01** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001048` |
| **Severity** | `S1` — **High** |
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
| **Plaintext Commitment (`SHA-256`)** | `90d7a2c591d2ba7a3997c98507f38654767092efdb12dd046608ec3e181a09de` |
| **Plaintext Size** | `2821` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001048",
  "key_id": "ZMR-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "450ef43022546314b13a1e080ae9a9260a3178b952cd88ed2ca009bc90b89111",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T04:37:19Z",
  "unlock_after": "2027-01-01T00:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 2821,
  "plaintext_sha256": "90d7a2c591d2ba7a3997c98507f38654767092efdb12dd046608ec3e181a09de",
  "salt_hex": "ce0712924daf654b92e99b725c646591bcf8b5e8520c9743e42004199da32cc4",
  "nonce_hex": "2be3c3e2f3a3464fa6c74585",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001048|2027-01-01T00:00:00Z|90d7a2c591d2ba7a3997c98507f38654767092efdb12dd046608ec3e181a09de",
  "ciphertext_b64": "8qUFkeNVvn4j+GC2IHZ44F3+sXavg7sHuO0z3ECGeO2HYZ+6qyCq+xFsxn0Wg9mc/T1o84mpw9476/i7CvVccgLU0T0dD9/oOuAQ/5yvdwE2AO7wlrMjGyUy4ZBPHdp08w4ToLIesOaYwJOgDjEP9O07N8b8S/9Lugq4jw4LI0NdA3ZLm/dsPM6zFpa2bhrB6kjjdoEIO3EaS3MRKwa73gzZYCFqFd32x0rm8d4LhQ8wkRip/hOR2CO7kIlGSAShE8TTr0I78N/cAwvznDwxMKvuCtGfxjOXAQ2QCnUG55omB9dBB19j2ZhmFebLwKgssDDzdv/9Wi/kbMQMnMaUgmhs/OdMgBAL36s+XfIKLVnGHhh2JDSlsR2nWb6toNFOTyQr3I/eapTv6KS9T5jHbC+4qU5AjNrKG8r0iJX/t75l7I4QqJlHzlya4DGDMo4+AySFeBaJDBX5DPXhopKkXlM92Ad4KZGMQGEnS7Pb0L3ECdJHtdcaSazewwWfDy3uTx/3bEW+i7tN7zILX2wwQacdC9uo3w26S+LPhHRydies/tvmik6Ia1fgFXqOfHMftowBjpL8yd+wkUKaoBsvTk73mllT443rJF5evD/GbW1eshWoOeP2XwRfmz44yTnYKGbVwAAXbqsDjoekDcDlVwE+jsZpPhrgJpr93FhQIVO/+h5adr6/OsBB5VoELEV+gyLQZTyoO1BfxMCON0Oi9mDUzBld5cbg0c6MJA0EPNcxmR9KoCoWw392OTWmKxIonwIMeFzX2RZyTZTuOg7wLEzcYogImObGjqk4wmeLxLYJrvA6tcvecplbz2KgR0AnGB3ARlh/SEn4ER89yWtZ/o6sqTVGkZoRbmKsmIU4MIK3n/hRe9qzmomN0mbsIQ2xfq9amxUJErB4/8o23ydL7VvxGYjt5HyODC+R7YNb0ZaNAMQE/MZzNgF17jxWWtuqONq1/JKkfwV+/0vPaG4uGDl2hgmhwVzGmdLgNAkl8BfrNEVGKJlBLK9NKKYLwqcfxTfwQGnk6GSaI6ORSVN+d2AU027uoDVF0G4Uv2j5B8DHhpCdVyvYVUM6RrydtIT7ptiMHTArQYdEI5B82MtCBgCAkjcWxTvsQ/ajp+OTeqnUIeiVYy2GjgSOxmN3ZmdpJs1aJxm6aO4NuBy687h8BeNzCciw3OkAD6kWU008Rxesq5U+IS0mRRCSH+uaOxiSEa7QiX+pa4DdXyMgk0zZDjqb1pzmPxUZdvLDvXVj2ad+VR+M8vXidWuo3sxWN+tB18l8W8BHITLbleswc6ppExXbDBdLfkV6RF40sWxLS+ZTDvCd70DlGJ1VkOdemZ0MdDgGFSUbRxiV9DYlZX4wPeW/OKStR+8juRlUIkCsB5XKHewGY59tqfD8Z0qTmCxYBUnenGiaX/6VWI/Mx9xCDONvvraf7ezFKzdJgAJd9ks1ccoRkq3zpfpNknzFzq+PUzeO5HX5s4KB/CqGEMgU3vziTaS9nGzPx743ksbHrj05MJl1GFdvSLIc5/FCNQtIt0Ieu2gVBDv2ef15WCJxktVhyXzLqxajZE9KOybjBKcc9i3ExWop5npjKhZyz1W1t5D6VfXf7Lruilml+7gw0kOF4FNYYhj4LIyRQE0fINNpyC9bLKP31NbFZAitYHyb4SHOUeWw35uz3BXEXR7dd60t5QHGVAJlZq5uazZKT9Ih1Ep7/JbbVhexF1vQDbUd2PGY3cdjd3fziRWt09dQ2YsryKe7COfLw60Q3qCQa/6M9R/GPpmVGgbbQR2oG8fAU3rYvo1hrLUG5O9u1CeJygmyNyNWOpJvBDsO+lYFs/gibGpMG2psy7PCpWDOulv1ORb/aXbMa2bVAR5XK61+nhZSnnrJNP0MQp32j3kNOKC+/i6rYDTtRa0fU/Gkvon7FKjx9g9yNlV/A1tgG/SuIef31HXBORRePtTinkNibba0OINwQMOMyk8liMd7d3J77OxkmvT7sw1cWmu+m4coYLZ0/QvjEpWjrj1zf9S+YXYKchnQoxN5MIuOCgPvGrGOvLISeTjvF4LrZm1SP3r/JJZfepp/XlEGzkmlPZnwVsRg9CpCnu342y4rmEW3Pcfjb5S6YH3w8TdTZzfFjosbC2ZGuTFp8YGkjcp+y1URtgvSL/rcAjDh4TlnIuPBV6aWJR0gNMzk17KKkBNVMgZJBFCML8krzDpg7hX2ruLoR4Skh591aWk2ewenmiRvjaKJ0GCPDZPXpjcsVIJl6hMBX3znlx6HTQ71nCt0IGkxiDCMGGaxJAZ04Uulm30W3jrYNoSyMx1cEPZkW3MMmthd7hv9+ecXe9A1npU61kZlrOrvN8ex4Wf3fC+NzH3m87XpjESB/f6JH/ZkIehzc7lMx4ipskdeA9mDseYD8otu4ODuXxx69cH7ygMs3UsdNEu79iU8DXVx0m25yBZ2GR4U6ZeixSMiZePecJTPaTCRSu3vC6BRQgqaLaH44+5H3CoEgh9t/L8/rn45jpD9LrvE9alTthPTwDEI+9XDAgmnoxrSxSUzDzf/CiyJ6rSA7i8lxMXrirHPMuZKciMb/7RENQYEapDwrtqIOgZTCnwEtVSCp7uzBi9jt5NVB9JMOGUSX7c+yCoDYMX7AVRI9cD1pnlEcw3xOVH30P/+suZm8O+E2w4RvZ6W34xSV2OSA1r1D8xEENyhz6GydBpOP9e1USy1p0+ie1Cbi9dkkGw+ls9aqugB38Yqx2rmjCNhFQ4vmaZgyWnSyABPJ2wRAI7ci21dM6YbtXOLBHUaoA8T//k4EE5S1g6lqfeONxZeKTXAAA5xgz28vTrKbP2k+E9Rcr7SkcuFWXF3PG1Q5z7gd7Gr39D3uNF4Jsv2DelAQvsoqXQWF2f5EGfIXe0q3Z3TcHLxr5kRiqbPGN02AerqQvwIEDN2xTPLbLTS7oDo2TA/MJvgfRqO/eisdx28gBTNq+3oRAeHEMDy6ZeuWu4POSRAfK8yrnvpQvCgCB6Lrn2Qg33befU8rm7ff2mDJufgqXmxdepK5+caWUhI0o21rhRlHJSezA3Ywy5IgJgRlBPdesu7oJXnhhw/J6kV5sECX8cjAMqk68S8/7VZaTawc7sXs1SV8uo7EouyJB4B8idWDUTm0PklPpoxv29Sp7ro9Io6b6ziIU4FjmjCjwp5W4+5i5Sc9jaxpwsYegYmRG6pkFsTiPx3YceNqC7mbUUX40XA9IIKFbYGjsnvQy9xkW97IKaXD+rYtInJ15E7E67VYMKXYIf7XuUS2Uk9gUK6nyRa6OQAlQvWUMTaWN+Slu9hCloqFW6504o6AOkNL0I6vtMBQnvgfEBYiOl9HDSdVDjTBnEQGbrj6Hfn5tHrH2SI+Hj5Jr+9GtBvT56H7VIVswp5SEHfs7lg70GI4qIIL/MDSk9ERnW4SO3MkbbPU0znaEIzsXZMRYRdaej6sDAN1EeLeidmc6+jmICna0TW0pZScYiRC1MLKRja+b4U9ilGM5kBSptxejxSzV+75w45iy0blk4ga/zwb5UJ8Snu2ef/tvwcSk8EC/uBET5md8C8MpDSDAG0s8H18+JU2cCiOolLIvP3IP5nzuxm8YLK4jw2u3iwv+6N51wnw+gT0Blw4eVdLBHmKaNhTHcO7ke+jRn2c5QgylH/TRxtnXuDUvxzc/Kdysh3SiMzdJtDRH9uadXGgm/YXn/h0vILO59SIMyH2I33ofPV5E89Z6BU1ak9HOC8no45rdorpQ9x/REM4NuEey741Rsa4JxpcW7yiiSwWtM="
}
```

## How to Verify & Unlock After 2027-01-01

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001048 --key-hex <256-hex-char-ZMR-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id ZMR-2026 --key-hex <256-hex-char-ZMR-2026-key> --write
```

# [BBH-2026-2-000455] S2 Medium — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000455` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [Conflux-Chain/conflux-rust](https://github.com/Conflux-Chain/conflux-rust) |
| **Pinned Commit** | `642b974a6dd7f679c660d0e6387be601f280a473` (`v3.2.0+`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-3r75-g96q-v48f](https://github.com/Conflux-Chain/conflux-rust/security/advisories/GHSA-3r75-g96q-v48f)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `CFX-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `ad188722076d7770be87467b98de0c9a537419fbd9f8358fecd8251994d5e6ae` |
| **Plaintext Size** | `3989` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-000455",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 3989,
  "plaintext_sha256": "ad188722076d7770be87467b98de0c9a537419fbd9f8358fecd8251994d5e6ae",
  "salt_hex": "31a7f36d2fe375c9ec61c93c830caeec847180136a42a805809181140f69e630",
  "nonce_hex": "7313095ca118d6e3835d34f6",
  "aad": "BBH-SEAL-v1|BBH-2026-2-000455|2027-06-23T00:00:00Z|ad188722076d7770be87467b98de0c9a537419fbd9f8358fecd8251994d5e6ae",
  "ciphertext_b64": "jnEhSaqnbeVFZBeVsvOXvxLHc3j31Iay9iUSPZ1EuN1jjFU7sIb0QGn3r8/23K3GMSvSquuNySX/KwAHptxYv5P5WTSizfC5s9W4FcI3YW9wrMW1AGtGnIF1SyexJUg83kvEB3UbSCeuubhfCUQoY4P5zCrOlRMxHK8q9f8UIY+8oKB/+1o+K6Q0dJSrf9UNN4mUP/3l/Tl+GlLx1FbuEofAwwOwR+Hkqpj2lMLLFkLtF4esbcxZsLc8C4pdu1vkNTga8kzi620sNYhdDUTsCPUquQfOwOD5qiFpBvqHvwtd9rGBLLtlwCXzuWev8spmM9dHcx1HlzZeUHEp99VNcDZllf7qhhX6PY0LOq0Bbzj++EvlzuJggp2TwgE4TVW8682xQeqX/3nglqgHAgSbJmkz8UkjNzqHLdBrilGYyR78zt3m1KCqlzDy13QkTOa7WosBkMA8CpNqA4kBB++5yA3g9zZgftioM3eWypwEfjAmtO7BSzpCDGFOFRhpQOq39S1B71Jq77+kjzzjLVmbmMJFbdMInz8Zuu75NffnLRCusmA6L1GGJJrW4Yp9ITPwpHh+q8GdzYDXmIgEiKRsEXQvejHlhnpajknFqXzDbWGeiL7lEFzZ+6FNTlLbmu7C3LaYQi//2Oqm4eU26T2JTeM336L0mX4FREhp5EFk1tT7LLZxRg8CaxO3dR9wfv0HTKASlGXJN7ZH+VjFUkGKYStdJ+T8vaXMZl7PKzu4xGvjnoseRNyZe72LL2nW2A2uobqNPDZK0eD276iQbEU8huwyydMAw5zrKkC6msswRFWDUgeyeUm901vTdHg06hdha/ZOPZkK9JlWYC0DZN1DUS/zunzlJyNmenJEJ9kQMEcJmjbYRQ7U+T9ZANaeMzfPZf7dly5FL6B4yKhN3j2uoKbx/JEypd798WmptgPQkb8nrVXC518HHwJA8XnL1yNKHqXyRY7DXlLrnW5421vUykILUb1vytzNcUTlk1XNpMFpEeW60CYdqegIKpZFV+fY/9tX5bahVO+Xi/siNuHPuCN0HL9X3c5dK0HcwUh9HWGg1eccoKJguonvyA1HH6JRMH0dI/B4kWjuaXkFXq2NvS/8179U4d68nBMxImvQUySkDXjC+P/tlTwlKGG/A26mjiaZE/wJSg2ctibd4RHTjoMNakPpZJlLPPQuwEMPNPFWjpSHHDcgHRM8bSK4XXWfsSFTVo3AaY/bimiNqPeXyTTiQ4NnajT0RDlCACy6OLqdouMRkeVMcZY6AGnnW9W/mJ7+vx0FnIU1Xv1mQh/Zod3S+mkJbyd2RZHjSalChhWiBRVehr3gowm4WxQZKkQ06nYTwlItd9ciUHk633Qtzsm/cV3ldsWeSlBYZZyLU+va/GYpXUnEvC+NuYApEBVSJuDZWXR0Z7OnB7c50/+D2ns8c42aRDpwyx8ApxuI3Yv1erpR6PIL20FaGM6BoEI6TCw4Ll8lgeTqzBMp/D3LKGlPD484g5C68t1PWZalj7DrJshRH/t7TwaLn3PSHzdZwILQNkW7pZ5xHkIVfvdR0ldC3ED/JGWJlo1B7Cbfl4obKn1Wsr9poG+FiGoFoaz0q4040A6b7GbqGb0d8YAlPLWziISl0XHOvd14QXLFI08PhZnNsFCoZAnnUnXUcCvOlGT6qZdRd0uY9D4rC0igWPQ0jO9rORds1ieRZSpEiAyCg7P8mUB5ovnb6LnboJXu+ltCppNoLlBQ1OjMVBE5VirSTG2k+dz6DgCiY8JUdCVKVspVAAMLR9HrSoLPCjADjGeww0lZMFge+EtDEMgWdJiSE7da22khb5IGNlkD0yFGiYSfJeFzJZgiKceaHvlRyS29XOuLsbuzPNf2zyfoWkka+LFRre4BGbG6AwXCaZOSO+atkSu0tU33Ci/CgzHUZrHiCov5U9psgfzcWwDISN+QAbcBkJ27StGalWqchVVEiJst7ktE5NCd6wvH936/tQH4pDeDl/CfYoOZ6v1XLEJyeiF9TDxz+k9PQf2xMrSgQ/y6WVLsPzDT5vLBAt7XI04zhUOnXknvAtXOzJplzJQCZxdnEkncHcMv8phEJQ/zCFpjSq+x/bDQFh3J/BM0YfYmNmftYIbd69lKPOHLsHJhiHpDEf26akm/eVLe57faDsjVv0IrS9owXN8FQ22CU4qcoJVjyfMUb2gLLi5/GjgmfboQmcU6PoXrBHUw3Ilp+n3vsYLlYYfuVyI0qEa9a55OzaF8iPmbqnNI7hHWsz9hj3wqxXZ72U/WozAPxOp7n9d5TmXOpjuYBls2hGvDvbpaYzXqBWw4jw8xtshtiMiadQMQj+zFCleHFiXxFXKdsBuokMEn/Z14NK1HtVlt35HN8Q63J9Pf0oCsW9D/PNkE99bhART3N8sjx1mX3gsTh351BjgyoofHwvNJv8eQG0QgB8fTvfpryiA5weM/erMjkwkz75Hfil2DrDG3kXlmWaHGw/jvCjXMG/XqjscYM4yojAHbYQF+mD+k7NYrkcrDvdUS8IHZfwpBjkv3Rf6autYAgbat02CfduGfgUQr/HFuC4hP8W/LOxnV2rpWDTBTlZHqGgXYokplrupyLIiVVAcOB0X3z0XkYiB3zkreka6FTT74e0FTE+6Bb0bTyKx7mhmq/z3f25J7fnjFhKN6EPhPun16YmFD/wXY7BGOUhE6QE1JmGu7nHpu854t41IgJhVu8dghBC1IbtFg1C3JjY7kyi7goXU2h4cExOvX4evJhSSHm490cu02m0pcDZiSZ22dbJ+9cOdbvyAP5WDN2wc69kfKTWgCOXKluf20iWs6nZaAF5+49wjOmSVdgoyKIHrMTeq7kYj9D2EKTkzsjRQWznuAHG/XYek7IJhFuil85/4UmcVq7xikiXO4y5rc24HXBVE00gOxgbeP/7psI3jMSG2x/YohMCWCHwMWyABoVd108diKJpHp/s1Nh/bVBGE/UQSCZu9KoWndMXcQwaTLm5GK4EO1L/KyaQjqoIPEK5sM5+44NRcD9yw53W26iuQ6AGKOj1owCHp/0U+JStjioWjOu2nzhMJmfScgztdpQo0p4Wc8kmVWjZF7FSzngmMbVybj+nWtIQ+y2bpp/vCmLZoIfKknrpffciuTVn/tDahQHv5x+X+AJrIzYI+TvO0peyMYkNzh70T12C/8GVZDFLUx+p7oLvjCX5cPKi/3WC5ibIc+a/RLeAMONrDKyduZS2cH6p2GrWEVU8NoAbfYhWcVUzmCICL5YL8UXf7Q65bsiNnGCobJjQEeIaPEQSiSiUI9wLsgAr0Uq9PQNwHvHfQ8fhmenxXzuU01ketVdhQQucbKVSAsBFpEW5UgcX1k6ByEzBkwHEnx2VF9eNCrUobcSx01Xzyny7182s/Hpt8z0AofU7JQKpN2t5jh68ffP/7U64tNIaiFF45RyuCVQs6QeLdo9sQCy5hrGm85eWK2NWaNP5aNQ5jSGbYVb4z/UI3w8H3So3kH3ABH6mxDab8rRra3CQzN83rgYpxzXmuilv8Yp4dyNMYDCIFhFprLA30v8hYorXBnFlJfA+UMV1fCj1TceTDtekk2FE+o4/BPoN5L7QHLVXVj+TiA7UlEPx6V94F6YKc+X2OtsAvRkg4wX4gzYp0G28lqwQ3PGnAuE88NqO9J+HI0FgKA0VwRWhJjJ/G10LiC6VOAhOz302+c168UNYqCOW0QP3K0fDXPn8vUHQBivEVg79YsC80eWAHIjUUkw0xyMbdlDHQsikqpsTtj4W1Wm54H7lKpu7J4eM7tgTNZzkFaccKUI4WdBjJLuD1KnabB8jieqTsK2+tqrHI/sVgobFv1nkllVPNFyOz7MZwWdTizpZI2z5TvGKuZXi8LzZ/BRM83I1GFnqLFKZipyzcr5bcSzlshcv1HRSFaVMv89cIdA31ZzfN2O5IthqO6yCc50Dzo1SnFHR6+fC4aTi/Ac+RpGBOcJqytorLoiCCgKd04F0zQOHL5gXtOHNe0T/edbO+nIe2CCVOx0XDbGk5ZsLXTLxQFCpLmQciB4IPJnRyziJqt2TwL7F/j48wuH0S4eChFhTanpMen2xBbzV3LfeIxK974ymp/JFIlg/YyH4mTA06Sv0GijEM7sPmiJpNWLXq/xIG/MB0F+Qvg+TCCLyNmfLuoR/lvRZljvrIpFLMA8E1ZySxeyp7yoJlKOQyYD1s6kxrbI97Ptcf8Gjxrg4HkuF7n/EXOF50V2tkvn+hJmzAsSbZIFnr1vdRAPcuBK+Puy7De4+PEwDd5ebBLvRXFarEtFxxFZ+/2Vwpc3X1RJ7jPEujCw/37CPbyKqYa17xaUNMuv5E/SgtOzpQ2dSJlPQ441anVAkTeNewkxIhNHVtpFO9DJyM1IN1dlUd0SwbuBtwhanH8RTp/CEKhFSMDBs94TTUqa3RSwQVmox6UyOvtgzxA6BWATS46elKLd50DhKYk9+NqGVKDHSP65ATAeOd0hUg4At/xCpDNqYMYVZxgVEfSvh9en4uI/jF5nTWHQTu3hGfjs85+udjhhxZaN6BM9sng6qp2VAgUK4E8WBSLxNcX7agspIcQnGQemIwYfYVFIF5FkkR7SfV77nA86D+GP/Nwixlq8Sj4KDcf8qfM0xHzM5ew9m2RV9QluYwf4gOjUrDKY5UHRj0GcamSzz9rIgajfKZ5MDHCg7ZuGT0fB1ukTjpE0cwkZluvT1uMDCHvLkDUeYw4xz2mLEPfEK8LmvihwPYgNuOUUWSTZ7k6AfZbOzPllvrWMP6B+N0mBrmUZgqSS69A9fRIBGhSqui1NOzLNifEYDPwEilTh/RZslWE0nX3b+CHzSH36pGEcqiQGWRzQOqSLqgv5RRCn1Ek+8+Ca0IxmT5C4cfJamcZkLpIK/pZYZJm3xMfNsH6a3XJ/EM68RF58z3f/3dPXvzdXlA0J40GW68YXAGOl/Gz2yWAmenZlxxZtHacJ7/bM8rexTewwRyxDmWI6pcKNgdYGKmvZ0fG2rJLhjMYnZclZtz0W3Z10AtQ9F+FZQiU30wQMs6q1c2VcYT3X49s2HR+/0GHwnkx6HwWSKWNXE6OC7K4X26srep3WQQl1IMgApUikr+H6KWmaw7fzJZTnvaFmReTGZiShqybWAGCF3pZdGEzJqPfbObqVHoRJMCVxq5ee7UUq+2QKggQwQhWAwBM8BOXffVbQdVoY8hCnvlEmJRKyLbGW82FGFwsoY/fZkfxkKm4L347A9B5GylDGnor3U60iYBQ5ICw83SfyYL5su5DJK5AIgvYpEnHB8ByF4cuQyRVm/nyPY7yHLpumd0mXu6QwdmZs/lSO6/H/t5pbgex"
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-000455 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```

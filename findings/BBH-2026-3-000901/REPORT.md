# [BBH-2026-3-000901] S3 Low — Sealed (`POWM-2026` · Embargo Until 2027-01-07)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `powmachina/powmachina` (`master`, commit `0e37311cdd`). Sealed strictly as a cryptographic proof-of-audit commitment with a 15-day embargo until **2027-01-07** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000901` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [powmachina/powmachina](https://github.com/powmachina/powmachina) |
| **Pinned Commit** | `0e37311cdd4150551aa52c894c0e45490f90a85e` (`master`) |
| **Embargo Window** | 15 days (Sealed `2026-12-23T11:43:20Z` -> Scheduled Unlock `2027-01-07`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (coordinated via [powmachina/powmachina#2](https://github.com/powmachina/powmachina/issues/2); Advisory ID withheld during embargo) |
| **Current Status** | `pvr_submitted` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `POWM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `84940e697f71bc3990397b0aaec194f297b6eceb5ff6e67205c8b4db0151a70a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `b15eac6e9261f43874cce5556d300134cb947bb9a8d9cfb5e409fbeb9efa48e6` |
| **Plaintext Size** | `2613` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000901",
  "key_id": "POWM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "44e896cd0de754e2bf474ba21d6fff018bc70ef95c93a550e58cf708e335b194",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T11:43:20Z",
  "unlock_after": "2027-01-07T00:00:00Z",
  "disclosure_window_days": 15,
  "plaintext_bytes": 2613,
  "plaintext_sha256": "b15eac6e9261f43874cce5556d300134cb947bb9a8d9cfb5e409fbeb9efa48e6",
  "salt_hex": "bda4e53c99943a77886e708bb769a99f9254c7c92a346e94760eff1d76b9ef6b",
  "nonce_hex": "d25d74c973ce3c4aab3c254c",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000901|2027-01-07T00:00:00Z|b15eac6e9261f43874cce5556d300134cb947bb9a8d9cfb5e409fbeb9efa48e6",
  "ciphertext_b64": "VXdy0eD5MT2rew5u6/FIGbvIsNqGCvEcA3AbzIbQEGF22CmttPNZ5a1AkEr4qE1a3C+pRIDPl7TzNxrudsACKuzEGQm50d0Fv/kjFt3jJmfKZqbEBOU7ZzKOZ4CDE5MD+4K9Eu0rr3coIfcMGlc4d63IUiGPVPwc2Tv9eF8dFWw6iBrsSl/gEoQFr7hAbcmHK3dV2DFX1olS0v/d7jUlFkcMghZVh7FMAQcTmIKW42O4M30gfAfdExHsaCk/G/4HeDKlT8j6vGqIqE7ymZ033tRHEcFmAzv0ptfzJc7xQ7mnodYStlbs9SBDGSctKnCkh/9PU+62B13WYYZgJYKJnPhtsOwryNG1lqu06yR7IUHvaFQC2q5r2HxdGFuGi81xcf/lyQiRnKWdGcYo950QTmZ+zqeLF/DRjmeFU+zdpEPU78SUJwzf+8U3JdFxJ+vUbazyFFK4VZYKpzIYJzLAml9VrBKELo/vDamBVr++vCbUCE9RrluEEERoejyMtQ48J0QPeWXZTf558Q4u9nrQHpiZokFPW0nr6vk/weVoQN/0HsObch2tzARhe2KW+HqNhneHi67738omcfFesMuYzjIj/55Qeq4i+7kBYjbYco/1GOhSNVRkhZCBVlR0nmkG5FNljarPjhEd+QmyGoKVBuRN4UElFNBRHu7QsOVGnj66s1S7sUGbOsfvLQ1/Pyk9gKaERUiQky7HIMfKEr6N4d07EzANOXziqmpJFZjF/EN/ITXkD6YA1QAgWTashuREKIa6j/LuuTYreZRbey6oB5dht3xjURjc+nTAt4TMI+I0Dgff/cmztcs+FxZVJDoZaNT0gKE3VOEjYjxcB4JXipKjYo8HPr++xifrRErqaLgk7Mq3SEWdwtLUKjDYhqYsZwUys8XLo54nu+zbMWjhZoz5TX/bdGzUt64MLYjSL84XibWstUjO1AtFzIoMliSSEt+5b4RRiIVJGwvIT+KFLKekEwRQ3VoJ2SjmtPJF5JRbC5e0IhHqxVFgJs8/xqIAlgaA8gLgAEJX7dr9XJGrMCeGTIDuo0Mivcbxbu/MdiZvx3pzS5VPsSogRfiyIdKvQ1Zne+dRf39nW42d9BWzflOosBEqClZBoVAPG1BBLD3vG9dGUkCgXcUEPn6+JHT2B2AHU3+CETifzqrhqLkE7iuxcLPiAs3RM+zjk8qf7mhWFLoYqqT2RlvIXCmChjkXHBwC3x6upoy9dND7ls6RaOjio6bPGgQkLUpENGnhrdMMtOoVSI3CTrcKcfp1Mfi72+nP7foI4mkfeg4pf47nv91clty+EGCRKJPsgdtkwrhCkg9nS51Bija7oXjXqk+6ryBxHjh/rC1v6Fk+oFwtovE62hil9x+X5RF+ib4EnvCY+R4POQ/cJ5hxJD3v92s1uvdxarT0DbR8hKiZvJzfsxk2sTqxm4SN2GzsIJYjq5Ig6EZDeWnJRJCoaQUegfHdkoYGVxwDyIA/hiQd6TUcdRQSeCAkG2+3rDUMdRp+12/aaJYMg2q4yjZCorDLfXBc8+q5Nrsk2qpNvr+FhBVdnZf/2WlLTZ1Tjc9On8NrjUjUo0UKQQ6AFsoI+DjHBJJbKRFYhNhF4/dbqEgsYAuLoJKlf6udwKoqXg8D+8axF73kSqzW7YpKfg5a2Ck87sB7g9DyiVS6J4M2ytGRW/0jhTP7XhffY1nRxCLxNe9fmhzNZlRYQcjDeCmE4oTp39f7G+CTErvN+MgJpB1zZDnoz8PXSrejfkI2Oh1A4FF5jzpA7XXW89nTrHnzYTYw9LERtAI77SbgdZDiF2pyq1AkFDZjU/70bhsBh7pUyVqDBgXmSVZMxKUA2gKse/oalR58lhgFTMYce573ZQHWUmgkvKeCYQ/Xp0PVgMnPBAEod5lamfizwkHASzGosKbrqBsuhsRL2Ht5BnOpti4rE8L4G7/w8Qb0kPIA7bY2+eha32oXm3Z0pyUP/tWEt5lZ0/uLZLy/TNeJN7nZR4AILqWJehtCC2G7wcXFXoRZzeRDwtqEfJOLx7q5J7vRnXBUX6n8xLJd+WijMa3CK3BdFw1VpKIt8FgNaWdvjx5DxwoZtIOsagUOqX6KJPTEUAlq5IRDB9qfbGcWZOqmGMOUnah0GB013J5IZ4CgM0uRSdaup03mXVqD3aEjiqbfsqjjZ50S67OLXKr6Oq9d05+E3ntiYJMxQZyR2qCaEaiDPHnSsa1erDQCtnKL41Zk+mIWwuXySE6sJSDfTJ8aLciA7knB5Lw8qOjFqsneibaSiUMvA8PDgQLHWbNtEA8gEujvrwpg0XBrPVgTDSUQOGlJ/7SgkDPtl+ZvMETo7bRMujmM4zo/YGssc6oKG6ZhAoFQhmubnKA1G2M6v1t0WwsH0mzET+UHsjnsr0Nu83XVF5op/5H7vu1qRSbdC3t5Hm68okGafjyIX4DxBkPkDB6iQoPM2TVWkuJBw4oRC+CIqJ0zMuhrmqC76jeCLTTmhZ0xTa1pQygA/HM1edA8dvGAFTYvXQpfza8h83fplAQQZzNUjyYVZdlkJeu/j8ouE+LAPxH0Ca+/xZqqshIV8TrmzFsYZHQ271SH+Fc3ing15PdwlimwEvfV35IhOv+Ofp5dq8QCraV9vixPya+KIUcZWeY40YNl0ZPFRhMHZMAVl+h3KH36K2xhYjYPqq0swHWKH5T3omcPUxsGvrXP+AHHqy9caHTLRdU7WvceFLJE62jNcNxGxDlNqihCy6Ncii8r4gS8ALbbF80SZMZDxtffH14Rxr9TXhXsrC7X4A8CbvTWY+1l7FhhWF11mkXVGWeGe/7vAkaQPNmYxX+3B/M4bW3MlWuwpBwkngUuYcOVe8juMzfepuXESPhlxLV6miTF0iPqO+anKBzMkP6p2U47uwbw9hApvAddP0qdhGlsL4ddhFMzMMJxQKPkCd9JGtW3KXSiXmeyCtQ1nJ5xk1FjKrh2v0awnqT/9ot2Vuv73nrzKJE/2YULmdM9vWEkTLBFVhZBxa9DvtQF8rOIKljT7bX2I+mPOid4F/yWOdJG55Vj4rrMPZu72glYjHraiQSim62Zo3CYcFh0YHe67TxWPnFwtwgSLHu/m51Z+kf1qw3OtBHiZsyo9Nl/RRwPNw3D66Nlgj6AwCMXz24py8QNse967qNYratYZf6KXkxY+/Pp/Xp3tnJ6LNMvSzSHll7S6F5n3I043Q/qKjigjNxOsGqmI1mrj4ly+SE8zPwDTBHF4SvGcin3LW19oONYwHMeMmNQfIHACSQzZwUV0aqed94yf2hGtuuQcmvI0AssQgak/jLOmgJ7ApN292t1AJte+BXpvlHT1XHM9cdvsJi2h80M+ezFZoRJVBpFGpYgDyCSh1qr64tO34xO51E4GHk0OhaO2T5jG/obKuFoZh9+Spde+lBLlLk1wleSWvGMRq2JwTuZSsQ9lrkXfYq25n3usLVvSvrAXalWVJJeYzfRPfUTXh13AlIWT+Fu17KfjAhrPCPuPu2XjQ=="
}
```

## How to Verify & Unlock After 2027-01-07

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000901 --key-hex <256-hex-char-POWM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id POWM-2026 --key-hex <256-hex-char-POWM-2026-key> --write
```

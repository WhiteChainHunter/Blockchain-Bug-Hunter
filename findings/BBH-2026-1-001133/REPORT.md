# [BBH-2026-1-001133] S1 High — Sealed (`BEAM-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `BeamMW/beam` (`master (BeamHashIII / BVM)`, commit `86a60bd5a2`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-001133` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [BeamMW/beam](https://github.com/BeamMW/beam) |
| **Pinned Commit** | `86a60bd5a2d388e28b00379dc98e68994d78961c` (`master (BeamHashIII / BVM)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:26Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BEAM-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `7d4b5b805eeb5e19db9247b8b73c84e4a589536c3f99e66c2c5956d9ee7dbee2` |
| **Plaintext Size** | `5001` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-001133",
  "key_id": "BEAM-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "439823782b27a06f8e5477619935556bd08fbd0927c0918f59ad428e482fe11a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:26Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 5001,
  "plaintext_sha256": "7d4b5b805eeb5e19db9247b8b73c84e4a589536c3f99e66c2c5956d9ee7dbee2",
  "salt_hex": "ba73ed134707c7ea476329f371686e85db5dca323dfb7db06f59a5ebea555ce7",
  "nonce_hex": "750edb1d919e9b1bd564c9d2",
  "aad": "BBH-SEAL-v1|BBH-2026-1-001133|2027-01-25T00:00:00Z|7d4b5b805eeb5e19db9247b8b73c84e4a589536c3f99e66c2c5956d9ee7dbee2",
  "ciphertext_b64": "tCtqJH+SJq07YTOtkZ0KRawmVTtN3JplggHm7F+93J+YGQ6KshtqXqMk4rz5CA/NI4tbcnwr0nwq3izAnb4CzOsQYHLz+k4RwZMvEx0tXAv838CCYbJGnsB4AKCsxuS+aKWdsmjpgDrCUGhRd1lDL3aFaGOCje8BXOiJTNVq+RH8gR/FUjyDrwjr9wVqwluoRN6kWgEHb5zGawCKIu9SM30wC042DDr9duwQGkFG5M16xk+ZZa1EgFKnU0HNXEao0wQTm9J+EZLT73pKBntaHalhwlA8l6ajVHBGYAHj4l8QqWRJAYL/K1COxX2ItxHA8KA9MIExFN32tgVuNbjNsB6eLa3zegqrU9M2D2oNvM3aoCBNKl5sqHtcGjwQVyyrRIT4bp3cDjwqbxCIdhZeUuBCoMIk0TwOU8hvrq9Cnp58lK8NPomfKB5NA/+g81esm28VVjW6hVMlxevwYS7IC/O3y8S2uXf//e19H8tNRpszsGId4FJ5UWSTucBndIQ6QHG3fd5soTKuby0VTNPqqG9V0GeWFz/ikRGYtj/hN7eU+R4oVp5J0bjr5utiwPTa+i+U4MZaQuZOkC1J0Iw+7nY/ii2tgMA87kJrw/ghlHNGiqID7aICN9yoCACVJjFD2MOPHGQHuvE0QVmAbEKhtcPigWapd1YnbTFQxvyYbn7LFza+JWJ2YltsgypA8iZTgEyqElXcNI19ZY1WJeK1LN0K/AHgjlK7Pz26gXvBXlbE+kIJz0BonxqIylam8A7JympkspN//9jNTwb8SyHm+KTchHRZmR97ZOZG57RPsgKt0KDunVkkmaJHPnTgAv2b6b3UkNjCGcpwEJD8roILLtaIBF/3eExphHc89VselgBrOHLF21kvjruKbyBQOSSbuKBNbnm28cYDt8AdD3ZJN3GJWdF5HXtmladU2oaTDSkuKAN7t2AFwV+EbsDdYxWdvi5MNzvf5cSK8mRJPqf6A0d7ngyvnkeKPTEPOUdvGuA3ItysNLDFlrHoLrn7IKlNVOhb7JHCdiSFPSD1nauYBC+3Ihfva0/YRTPLXcPk4YmanbAJSpRb8yJwVMpPgyLaDUiRkIWSEv6bBurGKSN/9stJYmS5yr5e9vUbTCiWM2lAo9ONUQ7mYp3GMFJnWJaNzcKbdJy24/eeoKUJDQDkQFeUWTOiVdeiL1Zn0jAm1+MHKrWszeDd8TL4C0I/H3MFcbUJc+5P+D8+MQnqpuie015Qo6Zxt2Vd14fozaYKZhbY8g19kAvfuEB4rPLFXWNsdAlyQV/VB27APniptGqAULhRG0Lml+J8RM3jWi3SdUReAi+nkf19/Ndugf86NB3ie3bnFKGQW1k592pghrH6puEOriIx3T/roGOU6TPL/QJwopdK/SonJX4UDJDR78GZf6jAL5ub+lkh8MYMqD3cG27zad7Ru7jR/NfyQYWkPxQ335Cl6DywNdZyWigcbEypiUmQDz4raxQJn4XQwnybJnDXlzV+59hUeacudkvc1eMt14GazNrwLCxfqqdWuBjfJgTVfpQkAA+s879/Q9so/9HOyjmpG+qa0bNuTP2K91oXNsEPDcvRspGDdTcan+PqZ3YCOPLwBRQfSAFNB0/jZw1csNuf1z1i6Epyv0QKMSaVi5F7HkeJEYQ/+8vIj6ZvOHIug4Z9/AxX2QSJjMDtLrmWU3Ai8w1aL+5ad1tdzGKglJ1XwnYdwcbZiN9pAOCxBINzMl8j77kpgOE4wpgmZyGbHIEZc/Zi+CtLaZ5I9QrMzAk0ff8wrV23YchKuF4BVHwhvsSQRfY67s71DqZfMqJPGCh1L8JWh8a46c9C0YJG9bT/WritC+mtPU1/t9BDPhzPRc1ujca78nNv9oOQUNmwnw3OiyLK8/9pJARA0CGi6Aq5NkOx6h2WdGlkJrUOSs+WmaLpdCE//LMv2M5J/PQyjNMK17J2urBSLQlB0Ze+zMgfu/VTVShpMuoRYIvHp01+F58NITuhItakJMA9n8bC/0XJxXxOqrfm7xwIRFFa+ty4xQ0nV4vtLNm8aLE4FwIOM+DoX2lC5rFEQWI64Xv0g5WVO+12QJB/lvUfWG4Wz6l2qK3MS3A8L33OO/E+73nWig3jRqCEGld1Lt7QVRx7wn1RkXC+HhKyKaWfS2+3MXdfk/iR3D72o0+9WEHAmkDpc8f41X+e4/EACl4yDHnF1wYZigQoUJTUcz+VT0m5egWdRU0nWX/aNOy8oTAwm2vbdePOz7aUASUdinRHdPOt01XXmV8UqmAf8UMKbxIUp8YXlkwsCDFldyZQ/bEPT3LCJRT7+s1MJRMl6PY9zoGJOmh2p1UHXOVMOYlsU24flusqmUtWNtnaLflPUHHnLagMPoVN25jrmBMVo5c6rqPWat7WdudwhSXxEnZFfXHQ4SWcAB5crlAoe3B52XnDhBTg5zQzHQlSnxcGXlC7eqenVljpfUEX1aiQhmHSH/teVHvOv5LjKZvnyHxPNcOds2Nrqr4QxaZtKyE5fYTXo5s4zJ8c2B1+yGIrjs4KBfo6JZYnR31XuW4txRkM5QihOk6n+Lg9uJmJ3lF75bJ3+cxVhQc+FDndouD3lnngGwHNFZWaSIzJ7CSLIIcrqFeqn4g78JYUi9KfpaJv+74Jo8DSYS8gXU6TECqSgq/aMhVQrkSKn+yM/CJZ5fxLNFoB1lQQ1rOYx5yAbG8vCHaUlNv/GckYUBm6SqGOhxh+4Pl/DUtg0bw1u34hJ1ZwLZ4zRzEBBeTy2PcKp8AlfRUHVO6yIbnje7UIapoZdQU47ds8LNUwkJpnKY2PigCIfMXlmE6e5IhVBRaNXQTwLOITHnKltdlxkLWmq7IKtzGtAE9xTvd6kaqMRxrffLGGWhHz4V4KuXxWdY4OEEUFN891z3IilKOaAA5EpJd1RzlrXATqt9v2ip1z98t4a3lbIIo0nIxqYRz6VUHoNC4d9kLgP9Ky7lNnXUJYk94kppqJDZdLYJ/r/SnJ8OVFNC9rN+x2dM5EUBE8z+ABce1r3TOYUyql2jSzwGZOArahUSh8P4yAsuMzibppYtdIEbA+XANf0gm4eZo1s+Mqm35il8jIs0etDCAf9XukWKhtT/BlJY4ah9W+AziO8d2zcLI5qtyvDHkJ/cDSHi8P5uy0uUg90rPEpmip87kdiL0Z4PlPtrnOkgWyx37oDwdZsjrShFsZCksUlXCL+EpTg8oRgdOiLCya5GTDW9Y7huOXKR69Igwhiwl+PAlisMbyeBmbJ3NWUrXdyffJWYhIACZRLI/CAFr2dQpTMLjJ0eAqKMuAtwFQN9lLYoUR/kAkAX5sBjEHqyYFOs4A99ri/OvJeszodaX1bO9xRW6Jq0VWWLkKAoa+EvhFIDjxFVEf/WEw/OjMzoAhLFyVrsxY+vYQ7Zyu37/yd5iZUbTIRnN6uNUcTIypvTNr9QUYmP6We63d9QBoid8CUEoHWltiaeWK2AQssbk3TGH6LkaG88e0eKGBf5sDNYDXZkB4+IwHDUx4fo4LIib9bwwd4uXNaNIUpNdOgpq0m+WSFL2wDBUQtAb48GHwOjzB7GlrWV9j7nc9eyJGMVOyei3LzBjFzOEx88L4b54wsL9+zA2mDBtq9bfsP+qee5+4mZH+HdBoLgzdfl0NIybUYHCgARhFQL3qM+0rR/AAOAjrycwCL1JiiyAWtzYbAdUaMm1dEYzHiqEbjVJrmw/UAI52lbglAT5/T4i7EGDQksrf/yTFZzypf69XxgiSyYsv2OC5qN5OpnR9BsxcjyMId7tzseY078YmbPYfIEtukkqpL5GyZ1qp3t0Pa+IEB7HhL0t+0BEa3E441M+sDi3vCs0muKflY30RKzs+GanDMBcTF16Uxws9z3qS3HJTzkxK0QwaV17AQ8WB5OE98CdQjNj5NNsSpve9+rAipPhPw6M8uUdLh7YpXdKp3QCf2VlE8hM+6tR7ObuDKOxDLChvTCcAJhgJYloAaNYVUElAjna3usGOhflfrQJAjgM03GQO6JwV4Ksxfgcde1cXIxfyMwUQbJzjS/w1mruvhcLpnHS+ESrETRzpNqulOIW470RiBaHOiIUmP9uD+5LyKundXTWdZlPF54tejBfK4a/sznHy2eSqLTkfc4nzxMiax9jdysB6TqN6zHPLb7bndYq7Fl/IPKHsj27NdEBCCICXc4p6xI0tct1QPmyk6oxfwkKwqbmKtxL6lcC2+ExTnVryHjqbpsnsPnLbXTH6yVRFGtx7rp8aYRZI5D6dhDET/yv9KdlOT1YJeszfa4W4g6JCZ7K0rMbX3qOng1+E1CN3AyMeQIpF/WaHzqm0AkNjtIbUjQ0Tgh8GAtZOqP0pr60qr18ZFf2hJ1hcC9HBTWA2+uGrXDcyz27pTK5B+4LclPy0iKlDPOgdiMp3aGusIVqksji39hOuoVFO/CcQrIVw/Rns6Ekq1qphgKtR/zfdlT3bfoxPhOa6Mi2Wz8/3Cp66fWhtZjkbYGLkWG2Dyrg9FN8kzvDBzhEuxfFEEI2hapNmZczZ9ueaV6Q7VKzn6R8ZJOS/9d5FpcjjYMLo+Zl8+y68W20pidKnwVTbC2yHIt4CRKNKq/h6wrowDis86PQ0nX0esKVg6Vt/l/e76KNNuahnNDxFqXXD3lp6bLBNjWIePC9DLJNQolxbFkcB6El0wclAMFeDc2qGjF2ZrxMrzGzHWSPycrIIt0H2kSnaY45fO6oLAF+XZfg35TfR4V5SpAW7U4D3H8ZnpeH879xhAgbVPGFdTSvM1zRvDaAl/8JrIEWgeJ0e4Og40C+p5mlDRUY4HcQHVYLNLu9p7qqdjx5bAgsUzR6sJhj5U8HDRDTXnml+e9QoTSSfGoyIGnU1zVO0Q++u+tba27npSgQ0yppXTk+ixs8CA6tmZoOxlwhAP+zrcbpVIMgcdaHsCr5X2bNZ+q5oViVByleK+p4qjbVCQ6fsrDIQAxUt8QE9tuthTM4nHuU1N5tzb05LcF/DE7tuTvoal2IH93fEhnRNhWypt4u7BDTlFDQurLiJld1BFP+6RWAeLsSXdBq1f8NuUZS9slCBv++cAtGI1IXjMzatg/T1MC5vPdyXDy8o9g53wjwEvw6Tp7okkwfBK5E8FRK38t0EF4GfefRhCGxGycwLu4aHOzPps4F0+WZgazUJ3SepvT7fBa1G6swPtZExsQODUvctEuJNEdIp9+BggVw/yxT+952vIC+Kh7ycZ77hmN+LMhrRbPiJ7efpfyJ9V4OnyWk9GaIkG7mYHgiZz5K8K41ogn/+wZt0iRrRVBz1G6Ty40hraKezRIgwxQ+lzFYEPxbWU0s9yb8BmX2q45B7zvc5F2gNSV3VAcgOa9aKS8vHAxyUyfTrnudpBauXMjWNdg5u0RP2gsvJeK7DzZOh3TAvrPrM/bpVfUZxslE59CnMJtfNarqjIbimpOlH+Pv+3Xu285c8KyiBllgd5qr4LINLT+/dQ2kFfFvJk769B1sHcxrIJA8fri9guuuPpOw2xiUGlRgRujUdgYtqpzHhebT0AhGhsyomhTYWtmPe5KIfWhyWL5kzgWHOqgVOWnsh3i8IuT+CK8usWbYdGeR80RkPHXOhfkjkIHxuD/K8nooWEHoyHbgw72xH6xI4zYJiWxcCoJNg6WyoiawcjrZvRU8W42GPZCKwl3Y1HtICMKonr02GmeOxHfsirrPP3PCwvjjFUSXgdAbI6OuEJ7R01wJlQT1YEqSjy81PU4/nMwqQP51PVOHxrI5+YywPaNcWGh2wlP/SasOjmNc+LRKnk3Ds6v63q2AkjBaMEXC6H6zjP4fMyscDNhrjR/BCNPoBaNjjZAWfgYf1xIrazsQ5iUlJafNwq/VXS7q79iwWYe6d6ae7a1tmzKLJFJaaHk9x4yrstNuXrDxo7zAZ8CtDs7xO7BsnutKTv0k9kzm0vm0KetcjPKe/VlAFMsOlfkFhfMNLdl2zlK+G7l+mm3TK+WoLjrwqRSD6lS7EY0YOO8o9oPVwS4vROXtQzbVrWRfXTKPHWSBRGxYS64weLcYmBaaeWx82lueliND3r6KwRDG1OtaM2B/DZfeeQJVa4aJhqb9o2wbM/U7c6Ig0e+tnJfq5zS2bD2KBWkAj8n9Eqeoqth3vljGXCH98ZrCoyVGOufbcSWxtW2EaIxbcdm5BCMxZ0MIaPR0BmEB+lKRbXSC1v77ERNMpL8tBqjMld7qa7w72k3YPRqQkfZYTXe1RFgr9yxLwM7FKz0fzB2XEt20q+ORw1K8D7HH3k99BVUZYtGBGZyraCZ0u+xGAjkmMEzOagMc3eVsFbclBx5sJOc8Rvp8FRH8oE8Nfmm3KiRSJ4+1ECcY97pin/NB776FyKHoftLja9FO5EIhhgmQfyanc9hfgmgdRPdrTlLK6nqKjQ9p9TSVrMDA2cyHdE9h0FcC8iAEiIha72JvrZ0NwXSTdQtyRJCv0KaiG8tPzik+bJGcpDjO7K6nc1C6jpl+wapUoEaTsE20Fo2PUvQWMWPcQKoclfOZnsNuVzqshFVf38x/KJzLV5kN0A8kwDAV5+YcpSDi6wuRix6tQZ8VIOZbiREBDe4elviOPv9Zz4rc6tqNv4RuypUmAFfnq7up6TNTY5mPHGauFbqI/MqqYdmcB2L3noQm2yK6edNaoNrO6i0WVn0mpj7Bp01T7IW5kCqO+Eg=="
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-001133 --key-hex <256-hex-char-BEAM-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BEAM-2026 --key-hex <256-hex-char-BEAM-2026-key> --write
```

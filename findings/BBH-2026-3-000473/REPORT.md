# [BBH-2026-3-000473] S3 Low — Sealed (`CFX-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S3 (Low)** finding for `Conflux-Chain/conflux-rust` (`v3.2.0+`, commit `642b974a6d`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000473` |
| **Severity** | `S3` — **Low** |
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
| **Plaintext Commitment (`SHA-256`)** | `399a2b089e276547824635cc0d8017d4cd8780b8e5826920130d8dce357529f4` |
| **Plaintext Size** | `2863` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-3-000473",
  "key_id": "CFX-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "215a90dfd24cfc3d4715837b2c5dbf328b0dae43868b8f693f1b46e79b1bb51d",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2863,
  "plaintext_sha256": "399a2b089e276547824635cc0d8017d4cd8780b8e5826920130d8dce357529f4",
  "salt_hex": "fd58c5d72e1c91e8e6aa5fc9a4994e99bed1c36bf120691bcab0cb497ff2894b",
  "nonce_hex": "e34d94f11a08f54fa28c0639",
  "aad": "BBH-SEAL-v1|BBH-2026-3-000473|2027-06-23T00:00:00Z|399a2b089e276547824635cc0d8017d4cd8780b8e5826920130d8dce357529f4",
  "ciphertext_b64": "O4v0ZDUgpoECTk+TQzYumVg26zDN7v4vhYVvVfEOJsW66wq6XE8wjRI/BEG8bDUrvHfOmvZHJN+BFEoassjVTemL+GblDdqjrDNsQsVI0NQU55NFVgjS+Y6LZUerMTxItwQFiQKCU8P79bSO1/SgHOCxe0sAI97Ru4ZKfyij2F676vvtnIN9UjcPXPci0qU3bYz6Ah/qt6gz0FekZP6twa1vVnGiGb0fmElSNaj622pVePOshpp/EaZXQzdWDA1Z6PPhgWB1aS5BY5b6ino9KtuptiXX617XMfHocF0PkUht5wRZJ34oo6aAjNMjbOPpZPOSwPyhr0ZD0iRLxsTf7KHNnw27fTJQK0quPdjeskFRXhlSN+U34yJI52ad7+P3r6QlrfUx9MYQuNMrfkpbnldrUXi1nBiy/GpAZk9HNYYfyWy+WcpV++28tKVY8Jwo6+OyA+36pPhWLRgWHR8uTagVQH4gLdDTVQLAWeNPgaOdn4u2SRUdrgOc/GbdsyvP1r+UbmrI9oIclLhP1Y6Ky7GxBRjFzWTyxi5PTwG2btZieKmYJO5mAOLjDwDpESz+Id1J2Nl+JitwDQdi2hLyWCXAKxb0krYh00iPX7iqFqRXbqciGCtippaAZdHNXY8DJcgZDFMWs2VbgOkzvXbmLMQNGVYJy3R8IdnJmgkIpfX/C/Vqa5cY1OBOd8AEA2oKYZ60xFNfm1hj6k6v2JcmvWoXXuS9btYXu19XZNE8q6700AVCFUhfGhALhqEZVdoPaLng7HjMvJ5Spjd8lFvZPSLZBkUmkAPCK2MQwB/m1aP8sQhEo2fvNUOx2XuJqLgEYW9MgpZblS16mA0VHtlAgCiYmhm9V3lpDLJ/KRIIILz2NA+EzdcBBS1KfxpN74vk7jR8DPM8lqyYxiuqDYq0ZipTIFbzwJ/ZK9JrobrgaWVcdUJM0+u7r/srTEBmYxHAGixl78APSqMpSsMQhjV9OwIgV78WTbD4Q3H+DGBzpfKWTV+0knjFMMAub/gN5aCyQ6mhsuUAxAvXcICXzZfHftwGsOee7O98P8e7zuU0wARGV54BCIrAQBg+rNwZOBR/sxOlBBHtHDZbhwAgQIhsuASv2HAIGA2G+45TkeIbLIJNinfISdN2wq41dWZFUK80uhN27gTMpxt0B3y/EPSiv9v+I319NzhhyCXxaj8CVfq2TXNI4hynALdlD62IdZduxqxr/o10Tzzn0lYO6FIfDQobqcq2sw2yjlrM7CO6TszKgFWs3VIXlX7A7NvvFje7zq6yVGP8zyhCrXHFAJ+uTt6e2NQnF7Y/IJ5g8xooMFqZIqhGIVFY4F9VAn2fdLgFYNZlf2RZRZm85HpexU4H3iSG2ubXpFClfcNAZMCcueF2wGD6Qd+BTifbT5JZmZQXHWfkooFWkZjNXxgwP9LB8XeIumZM1zT5ZoIV2dO2ukzxaxdvwelNnj3AX5nysA9meZcZVDm6xOwzl24EI140a/MCIhbvdUbdyygaIAJwHvinltxby9l5y4ULQL4AK7isd8/GCDbom8TLk3175mspx4C0bQbcFs1bSGW3xrYrKJWD7t2292XdsZZDj4CnCEIUVRwiUyx2aQPE1AcjaGHlvKO5IgtgCvcFQvXzoS2DTsHF+gEx8Huat+a55e5ofSkSuWaQHStGE6h3NkamzEF/cxjmXJIWjI1NOwaIXUlHAOZBRMTinw11eYDH/oQxCNY6WmlDIy1MzZurmqmTOX3OpD925K5lY4zQVddH1joxvzPqWvD86BTIfnEnz5xyiK9nhIz9wq8TdCYd2KhOVmtp4Xl30CdPVo/aIgDNts3pYfG4lYmGzldtZjJ4C3UI+pMSaIHIwz3/d/dWgVynQYb3cJMfjF/qxAEAHzKJ/5rqrWrVWSsvKekWjRFYCLHgHklQyq5ymfRfC5h0AlKmn2Ui06AlZfjaUY8+dk1B/aJXczjwxsH1V7ls0wLnGGqwyhl/3cqYmIVNjA30obyuUFdNACEWehmcXLtOL/lZZJmcD32QbSlLy+QX2V8pxVVRHpEm/gz0ON9Ey4eR2OotrmujjCRTDLV6s6kHQM1uPwWph+Exx9hnIS89uf23LRdKeFoijT7ypTpiYOGKqkpzs4E76tDfzLpLF1tnfUjG3AVOOWh2pH3DgAPi0g4ZNHtC81Q6tfDbVNpQPzlHdBm446IK+nEVK4Q6OJoye1Anso2VKXa3EaAWDdAkle5UhzLfXt+7/PqwMg85mA2YfBErWGOz4mgjMb9fazKRnc3q9GPD9jXMN8BhM4u/ssATVtSU9B/68eFsmBw9zHuBNGsyInu5wOtgBzsdlb5FwuxrM76bk5LjLdks1/W4TGhisehPgYJsNlSh+SK5pq3ro6bdwstDuLJqr0UHDaTC9Tm9XFoApD3+B+Bacno73bwhInLakXz3YdNNdbWawYcNW/k0DmY+riGMXbAvnp41vZqag1XRd33e8GdnBCwjpuqw7Nh49m9HbuOlKIG5M3iPqigNKR/loeWkWfFjI4+JcG2pizQvjakDF9Owc35w5xTp8R7dILJc+p22v6aEXCjTyzZQiSvdQqjjW05gK2MQ6XI2E+vGrYAn8wlpo+P1pR8KWwJzaySmEfz/M6OOAW5JMVMaoUgtD2td3wRzRWgJhf9RsG17qW6PV/s5VaARFiXNCo/UjLgf8Gt+GnBVYjz519eQIjY028LHKV2wK1UemoHjVKGMKd01LAHrQ5NEFwATJ1WG1e0N6er/sGLsYMeomEksdH8P5coCXZghOvTyyY164nX1MeRVnA482Ro7HALKXkicenL+f4gNmEAGjxtNn/i1BVcnaVJLOFSLdjCt+2jE5zCSggtLOqWUm+931+ZcAefaZpDTV17kRidqLl1SYf6r9JimELg1gVZ4N4kf+LBbZYbSHWXYz9n8uNZHrR5fb5juJKeC0CN5fHZofKsAc+0htZHgNb5YCRdwf67Bg9dZpNE84llnqpX8S1Xz6Z5GLmlacZp3TYUZAoIHqLqyz5Ubp+xDOXBbEhv2234pW7DbJ+OJEgOCKdDLNwV4lPH3DNRjra2LTXzRs1xBdNs1l3x4NDdJP20d4ZMEAXcv3hEAa/fRIfisMSeokBW6Vj0hezCtzgRharPr+ELJfc6AqqhhWGtbm3edo/ISmNxNmn0bSipESes5DCe3W7p1bEWXUpwyS1oJaH2dr5LHASgff18IlGJ1YNDcku7QD5KdgVOtEUkLJj4ACgxrD5LSWiNL3T6xxk+HV5yUhR3xqNX5UgKAuXgcsUo6tENnVTyL4n/dqnY0rQzkps/7DOPb6Z87eW+PsvoXFdrguAS7Fc+7/yZbAhW0hftoSHWrzpok+Box9D1ZQxL1PKUoW4Jp/BqVd130dnc1FuxJyAAQBgvJcCZO3an7KG68Mn7ETk/rAe1DzvHgY6hBDdryhvJOpRmnPwCMnZSynbzh+fyROx8jFRJOBhXIy70iIX/ic/UGdLh7664E0Zb1xt2nlnkGFob3aYJ8tuqc67EZKp2ODlkBmAuktFnGK6Scnp91aD/LY0dRaSecT5cwSjqrWJtkg4jr8kJPXtwfecqBSaNEIwAcjXizgf5naodiOkC2r3iBdVWyjWmnnpCXD3LtgrUp+0SvTscO7xeT49P9xxLqb2hPFa8Q6W5OEVq1gfFP/l+tMAPJnMYHjBcj63xbD3pKBXOCWRBxzXECp10TKcmCTRHKY6vfEkfVKajSj9MNwg/7eEO5j+Y6MHIawXcZMsPJdL2b6/I34iG/wk6mUgkRa955bN64c04UbXVbVLIN7gJfZOOLDyFHLMyoIV/otEPjv4VdJEwBM2I="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-3-000473 --key-hex <256-hex-char-CFX-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id CFX-2026 --key-hex <256-hex-char-CFX-2026-key> --write
```

# [BBH-2026-0-000017] Encrypted Security Advisory (`NEP-2026` · 7-Day Disclosure Window)

> **Time-Locked Transparent Disclosure**: This verified **S0 (Critical)** finding has been privately submitted to upstream maintainers with a **7-day coordinated disclosure window** (unlockable on or after **2026-12-29**). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`NEP-2026`) with a verifiable SHA-256 plaintext commitment. Once the 7-day window elapses (or upstream releases a patch), releasing the key transparently unlocks the exact original advisory committed on 2026-12-22.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000017` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | Embargoed |
| **Mainnet Reachable** | Yes |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | **7 days** (Sealed `2026-12-22T03:08:26Z` → Unlockable `2026-12-29`) |
| **Current Status** | `reported_private` |
| **Upstream Advisory** | [`GHSA-8vgc-xcm3-77pv`](https://github.com/Neptune-Crypto/neptune-core/security/advisories/GHSA-8vgc-xcm3-77pv) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `NEP-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `530a3d786a87fb4140cc872baf3235ce79e036a3ed931958d730f8810a6cdf00` |
| **Plaintext Size** | `5118` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000017",
  "key_id": "NEP-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "430749063cbfdf5e8af032f56590cdea9a92e6da47e5d2830331e6023c7522c2",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-22T03:08:26Z",
  "unlock_after": "2026-12-29T03:00:00Z",
  "disclosure_window_days": 7,
  "plaintext_bytes": 5118,
  "plaintext_sha256": "530a3d786a87fb4140cc872baf3235ce79e036a3ed931958d730f8810a6cdf00",
  "salt_hex": "ed37de2f0f2bcafa2c2661b61f276f0d8a716d1767e9cbd88b538c481a42bfa7",
  "nonce_hex": "78c5ce7e076a084ded822289",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000017|2026-12-29T03:00:00Z|530a3d786a87fb4140cc872baf3235ce79e036a3ed931958d730f8810a6cdf00",
  "ciphertext_b64": "HkjDiSogcRiWRwqgo5JT2QG/2CQp0sezGEnEEdQwe4CiK16t2B/jPASQxzgj6jlFLr+FjCZV+nNuKsQyV18hUU3CM29kZyDxOggQYj3bFWED25lpB/9RccyjSyw6B0v/D5HL2XaNh4XACnudtQOoUnwp8wIToAHaPBxyEgDwwQYATwieghrJuHwTTIG7vKzQnzC4bAa5JpCeiykrUqh91p8xKwOOMw5jgiQM1Qa46KDH9PtGmv371rrIzDaDTiMn8Rf0NlEhg9Cr4uA6IeBvCrrRRkABTzy2648bnOQu1UqrxxN5ZnCeigAAaxjXghuMDt+rKFvJVJSJ6p3o64y8JamFL7gxzWfAbC7Iebb0DNRPYT/2L7fEdgPQx5GeTHa2pNQq71uWgtI/s8krAZjWD0Zxc2eju6nLOqQOU55snY8CjAyxfMfzDo3s7MzP0y6M5ThceZD4tnxAXnuxDX3bsvPQzhgHTWwpZff19CVIBZDbovalbYl0odGavraJHQvBRUCLbdsv80pdMi41+b93P3Gpi+FD9Jct5KYkktl8846j5efEXhnI+5QEXoDd24FRVatvbBuJ/v+YWScLsu/qi4chU0EftqKEoDhaZUQWKqK3Y5GjDJQ4hCxLS3vou8O15h+Cq6Vw8rQhxrBIslqmWmEssa4hhX/lmY284KrOB6Q/ezKONXg05ZWBOB1yOj7JKoJdbc65/r6BFSYmrx/w5YiXR9n/VGgQTq0F/u/nnd+ozfLMPvpa6QQRHKwmfVw92Lo6ApT35J1gotFrqvhM+UukUQYyxB/gzPnhkSvAEVBv/sMWn7dB4HVph1KyCkbkS+Ad2TV4N0s74BeeOdkSEAZWbmSKMErIJs17GTg0lqTtYuSyra04NlGbQfDKa7upkpBCiUnaz+JbJl2oW8Csk/LAMgZWOIHyl+KT57TfRfkO+24d2rPjSRBFxc6P1aOp1BnLKay+h6fjV2MIsdXLk5+m1DNaTuEepfcNRAu46gUsyDUO7RO42jGU526wou1y1eaK9+0U2QR26hRQQyS0FOWGMccvRzwtp9jDduyMc7wiLq4W3KKKi1Gm7xCW5z10h6Hy1eWdtM+sBQkwSMBsYE1BVmSobpbkEixODp8lZbrRR1Cph84NY+h8VXSF3SR5J1TKu1NN2znVTuMrdLLoRV7L9WiVfz2Ya2cJRGswhvLLZr1+/yQ50J7hg/8s4akxBGJoRAzrBJvJT5PqxyIaJGU5zQw3cMuLd3rlBbZno3Dc74w9EI57OzA5vMsYQSNcJnZI6fayar2ED5oVF7/yWslIUaJJkTWkcCDkaOEJNjObIwysVzE+WOr+Yh2mtDPT9UtMoyaYO3Jhc14d/xg1sowHQbZgvl9WqVa619MHiu9+wj0DnNWZVB7b9usFxQKq3AfL1OthzauLctuOOPTjG9zSpcU5/roDoiE6rh/6Mi8Nr5jnN8sIITWvgfgcasV5odpk6y1BhLNBZ88zxo1h91PDHeRaDycy0CBrbi4GjbP8/s/k7JQdJ2cObafSdlrs+7BpmRo3zZKoCWkMhtGdjJfGp9tBRgNNUK5KjAGV/ou0qg1oeyYBXbqSV3cqgqF0AsweNgJCZXqhKpJPbeqgAdXznDwZDndv6m61XpEs1gok+0lZv6AHOV6NeZjVOzhpbvKrHjddytnumVkbi5mAIeD29QnkAX3gka1T6G9BOss0lAgBwKy+I2AW2VKHXOKP8zsqnODaS+GZ2lIKIm4YtZjfbzLubi50ZpJLauaAFbzBi1TziSw095nToQoEX8/75UahzV7MdnpjjnfABe7rPq/zOK1LXb7PUbEqwKLjG+Br4k+WiRMy0QsdJ8uh7+LV8QrKmLusLeO4ZGKHVsgHx5bPwPeYo+hKU5Y0QZKo+UhhKIJYtSSR7COKEMwUQtgoo8DlWDjHehjlumy2nZnBQ0cV0le3BsFFDde9DZ72xKCQJ/s+M3xi97VpYDDE+HabpJreqaGsF2QzJK1zUPkYqxkZBZvldzhjdRyVBbb6rWJ6W9caSwrd8FpYQ/pujXkF71asjKca+BVERTvL5nqkf5eIwAa54xyTMdD8FgcZLdJRBk8Sciw/qiCQb2W13gFPbtzOJfD4g5FhCjlletCyNg3Y+u5t6iOl+nQIrCW1JlT1qd80bqOUrkgm5KhpMPJu29K8H04XlMsxtZdfEmEtg6RT4TwxLX2I8GSS31PduPCeURKgD6itr2/JbVMK4YdgyTlRV5UoeSZNHmaw6y62Wg0YFj1t3+XXOYhyN0YPnHG+YyHP6blNgfJKszWmADmOhl2Hf3f4bDakn6pqN04nL2MGMg/SxuIrzB6USokQ/iIuEmxCD9f0RCLV2IkivMM1F/aM10QRVgrHdMijf/AJ9AqNkNET0rEFJQpfZHrCm4WDcc4xI7GuUle10sZaulYzvMqH6eak+IE6njHLIJmizkOlpg43ZUcF5LARdBRhiAcy/KA+THz+JQwHAcxHxWGvEoh3j6QqYbu9qrcm+27mkTmO18/CLrGvsZiouYnmBa6fnbWPeg61bIdar6TxL5okbZMff7jnE4sa4DEYVH5HZmL8roBthmHb/Eu7XozKohvHkS0ryzpuWHbeiiy6VlBOUJbSqvftEH6qYjJFEVQIIXXPw7UnP8RwZIc9phjhsetiXJMEW1X2p1uY+D7gSpu9mucWc1uRJvRF3z3QhizFqMOD3R/nC4ZtU7MoihhRW3EzrOhEVP+U81hQ46TLj2V5bmbQwBDbAeVsQxmNXbpu487NGuOehkBv2OVGxBiXoQdOneOfLZIuBw94PyA57S39sdUqSFeVbLvW72XMhEb9yPa3939l4/1X1LTiBdPXH2Uv9lXaD9zFOM2Hy09KRUViuC76oTNGNiYnTExbyxUAxFFLHG4PCwQF8AdIORcAiIeB2Ch8pXhhOKnT5PiSMNGPloD2gcGrHVUKgLgD3thZa7eisMRKjLWEH4a8s8lb/iWS9OzK8aqVGe/B+JYaSSp53bErKLET7E6bY/2RF1k1OX4rI5MwV7xJuSane2p5SDU0xMDPVXvdz9uOHIdA3pYovMOSwvK0WY0y3FVYVhVlT0E+luxQAJbTnU60KzN6CknQ0nO53IDp/rjezodKWttdBd46nWzs8eQwED4XntsHiEyvMecxcmK8h/M3jkpSyr+VG1Yw9kLCwfFH/R++5WrbkbXTEB+8PrQB/FIStJrndrj6i1k02j4l4z45PGbmNtbn/x9nv7bGOBJEbSuqb9Am8XXNzlEFh6lPNyqAbOxRyUEix/FQqr+w1aR27Ol8P4oiW/5pD15ywA1jIhYKtgLsNRkPD7Lx57nysJGB4kUdMhrXsweutZRgUUboUnMnC+ohww1iX472okTG4J1Fq94f9bFNE0pl/vBFTiyeO0Ef5Rt5MYB/bj0nbNv0jan2JOpptUpFzPkBJAjkBaiH359IJ1+l39/+vq6eYTlZ4bMrkovezs5snWANd/2u/IxnsUoQA0P+2NX29bVJMR4qHYiWlZwdvasKqR+/PMOXhDhTFmfy1K565TvppaNXyNm1YxYsD7YSQslI1/UapDe8IfKbVZtkdXZVvKAPeYbi6sUGgjxNEyIxMSZSCx/Oo7TeIL6s4WdXobn+xMCmaUxnId759kZbGxMXxT4tiIgAHcnZDVWWGyNxk7Y4Qzso/JJXqP9x7srlIntob2Hn40QetEpQKK4ubqmPfZAx+04etl1C+hgyv+AQFIPj9cOhE8EaWqa0maGd/1MThZxG7CYaIUu/LP3rIKhqFVWrsSsfL6xPhMDbZgYMBjlNmy9uRYjVPw3mDvy+awHvfs1bIOYPhpNEYmxfgapoUp4uOX98QIhmZZIIbcZhH3yXoceiSHUW6mdXi7JX1g6zGz5omOcA+DiRFa7u/4PhYLOyy7/BSBWB7WDgJn7BItiPO6LdkNXZ5bVemaLRxr0rPwCUAXsGlxZaqxuZ+XNl382gEXWe3B8mTq5uPZbgxZ8cPj6h4q1klFC1/rIwHldNRQj8YGuZlP5VtdsLCkMU3ureToCHyVRVHKmEFylCMCHfohG028R0Tg49zso0i6rTceO91OBlXu7+AfQei5TM4HC++l7rjCjwfzsyJLBAPID/0G6fJpEv3fCd8OMKzpKEqJMQZ8KdjDaobZmqWJNRX/gf0hKO9AYUZCc+6TMSt77WoEGSsrbSkvSOq2kZcjmXqAfxZxbrLTIodQ9wgay0HkOH1jK7BddjtRzXkK/RX5fJLVJVCOpENpqzRiRj0HH+3wnrUHfJ4nb8Wxw6hw8W/I0Ab8nmMs6e+IkWuF3UiUGn4YtI/Mu3E+hC61BiHMRxnxzkkvYo3/s97n+7bsXEc/90hwiw6AGRPj3PitZ8oU96VVwACzji2qyCIG5AqDu7Q4ipVE4C63bn/nzftETKgU+qdWmhv12JD3nfPjMEMVvQXnVqvS8V89NFfdGMEEENxusNHf7ROU7hYk/bjz8y4rLUELndNBrgd/cUJTH/g7MsoBDhhyRa2p0ZQksB0oNtKA8G3KMzDYC0eX7CFkXqr2XFrme70M8GRFkzD8CGKBRVbCFunYg3sRASQn0Qfg8kGtH6HRzaicLQ3Obe08xvYykudDWSHh1j6pI/edd9FC4WlNuv8CsVkD2OiIDJliVj+JViO1hAJZd+lpm4rqnVSpdZJ3S9UAsF/RbdqbQBvW2oEkFycWv70XwEzUMWG28XUIbWqx4xoPMiTmJYGJeJ2x82K7B9rCTxK4ypcDUyyCcAaMyaxLMw3SHb2moDItsb7l6CiCOSrBxQHh0JcyqwMs/Z5EAK7zcMDY+J9G0npui1YFJ4BR7MoVZgPyN4zgvpfghkj1UQ7BAbtNt+h8NO5rQ0rDl8hM4hhwE/YV7fo8Jb7bu2z3SPX2MKJO2UjLYO4Dmg/HXR/ISGYN8sWTmWGlcFZDrMz9I+WuHuYUzVi+05oLtBL008SPfWICrskTSUL1dhFQgwYbm0UWfMTVd33+AOAcA6L+hhnClAgpdHTgb+YpQ/i49l5V19Jijr3jFFCc/VTnH+4nW3Y5GugVUEU+qV0orJQI7j35FxKwkyZGKCxxF8KE1nebAtmm8jFdcQdChG7OVrgt20YfPMYqIhEcS8OgnKfIetVMfRWgJpIg9HwJ+RjZFBwWSe6uMJWp4DdU4pTv7vSkYCz5F0I6kwiwfe6yCdRFIMQgFYecIdfV3ewE2DOKdhHwwT4m52LTTUE4IVyYMk2wmQU1m4ldMdO5ClOTQ2ShbOmBqV6s8Vz4f4y+biUQOw23GZsIrVSvw3gBNsfMS6ps4c0CmMbyW8CAmrcdwXClKWmjvwMNwWUZ0dp68fUeLE27MgKh4r9k5hELIQz5aYC930CZ1kYpSmSVSdlrJ9FuuepsMiquq/uiD2TMH7CsRvxW+PL5A6SuCBrm7eFMMom8l30oKAu1hnxxHo+YxWG0kyBbHNMmHJKcx7omxlfDY/w0DISuwZT+SvxqTHJB08PFbc5y9vF6SimYCpMzwPdotD872WyV7TvUykkpBMIFYAuqkP+lSMMiqdLL1EJo1KrdS/Sl0ZUQKYx0oItFcH4923NEEHSCL/fv4alEH0fu2QH6UUalx0Dt2oJu5+Gv67eb6ycCc/TBdL/3Zb6/DlLEODjDa8tDtz5MxvNSBMtgy2/+KEy4Q8HIritHGysrUOhg29GRDkl3bfVfCjEJnGEoAi7wJHMeIleqLjjpBIAbKMGz7yTN/0WBxaTVs7DvtzMI8n0UGlrqoGMVMQjqeTPaSssp6JePsaPjnBcPXdpwKfewm9EzBwgg6kZW11fbhOo3OQTL/a9D+8FgWBe0QyCJPghXzkZUfZfMyd3AY9AmJY74bntOAX0M5XYMJ8B8cS0j4py1i5eNoA/0WEmoIA62+mGGJyHsAT6mWTeqJNbE1CZbuHWDTqBxreQRPyaKyX9LKbZESlp7G3ekQO67XMTcmLRzO3IkiKQoMyzHVXMdHXuVNEtT+zpAaHoo7VSSMMTq8aAcncRmN3+/TSchgbrC4veRp7UYDRiAQKsPQGbL5/sCrxuuxYQIG7utYqGb5L4Z0GrmQvkOmCsogqjYUjT1fE0JNwib++gxjZqtFzXtIpU6f2d5ZosNrGssWkCCDyJc7+yX1Gaar7NoFPpoLjCTuz9DhxA/ZBf6Z6fg74wY/zHOhJY8rgwDHSq+azxvTKMEmV/EWWWSx7YQXeYnrF8+cpfoeTkJOJ0ahbJQYK/0NcLSNpW3ZcbCWuhMA8Ry9EKk44cPX5AbexB1A/T0vcKm6FQDitkSWHpkY+J07UbQtIDbBXJd4YG89VXjX77477kWd1NKpkXel/siq/QdDdaC/3S5zfgxyaP3aAgKTSyuCbuFGY34JWE8ZEanniBuy6CcyraWwG+OM7++Ibn/Z5CpMoDPzWbAxi/krI8UZ6PAtg5oRKvK1mlfB+w60WUxONTyCBKCZ3cfUaNKN/jiZwFbcggEhG4C2EppScC9AOOwLrRCJmyAP5u9SUMff3FX3xztgqYGn/QeV4Dp6Q0b1+af6do1aGR3wInhu9zu44hgp9irdyCb+VScHf6VhQpLRFg6v5/1Ztm+rzn4smIAAizT1I53rlwaWhTTV4V/JLa7+moF0ghk+upjhmDdGyFloaD84IW19NY3vh3SjHWO+KmIJp2+nR8CimlL+2sJ9XLOsmX3qu3jRBOTkMIRA+Op5A+GVV05zK84pxF4MOu02AldT2ekIbUYOhf9Q7WtgKcME2AoTGKpgeb4QugMb/ueEqH0tfPH0d0ZPbHAt/z9SUPAzx+F2yVpxXd6KaWbI9zevo/UKAUPCscO/4E9aZJ/f9QA=="
}
```

## How to Verify & Unlock After 2026-12-29

Once the 128-byte `NEP-2026` key is published (or held locally), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000017 --key-hex <256-hex-char-NEP-2026-key>

# Or unlock all NEP-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id NEP-2026 --key-hex <256-hex-char-NEP-2026-key> --write
```

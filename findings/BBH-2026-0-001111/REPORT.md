# [BBH-2026-0-001111] S0 Critical — Sealed (`QUAI-2026` · Embargo Until 2027-01-25)

> **Time-Locked Proof-of-Audit**: Verified **S0 (Critical)** finding for `dominant-strategies/go-quai` (`main (Soap / PoEM)`, commit `6561a9f89a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month (31-day) embargo until **2027-01-25** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-001111` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [dominant-strategies/go-quai](https://github.com/dominant-strategies/go-quai) |
| **Pinned Commit** | `6561a9f89a027fb5b76fbe75ecf48ffe93c8370d` (`main (Soap / PoEM)`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-25T14:18:19Z` -> Scheduled Unlock `2027-01-25`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting (Advisory ID withheld during embargo) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `QUAI-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `97d9defd3479c2f4d29d4989a9f3beb3a291faa195d6a4803fe87ca4950dd628` |
| **Plaintext Size** | `4796` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-001111",
  "key_id": "QUAI-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "2bf06f0650bf1263514862590910662d31c7b11fa2982c0a0f755996918063a7",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-25T14:18:19Z",
  "unlock_after": "2027-01-25T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 4796,
  "plaintext_sha256": "97d9defd3479c2f4d29d4989a9f3beb3a291faa195d6a4803fe87ca4950dd628",
  "salt_hex": "f9299d72d755f34f7568012eab4d0678c4abae3d03d7e3181d7e92cdd3d723ec",
  "nonce_hex": "c44fa4064f9e2554fe93c8c6",
  "aad": "BBH-SEAL-v1|BBH-2026-0-001111|2027-01-25T00:00:00Z|97d9defd3479c2f4d29d4989a9f3beb3a291faa195d6a4803fe87ca4950dd628",
  "ciphertext_b64": "AQd4V+P8MYXBYmQntvTffnMaGNPKawzq6rQZJA4qvpwdDGtD8p5Mlbbcg+06hZNzY0r5F2kwknkX2YM3/Esb6tCcWMKBDbIxYSneTiNuT1xxD9DZEXM7zSGFrHonnALNd29PHIPen1i+4aiNVH30ut2V1tE2aKq+rF8st9VTD51sxoPbOgo7TwE5uncPQmRlbA9BimUC+/dnwKtdP883f+KvM62MIOB1Wz+jqmC/bhosuuO4NzdIqER2TAQO3U/ZSnKO9Ppa5Lsa04p4OMHVm8b+8jasDkuvIphs7nBQJ28Tmi8A0s+EJDCVDZZ/McuML172FrmUdZuQV2isdhytAxYaD0GwHXu+xtTqybsXh69FLWWz3zpWNb9E+njClaXNLUOCQjyX8SMbN77vhTrqzaqF70y4SMipRTF5WayK4TiQVe1xdx6lxvLZ9j475L9uS6PzUMvi/vFiYvOSmv5l0ptaNrnVQIsB53oJ8rL9u7W8JGxedFGh4r4xSSZ+KL8ctuIQe7QY/0Rg4pkWM9odO/9zPMa2ILoIihporWLixRCnOXezlfS1h6jz32uLXnuZ02GNrrT8BCInE2Y0AO/0bxc/SVE3NuxtMQRKSJOOzG+eqhf/59roTwz12WOjPXvKCvo+YBoGcTa4wVAD0yuBX70W2Yb2BaTMwdf/SobG2vEF6izsrM/otf0Y2GeJfVk/nFrtJlPF/+0tvrDXVAvGBw1mJqfNhnnTyiefEkYvfq1CtQBx5vKXkJTxISMFGPvOkmhRT+yzZ6Iuv9PYDRXqnAgRZBdjjaVzf0SVaPcwxu4p7zLWIlyZIGUR4NhlxPX7DoBfhMXcblPwMJDRy+N+4SLxOHOpYQbkHLGrSVFDoC+fhEHYcffR3nM2Hpvg4xbeQUuhHezSPdKyXhlQXfIsBnooffV4QMH21iZCdeWU7gpRSfSC/eEFDciPTjASYl3hllAvlFFppmQR5GjmcYCHdyK6HMuwJXbBNRfpWKf+vlvLa058URqFOSObSjbix+KBz2xrF1C4z9QblY8FtqXQCcGTgKUaBrlB7lSXnjjqiHzZF2jtg1vJSqMAW2h/mCIEk6n+KDb2sBmMWPVoIqL0rLptHu0QUC04ydYu6HiKFnMIaMZWGDBrPf714H1vlPJ2wmRCcpP7KQ0lAWB3fXuTnwPILBOPjTb65RCOvcL2Wp8WWajUxETSIxZp4x8s3KtfemONjj9Hnd97WQ/Le60fEkHi2YzwYuwjleUDAU+823vGjTMxpTW8or6XMoCwk3CshZ4cKwGt48hrhJwYjk0TLw7blOHpBoW2SjhZVTQK2NI/2CBaVPYY4oML5d+vJplE/ZzMRgQk1OmyHdE20Utn+qZW65piuu2k4g36z9jI47cTt84SYlutep2l3Vj1oW6qwYbFAmpZoi5va1FICGwPy7D/kkKTfwha9CHyo5NG4mIv9V4rPT93YpqpXgdrwJa3xYxjJPDTDFolgkBALJRv+7oLXfOK2iM29i668FoNGqPz1fjlDsc2NqET5rkVbvmeBfb6OkcuSzKyKUxhd/jKLi1h+lrhwDuDC+CWuJwB+7zz1qPilHTbl04kKKeqovgqSuCBTeZhebcLa6x/J2bbXShhGJNM1zcZYkOEgVZ1OjhoiCsQnXoOICE8sef+2oF6sFz+cVBytGRop7BwEywMgUnyIi+OiH/73erK6rUhryO5ouWlbKhb6HJisrOreC5wadDqxsf2T+v2kabWME7gqp/LX40FMIUoeWu842nivgj/WloknQxyL8763ySQRgEGWsho+j6fzg3e+R2sYPI7qPFJYjczsfxY5KrFKbi3UaACGhSuQDP2HpMHqHrDnCx+HDGlTBgoa0nxOPtC8pAo0YkYKmSX9CNhGtK8ERuuHeA1yh3FYU9mZR/xTbrPD4ljgKC56Z6XpCKw7N+DpFfCzouI+Gp/3lqsufH4ecVeq9Li7OA3tuV4kBOroXcX3cxZIQ+85TCoqJCgv9YBhQ98tl68YD7UMHxZF6SmsINf1IOXkvexD+R6jtuY4NAPa5p0Z8xd5RBzMVmr/CCDO0s50qKA1FJr75OQGg4pPRHZWSACz/9sGFcxLCuocRCe+1QhjoW/9Po5RNjldVu/dHT7hLebAteuxfHqhChaNTrpjSOshFA2heosPuVmHaIcepR7mhIg7l1wF/bLuOgZKTt/qjNukn4MJsvZtOoan975b6bvHFrbi3ad1G3jfa45iXOzIcdR+YOU1FdP7ithoEYi8BhvpLrFWkn1R59rKaaTN47VYSTOgd7/Ocb/28wvwQNqetNpuWeZvtSayqru4Ut3p81HSbm61weVdx7qiqdNa1nzzmEYojFI4HWYpNcrpj0kx/lVrqMhbtz2Xgfask/hAJi/2EpEIghEIfvv9PiforPQJTr4eR5ZwrPKHRI7dKBjmCvhkgcvMIwjIRsaJKnrjQ/wMdBbIJrTRE/N/GnOT4VjkMOKcj3rAQAcr2N+seYiBQTNYQiGhHI4yTSqORmtj0XnH8AV/iZame7Ja8HsHDDuF/6Yz5AiyqOfwwLrdRld69A7Sd4WKDAa1ietuzw3OZ1pFP52lkdwCb9TRbDp9NPyN6Y1w2OXbTarPB59uJtdMOicus5ZZTE2SEeCQWDIlu2DIEcPLiYRu8OJOfdItUp4lJM7JYdkarQH4nQeJkeMZdpQm0a2D9X+Mn9MSUDckTZ3c7JlpQYfBFlEqyaHNGX6LBQjILavLsUydvwuaVFhoIOakmbvhYi2eX02YpXpXUZNwQQwFNIdAAM20eCbaeF5WqQkAZZPBWdae1R7zCYhaaSfMb6BKk9eYSNiSMJ+1BrZqLzu7s4eAWPaPAe6qwbpA9Cy55C6Kq2yg+NXH+fHzWzzmIFBjlcxJsJjSrLRzf27Y0jQ3hpBQGr/p4zgJMYOJT+YscA5mMJGC4+tNSPY72eDKCcMP+JSJPk9k+8b+btg48d/D4ZxTl8MHtTE9k+HIdShv2Y4mwTs00lVk53D6YFBFAcVBloouYxXw2jfGuv57F8gd222cG97NcTd/TfOuHTOzpCJm1Tr84B+58zvoR3xdQNK9KXZbjCR1Vuq00UA9ZMR6I0oO3EpoPGm49S8wW6tJ9/wxx+68m93qIFNIykD1QpVVnyubygACe+Bo9lEwr0kgPUCV38RCP5icMH8xg6I376E9lmoG+kJUNJf+ckOJmCs853vTAv0b81wbuFuZNhjdhiaCuGcM4VYqps2BcN847becfE+dyrYZ2gamEucBk1yPlVG2tV/Mb11CUl+QJj+j9I4Xz861FSJarbpKRv+SdNE+fP8L9L5WJwl7Zd+gZIsqHpL8IDKzkHGwO6ruFGAGI341nSH7cyXc1nCkyrQzOJCR2hHfUdrsP+bIOxgTIU8lJKjGyazrmP4XGyQwaO8WFMtj2i33a/MvA5W8Ih4fS9GT96r2RyH16mI7vCdDiV9FiPmDCA/Lgcf3ePwiroZ+0OfmpqG5qudYLRagUyGFtK3gt205iYrIYIPtZMsoDgGAE5G+/SmY2VUkl70TV6R9XBSJ39gkHwhT47uDyiUaTkkQ5QD6OsTv15vdGZI0/r/0EMRRYdR+xtsSVmovHMG8QDgsAc9j4S8FZ7JcLTxUACGtI6zrRUBmtyzfJ3Ke7lxxoTKvSP5w3LHBm2w94lPwflmIngw7ZMfEER6JzRUQtZITVuEBrKrWRWgqdLDNyCCRwEGrQkiR5FVLLonP2TlNCA3/yCmZfVcWU2eZtsmqgw7KVRXPv3Im3vZaBR6G9GgcCLSWILEmfZmOV73yyE+xOowjR7Gz36JWowg1gXHPgky58yiPd7Gp9lyJAOLGl/8vMbcQLz+vYEdHuEiWBKRWF3pRz8H483Q2iPeAW8/UJbnEy4bzicWBMaMPkK85QQQc0fAVzQmb5hSxg5e7xS9ZLMeqcccuxJMMu+nRo5rzKUeRrLA5QRMy8L0r/5XCr1pxj8cbbJ/+O9CboZsCOSdCqb/3CeGhxzgp7Tav4lGA7pHlqhNOKZghPo/etKlYY5qxIVfaroj3DROLW5rQkUiMwNNrHiXkJqSPtRG8fJKwiqnULU04umhMqc/Y1jlA4RgPVvSdhVkcyes0YhoSW2iod/5aqeSA7Z9l3SG69dQ3hWioIarMDHrLOszPUuWzXcYPAkMbhYkHwXLJyMyO06e2zRRCXN0uG86vFcBN+hrzZMzh+qxeOlzY/J3ghD6ERL+wra31FGrT900ULo0VYeRdJhFHTdsbMVnx3zKQ4zXbNe3nVXy4ulz5gQtDMd2b0SgSkuNQqONQ23Zdq+uBuOWp+aQvnMpG7eoMxmY7L5DZAKj7xNnupD+oKpysBOUai444ffKBlD0kyBd+ZVH5j9ye4ttJAg4CpWwlLTnjwy5FXzzGRXEJ6lKWXb5GIaLZ46AK+qepWus7Jxbd9kZsFR8JbIAXefp+KCnV35RvYii2EsEwp8bNhLbWVhAue2qJ5bflVNFXq9ZVJBg6P1hEQh3ilTOcZ5l2sdLfki7BqUoYomhDm8MvTfhTwbq4NfFjgjQfndf65fUPp09ea8oLJ+4oAulKdPf6h0gXijENfwSGrDL1TK50eyr4WykgN65M12zH0tFfd9VgGCzSkstRgjw1aMErWS4Johu41c+B0pr/rZhU9X286K3XzoBZB3xo/B0zXjmZp60dE78QzBRI4+dv677uQisbNpUlL+JxCXL7JbNgnCERBBBrKqnZg1eQFAe/vCkVp3A2m+/BJf/rb/u47uY1L6zaW42ILoS3NN22dWV06BFNmdLgf4JnSK+R5YLwyJWHi+YXUOIOHQXWorxY4euror4BdXHvdTxAPRJE944y2vjMa1JHw6/5EPWAFF6+Ao0AiDtz1r8Q/H9haSGD9WNVGYlgbkxey85hD+giQrwLQKO7ysi9xOZ/KGQz3/8gFnRpczW45QYy3RJRArhGHU4+PMOBe96aQoVcja8rmei5S5+z7OyWl/yNXsYmony6QaRH8lcqhel4B2Jh2g3t/xKiXSpCljUvp5Dd5Pj6Wr+e1GP9wnAqNC/O+dHuywd+79xySH7xDPI/XCStVxDgAFgi9ZC7pFEQQKqGvdAoRFdg4KgQLAqotxSh9Y+JBOLCDel27VpJ+mtXW5s9BrU5Ja7glRamBes0uQfghtHxdx2UH7JmzRm9bsEyWzMbf4D2zv4JxoerzUZjJfitNNOWcxIQbF15VQ8lyvN6X9NvJV9o0fwnQnp5IAbm0DVrbGijCExBbC9Jg5UgOHBO/CGBPt8LX05C1rLV4e0TbpVSlBnNR8WeD7maWjnJ8VdTnYO2WC/z08JOohTfOfWEyu1DZwql+PxFKiIBC0iQcWKQOxvcp2A8Z5HdAIjnO/wKa+Wubbv0tzfJjMU1pSd/76/M/TNK8vKg1M04KYGKc3+vaepxjQLOEoWCHkVI5l7lTZLpAlFJfjl3khGw6sTww7kbOYeVvw2W2ZBvRWv0RMljIpxE8VEHDS1NOtwE88Xj9wi1ugSoemV/Nm3d1b1Y1aNmQHnASk6YTIPWhoqNwJJ6JiE194Kq0o1w4oNHMPFsZWTSGEADuDaE/Qs4yPeMPIXrcjRsx6DZa4xkZPxE4vRDy5Ce5yJB71KcCa+lawFX7QZx7qGav6B+2GHzIbOSDNXTEBHsyrJ1L+t6UQiqsBIcrf9//xm37bS1xmigirSnTx+EqHLzlri0U6916q9hgvwBt41jQhanUAHGfTcitw7VD0k0fFzgEeJVhOFPiwC4Nvhjmwg2Xzk2KvYQS0N9E0BTz4ykv1CiFmGI1Vn67j4fJBE1Joeit7pehUnvLgY35Ru1K0iVEC6jS70DsFVyOuzgNbjI0L5X1OeN14DJnOUFI16t9Uc+Prc0aV9sFfxZr8vEb8cLhvMabbGCU5+mTjj3kBDBVzVe0SRV72mGUzDPq5vhNvEl2t5Kpv2ItX2E//p61cvMWQeK4ESPL3Y6T1srf2pTdGWJUDNN3DSYsDateck0KjSu7vOXvP8sMcAABgNFiRfmtkgDyWnKva7sn8DUjUC0nPYr72p25TX4RzIFd4SiDpnw3n1quIYakurHgY4x3FHy5OcSe8F+rb+2cBP3WwUTPE0Mzx2XV716NV9Gnpli8yNzgaPwID2WuaGpyDvVDmzGPR84n6jviK6oZIK7wmYXaxysCfA30KK4fkL65Yb9mIGA9UYAOYBLHaiRKl55KUQHGpSKaERUvuqqLjGsn8AH7xK8+w1SWY98aWByD9iaKmfsOU2pDPxRvmTmxOtJ/Pn93ELfNJXtj5xbCeXPWuBgdR1PQUjga5gGPC3iHqO+f+uZclk7Kiu2EukT5TBxQokEKMUdx/yA56zsI+ABtolv4DzRyWHrEIaMfB4GVjifY9waV7FkVZERKD0M/I106Sj/fmx"
}
```

## How to Verify & Unlock After 2027-01-25

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-0-001111 --key-hex <256-hex-char-QUAI-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id QUAI-2026 --key-hex <256-hex-char-QUAI-2026-key> --write
```

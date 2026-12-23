# [BBH-2026-0-000093] Encrypted Security Advisory (`SOQ-2026` · Extended Disclosure Until 2027-01-15)

> **Time-Locked Transparent Disclosure (Extended Pending Official Fix)**: This verified **S0 (Critical)** finding has been privately reported to `soqucoin/soqucoin` maintainers via GitHub Private Vulnerability Reporting and **officially acknowledged** (remediation scheduled by upstream). At the maintainers' request, the coordinated disclosure window has been extended to **2027-01-15** (or earlier upon official patch release). Rather than leaving an empty placeholder, the full technical advisory is published below as an authenticated **AES-256-GCM** ciphertext encrypted under a 128-byte symmetric key (`SOQ-2026`) with a verifiable SHA-256 plaintext commitment.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000093` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [soqucoin/soqucoin](https://github.com/soqucoin/soqucoin) |
| **Pinned Commit** | `e7328e85e6dd62b0f418d37396f5db5fe7974ee5` (`v2.5.x` / `v2.7.0`) |
| **Audit Layer(s)** | L3, L6, L7 |
| **Mainnet Reachable** | No (Pre-activation / non-mainnet-active path) |
| **Disclosure Channel** | Private Coordinated Disclosure (`github_private_advisory`) |
| **Disclosure Window** | Extended pending fix (Sealed `2026-12-23T05:36:31Z` -> Unlockable `2027-01-15`) |
| **Current Status** | `acknowledged` (awaiting upstream fix) |
| **Upstream Advisory** | [`GHSA-4wqw-8xq3-f89x`](https://github.com/soqucoin/soqucoin/security/advisories/GHSA-4wqw-8xq3-f89x) |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `SOQ-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `24aa25add01c8f7cd1bb4ab6d9451488298f2bc2d5db373b153f7ba686cc2273` |
| **Plaintext Size** | `4864` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-0-000093",
  "key_id": "SOQ-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "829f7257d8bddc49837a61aebc801313aa60355a84a2dcb7935fc2ea7f1e0104",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T05:36:31Z",
  "unlock_after": "2027-01-15T00:00:00Z",
  "disclosure_window_days": 24,
  "plaintext_bytes": 4864,
  "plaintext_sha256": "24aa25add01c8f7cd1bb4ab6d9451488298f2bc2d5db373b153f7ba686cc2273",
  "salt_hex": "dbb66696fca7d3e07bab4095dc0d283733da99532dc5dec72765d84523c024dd",
  "nonce_hex": "90f119ffe8a99b5a2b713a99",
  "aad": "BBH-SEAL-v1|BBH-2026-0-000093|2027-01-15T00:00:00Z|24aa25add01c8f7cd1bb4ab6d9451488298f2bc2d5db373b153f7ba686cc2273",
  "ciphertext_b64": "k6fKlTw+FLnYi2wejBWNWqJAN9Emlfom3mNvD1W2vDSjMNUi37QF6sqRR40AYXZDBR0Dupg6+wtQFM6aYOBw28vR+1spr7UFLxvhKo0FJl7oDbluZEFlNyeQHkpFWN4UgHDoNdOldEfnSFqaTph46QiRF2oBKanoqRqjM3TsHo96Lj3Gv0l/g3J13Z31iauVOixDSJcqmHxZCbLpS6llKo6Xxxi7CDYgjNIaoARiKfytgVzXIbzyNUZlOqeFsplGnFGQHMMBGbtJ0bICvh8hwnjh3JkJb3/9Bo7CsF8abV8Dr8hU/1s35IhDoK5dE03ciH3VfEY8Cw5ly/1zUViTofE/93ChJZuOZQk1vbL68SQnnb8PibTnwNR8O3HPa/69Ulw09NXBdPhIOOjZ0U/LPH750gb9WpWyckZiXaQxqNb+xg8y5D6FS9OaRQdXD6SmdBBJ+uOH24iasMKMDWgcR1B6Znkbq03s0wayC9ck9w0j1uR2GjprY9oH+yQrUChgRHMAH1WOZbBLdujLTQlFspW78VQKJ7Mmz1HgGcdZcdJkyzWWa1Zh92/JRelgBQjvlDlqIhMQqhfZFMzwPRUPkxTs5h4P3lwj793/ukf6mTDhWF8LrOXQBg7sFO417pY3u92dNrz/rsZ63yRU5Nx/oIGGeUKw55m/k8SP3E1tdSW9oGnRQRlspuAU6+Zxc+r8G4AqUWGaaF6uecJ3GAZxG82tvbRMdrPpfQBX5XJ1vhDatRV9P1RenihVvFukoFJrSgcgJLt366VGAryAr6FRtqNJsozWRTTBRPYx7TtPU4hizA+xaTkMY8QAE8szfDSSGN+2gwlEcYuCwIcwnHubiFf4LQc0CO4G50FfjcWeKBmDbb555kOUGVkNTy/++z3GMHM75cPQdFDnsHp9/UCQWvLBrVpzNY/fAFSXIlcFtGYaJK0nXqiJhPvaYX98XyXPr1xoD7xYvW4jggQsKibxOFw35CL5GYGG09tMl9QIjWtxirfCUUPxZnqFa3nRVRh/olrHlgEGrxD4lZrjmMPYV5ze6Bw7x+qehMzx3/Urhgbmts2CWuqTkNqVl+tqAoN7Wg7vvjugOvhZG+T7gggW2CZ4jPES5+UJQ9FiJmIyW7xqOMYfEK9aB5pJkaD/U2L3RxDGToSJxeeHNR2oh40cswAs2qE9rlzl73wU+f6/Lr+3xu6FFs6e/sVadBvjL5nHMI307jlguNfTe4ZffQD0NfOQ/TkAvV4HTQHN57Yzx9rTZPxcYkNTEMayLHGYvVLL5gT2xDlZ0IIjt4NqjAYc2z3EFEOkUsV8J7No0TYk+PeI4x7gU6gMJw3+RULCFlXfNuLzN0algEp+K85vMsiCNIDXWXwZW6lXBx7qa5jNAAAeHaCTj9s8WS3QWfJknyK2neO0+GUrQGzyCDGWminR9Zes22Qi0+1I18+Vu53m6ZxoafuZCoIMPNxnthBqruVwR6liz7etW3vAw3QWM8eFSBW5I4YI/hIDn7MtGlE1okTW3ZjJ4cHWM+hVak+PK18z1/bJtvKyWEsdjYwLBryZ5hA8k17tZgxNdgI2h2zucS0sX46BZWbuzIRWqR+bPT3N0avaicFz/j6vHeCeMFsyb+HwUv30tFoRS6MBExy+F0d7QD0dlXg4tWgTCrWIVheBqzlcb6kXv9r/2j2heW1t0dphpJtOCLpPfNdbqKa3byIYrCbvY2FnD6wfpkzAbOpSOoiPFTSQwzUr+xCM+TIF8enxo79KcbL45CAdTQxu4FdMXNHWbw7ssVXLFeP+a4Y8Pa2pjwoWf/ST0mtlWMQPkiLwQZw/sUdgqXoCjCh9fj6DPJ+LSGyzYWhEB2oXVafo5NvfPJjAgbDlPNGpjLU08xdvVqO750FepG6JdHyEqbxQfy5fiFAkCrE3PrTIcqJEHUxMNFL0D5O8pI4ngcrSi2KCUJIHO6TSf8KX+e2nqIkLEWPvnu2AKiK/pBoIRDdqs20k/I9QSZf9GIM2pD7pcIquwR463Z52UPSVHWQO/G3wHYNTCE0wQYd0pbuPyWP2ziXCmtHSF1IWs1iRilrRAMVAq2T1bdS4QGHnqgLmuji50msMQzrYUc0bq/RHhNLf/JqdJojeYIGuC2DNW5NvkHs0pv5swfLB9S10DmzlXGTRNC41v8oiQ4g9SH5t6LX4vHgfiM1p7V0UHfD4xpgS2V1qJxYOQM42XxvQdhTyO3rUdsQ+OfsUvJrS1vHbSDqPsU2sAy7hl6NvRVHmieJ8LI2EUio5uQe4TcUJwWGA+qy2LncNXTNp4oLyvsC1gU4sSOZTlmwLM8mcOZPki9kZgvDPHAR0ANztXkaM1KChZnl8oTjfMQXtPKaYhGpLiC/FO3OHOFtKRGGHJGAonhI39r8538OnlMn4gzvW+b+JGR1utJKVjmPZMFAkL9vkitxnAl9yAMfUWqwyMkjImPWk/wVJkeWhEtlBl6MzdOEta/TJycNZBAPQAjS7LJ7NVnNl6nw1MLyYWSz3W84PNibdzKq8yE66pDm1ETO5zpRG4hjoip9wmZE07iJxPqOpijparaZx+hWngeLweV8GIpRi6FvgK3K1dG07x+nTBgDkVrk0XQz3A8ohY9HPd9zKwphRRgpu4UTUADcupwQL18Z4TogC/NpaPpUbHCtf3x9GrnREOgdJN8xA9fGKlnCzvz4kcuJmGbjlQedQOE16c5zzezLGLdmSw0QG9ynBmD/OpG9VDT8aiV8PVIw21cqYGYke0RzCfdFLsiE6HcuuQAmngm7wRA02D/uoa3ctvmFkKfR2ILcBG7lDk6iXhlApXQegqsYQEhFGXSlcnBNMmz/FtJhZotW16YZ6OGgCAks9nVl8gtm39agpOb6TTz2q1Db6g+pMlpTMaI8ub1tYIFm4c1kAexigP83X37cS0IJogpYro7LoW1+/udnRZbH1a7eEgUAr63rWKGeOyewW9wxO4HVwv4wo6A0jmkclLePV6Rrq90TFlOJfsjAJsn1xQNkBYAL2ovcGsn4z3Hr7Z2yXsA89FclGf+AQKpNibqGzlFRSSzF0v9rVJ64cGkx5OGmSg8ObgkWHJ231TCZT+2mTLWjNV2zpEE+6xcxK94zio5lxDLue6/rnCneShst7DnMGnuKrhnzysMcwbZWGmepqz5hR+Q5yVc783P+zuJHupCCrsoZK5WGfqHfd0WT5oJh7P8fE5K3Srvi4QBX0UGIB5fcI53E41IPZDnHPrGmBzHhPWqM0Gni8vQtijWffwNo8ptu6FJS/OFdW8Yqo1lu7DRaeMgyEzjftQ++okoXSLHR4Cye76ve1o0Ehm672zOdJYGbh9hTIOX3Xz9Og85CQ/NU9ZWjOf3O76uMaHuMWhKyUEw1k6vsfCJwPiSqZOd+dfXpBQWMO4IGhNTO0MGxg11FkOEQnqDpV1Q8/9GPrzTghyjA9k+4KijsbYNMbejw6Y8dTGoxg3B17+2UnZtdsZ01Mtbyw9YZ69QPAWgIPEql/50W9ciOf4kDeglboTNzzLjEN8wzudxILLW1QnJm2AM3suT3atglt7GUZCEBiUfl+Tg0ctWE/YVvfGGJkFR4V44Rt9Ynix2UXlFXNApQ+ekr0SpnodD3doapAJ4HrP5Rxbc85zd7vmClt3eG47zPtqyW0uR5gfe+9R4OgbcfpsUofzaJaS3yfpClJf45PRAUDPIA65wgGTuMNhU4Msd/sRgktNEttT03sj4r2/VT/AxX26ZFWjqHm+aaG4l6VvjnipWipcjA7vg7yjf9qb+TB+O3JdntjBgMRGpYoak/SfB/TDu7Sk6XneZQasYbNL3FqJS0FOe539yz39ubac63EYX49gGpd8LELlpXS+2GXDYfXh7w8NIDZ0frQto/Ll274DGX/h1P3DmtMcUXUI4xaHyPbjr3mrlzsK+TRj391Fm7btotR7d9WKlPLYTmSgDzsJ7VJXDPuGKvZmV6amSuKK7U45yyJnVgi+4hJbzmXYSB18vfh3/UmKe2XnincPG2YCE04YGCRajo9mTpLaAroDe66ArWcG/vgzZsFKghCEp2Id4v3B7uD5CJn47hFirfTeH+Z/R0jXqqtvdYnGwTrFOyblwaSSmZ/poyXnOndLywV7hOXY9X/wPEvperuzGonQ62xymU+58vCcnaMxtb74MRpzzNvCOrRF2ljTBFLAA4vtWrcyRc7VK9MlkSAevJbbHwCpkdwP/nuA/7BjFCTok2oKMKsGLHkEafuMDGl3+9dLxWngfys7ON495yW/dGaGSOdZQLUjZiz43v5HuSAHweAu4REhdpSsVPzSTAaob5RvIavN723reKdpJCKyTTIVomb+UXQKxOi6ADKDY19UUQQ9DfT7eJ1toOYvWJSJZV0aj8/dKtTqS0JHH5KE5oBcxADU7muStFkXti3jr9Yqcx0XZRkM8QG2FeMcjWXv3mtKoWZfaUBFy8zIgxMp/QRs+Nigd23g/Vs1sK4AkrtkliICkLluJNTB1bGueoQojaqbkz3QBRNkDyDM7hOfqOn5ACDFQmdcD/n92TY6jooHMPAtD5HM/vpqmg1FfwFWFamABLiWhJGo8Hqx5HfBnujmm42Mg3iwTrTxUx0i5W7eCTNCCImtxTst+8ulsJ4RqJaUjGgDR9AfmGC9PbUffQFvnGO6zi9Q3LNFOwNYw/ztF+4j4WZQxqHwlIF1CIRfNLPBH2J2SkD99wUJmWtTVnyO2bNnkcCEfWterRH+R8CJvQkEfCd9SGhJzFT3D8MkgwTH/rxMdxp6U9S9OrzBrg3KAMo77AqpRQFqcMeqZrWHewPF16zT/JIRw9zzQ0vyuHwEPON0M9GMkCxI/W/NqsVmc+dbfaa6rPrKyeUsBT+6bHxKbPJH8MAI8EPCHizCqkfWJIhHKUvqW3HaO7+uMf+9++UijlTHfCZwFVRLunGWp8azenXRu6f1uL4Fm16OIVF6IYidiXUcKPTSRB2GIkPJg/3/HGAmcc79SaffARcntrVzVuqD/e95RebOnhagaCEWWObYv7G+w96rTGBU5Zq7l3eMcAYDq+ZkRjwfe71foCSwlvmNTEl1UDrfGf/C06JvlYSbW/MuMCom1VY88IZtxy1qkuLzzdqMgo6FnR/5SjnVy7qP4qedrygxgkRFB0khI5iMNQQWG3FdDAb40UcZ1EfT6HgWlRwJiyHSd+mGl176giUcgoTJVIaSDraSxf/yzAosllp5P+Xjj/ZY3mn3gFdkGgkCD2GN5WQWZNmLcGehvXmzj2yBhXDFKS+8eSxLUwoAGu3DxFQyv84vYVZcu905sYK1D0dyaK8nMsPbPQptRMBmps8T1LU0DKUQ02mKk0/SA0xX7wsMLlzMceP8Hi4Ll6ZYnmNgutDOEFucKr4kBhOJ9qCQ6a2vYqokwJe8t3qaBfb9pnj6vp1UF6+ZzXIAsGWOW15CuEbkB2Znp2XFH+KWPNFqMfUJxlrdiTb/iU8J6omfe6Vz+PysGJk71MVkzKJaAA6F6lI5nGNXTjtxVa2qTNpTv65Qx+6aNu1B8+KCbR8zPwFukQkko9dRe1S6/axt2aEY5xOTDRWp1H6xDyzVyDc0LIPGNlXa5ZN9mX4VmX5y7s4GsjhgNK3NZafYcPq609X0SdM2gLOS3QLjszylRRAuJ8HbJvYjGyLdIKGHOeTyIA8jPkL/C5aG4dERCoWS35nqTmH6MHiKjdv9O5WuIk6xMH5cJoxdHRFmCrRaUEpQxAwdwYrWe4t3cjUuHLus0CMOE+H2SMJU/cxJ3PI+9aSoKopwTCGyuEiovfxY/D5T+l2fm9LJRVIlJI9Rw3IqZV3AlVkYRl0hSUsAIVaJU1QKEoEmlD7/AYl9RLAHuE6YiB24F3bxzZ/sEBEAPOELg6Ov8MlzPbVJIRvWqTsy19Uiux+oiKFbqI3YjzggDRCLq3rv5dnWMjGiAFP+izCw01O2cP64JpBKAlDHiwQOyYbodrQiiwdo6a4TfKdIKdpkkt0TYkXbUkFRFYJiKrxoXPsYlhm90064M0rbftqr7fszzq95a4vFoLdR/K3o2ZhjK6SIhWI/WGt6QSgqkSPFmSjfy3hpVTxQM0nLaRs8C2BAX6n0vGUpjcuwMS7ER+zZ8HYH28e+8n3aPaiaabk3LfcmMpGaoqChm4/hK/JU0hrCbeFfU4Vlslp2sTmSExFBIvl38Ap+Y9CRQbpsmx7y4vOvwenhIBlQILmX8nnaOgjh3spTuUJV1QJi+wgmj9eNf1xIy6RggzuIRsW2kT2Y3IM88bgtfFUamBmdxtSOdd83DR6lN6HPgTk34srNWEUJddxukCE548YkUxBDuIQlGBo7CPvxfjR7ojb/nEozvRgYY+W240DRbngXt7qGrWwDgUWo458vzRtSiLBuuWVrlS1pZLceB0zkYTbb3vBbu3XyMo8TZPJZepCuwtcpfCujaoow11lwgfri95Gb/OMqJNzA/752OSMq9LgOP4TyxeNYjkd1sf8cMs9RjPp4gGuYVpSs8o6vWk="
}
```

## How to Verify & Unlock After 2027-01-15

Once the 128-byte `SOQ-2026` key is published (after upstream ships the fix or the extended disclosure window elapses), verify the SHA-256 commitment and decrypt directly from this repository:

```bash
# Preview decrypted advisory on stdout (verifies AEAD tag + plaintext SHA-256 commitment)
python3 tools/crypto_seal.py unlock --id BBH-2026-0-000093 --key-hex <256-hex-char-SOQ-2026-key>

# Or unlock all SOQ-2026 advisories in-place and re-render the tracker
python3 tools/crypto_seal.py unlock-all --key-id SOQ-2026 --key-hex <256-hex-char-SOQ-2026-key> --write
```

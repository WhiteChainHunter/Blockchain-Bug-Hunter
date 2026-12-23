# [BBH-2026-1-000545] S1 High — Sealed (`BAB-2026` · Embargo Until 2027-06-23)

> **Time-Locked Proof-of-Audit**: Verified **S1 (High)** finding for `babylonlabs-io/babylon` (`v5.0.2`, commit `174ea32c95`). Sealed strictly as a cryptographic proof-of-audit commitment with a 6-month embargo until **2027-06-23** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000545` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [babylonlabs-io/babylon](https://github.com/babylonlabs-io/babylon) |
| **Pinned Commit** | `174ea32c95ea1a3130802f530b9fd1a6ac43dbff` (`v5.0.2`) |
| **Embargo Window** | 182 days (Sealed `2026-12-23T07:22:55Z` -> Scheduled Unlock `2027-06-23`) |
| **Disclosure Channel** | GitHub Private Vulnerability Reporting ([GHSA-25vw-8q7v-42pq](https://github.com/babylonlabs-io/babylon/security/advisories/GHSA-25vw-8q7v-42pq)) |
| **Current Status** | `reported_private` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `BAB-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `be92ac831c5e9033c81d74135869c749819ff3b7d8fd65cf8ef8ec8cd2817389` |
| **Plaintext Size** | `2389` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-1-000545",
  "key_id": "BAB-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "f2d63a1f0537c8a337618177a1d2e416824746f3742565e676d18f1dbcda087a",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-23T07:22:55Z",
  "unlock_after": "2027-06-23T00:00:00Z",
  "disclosure_window_days": 182,
  "plaintext_bytes": 2389,
  "plaintext_sha256": "be92ac831c5e9033c81d74135869c749819ff3b7d8fd65cf8ef8ec8cd2817389",
  "salt_hex": "a78413974727bd236a9b75abe69c74b7e293fcd7313e321fc1d9ec64cf721c36",
  "nonce_hex": "37ac877fe6e539fa833b2b2c",
  "aad": "BBH-SEAL-v1|BBH-2026-1-000545|2027-06-23T00:00:00Z|be92ac831c5e9033c81d74135869c749819ff3b7d8fd65cf8ef8ec8cd2817389",
  "ciphertext_b64": "lcuz9holoidwcNJWpVOVVN8E4qquqb0c9WeUQcoc3KwlSyQdQcoAOJgy4RhApQPUSyTsReXShv3Zx+LkoSHgiowR3ep6rkTHw2prvEaAax72b0vleQvIRYbDUR9b/NvPCNu8QsVpy+vNyNM5+LwbdRhhtju9U1VAhWfsOQD5FQ256k3Ev/qtx1RVa2eZMBsX/s29F1k5NofNTMGIMvtnZKbjCbkA1B16x367NIybP5Tof4cW6YFI56YwxRZvcwzfk9J8sSOCV7SSA3Ebcf7/EbCmG3QXFBepdRU9IAr06WAvLaEd0e7mnkYT/o3y+tTtFbMpg28Fa33LzJfXNQz+dgW+4kZru3+rAeFR3kUeTX9mDnWO1YEVFKen31XKxF3T2ThOojw93MMpWaMS/ZMqowGPXgr6q8/3M8ao+7r9HzyhQWH452dkAp4GH3AWRkXGEJ6W+PL4sxVknTCkTbGFIiOjRC1Y+dM9Mgj6z49xyxD2M17P9ky+g6wmRW7AW3TkiM4bdlVh4/nbmEPKTgOP9R/XXZrX9icQtn15yTfyQQQE8w50BtHRzySGjJ3/SBEXyzHKir2njinHO/0b9q0zNPQ5kcEpeu0VfRq6G5VRh2wiNfm6gbwhaX97CDnSPz9FI/hnhE2ZdcaOvzxXKoB+7w5GAwdsAk0M7XJlrwK8SMZQV+G3S41Aw8WLVzUKYPXxg8z7JQ+8jILDwr3dtiymukYoZkgHA3ynJbtYz8WwSkhozGbLBbi4Rqrvgy2NefmrKxY22qhE2/DecVyiC1Ts6R9yNYSAejMQBkxWxs+W/4daol8l5yRA8XjP3ynznw7AxLMxOGN6jpP7KAbaBW4op+cD/S37ompjUTpRcaVPT7j8OJ4Jsb3qdHHYAJTPNI4ZQ2QE22DOSsJlAAbyng52Dhn+tZ7bOKX/4CpQlRNeG8uDo6XwyWq9mzvL4QQUuIpPcm0xdP7KjhJatAzKQ+P+SONyFCuN1A+IfLgMHGajnoZBLkxsa88aqH/TsIdsYmTTntBfx/LvwnJlxZ89bff3CXqdxpB7Wb/qI1qq03nYzXzepr5Qg4di4nP+d0dliaViQDpzZ1jlxrZA3igOFGvuNRNMIlwomzZmCAiVzpbLLVhrfhk4qaOAKHZFa0/fibsC1Nx9nwyD6CGdJHdKJ/QjBcltoNDvkJB6BOvywm7W/Xa3Aztn0Ce9pBbTtWAxlLeoMS+VWfYJBmBVXXEaVLWiwfE2B5SLQJE5/f5+Pd7zyQ4hlXDc1wTAbQYvYThYL6Gu6tdXxUbhxwU3w7Wsqn57yuK5NkqgvbBfG1nfln0H5dIKUiMjtXmSWX8T1vKfD5hZHDKmmx4m0ZtVDu7pg/BUyG7fDKzBcFDyDi3IkAtcBX6DEiwvkcJlhsDBEgM1Grq980BbKXcB0D6lICp9bP9JgLzPIEf9/Bq1AWD0Pv7kDrFZgXEORI66N10ujf4QUXIMwgt77WM1Qbfa6NMcT6oLYQvHq7m7x3HwoXAjp5TVscWiF9jPoL3xIce8uyMHDrRXwbMgaFLPW6LxBxV8zr4QoB6QvzqhdvgqNVOX3q+PH6TczzhBGeJo8r4rOisx7i1AESrFXGyUOhb+ZgbZSwc2bn5kOI2aIOiUGEp2aPjN9fAcK8VqKzTlBq9q0CMxjYrjPOqCzp2NHTPCgabQxjBvnVU0zp/6TxG98SVVBMcEn3kbXltY4zYfEzUBvGvt0uDO/pRTDsyD1SULKvvqMBeXA0M+pnTDlZkr9mnl8VVhOLxTAcQ+DwHXkx5eusgEFsnf4J8IiZToTzrUCZW6PDxabY3tqEVY5uu/1Gh/RJaN+ltoudoMtlk+cy5KqAzF28KHBmrMt6d/Kp938Tr+ZuZt7lRhGBjS2zQcMv/bbAz9FnDaovS8/HFxQlpXJmVSXHGBv6OwSD9V3k7tRIeoeTL6KRoszgomraAyeE29OCbTYeEuuQhHkLenWbJDGYOPShTTiUxtI6f+peGE9E7YBMbhHpa9uvzMAT97gsMxO7P2HnE6FCVwe7wikYJhDdm4QH9TOfLHVsljhAk3OF1twECs+9DG3qy1oIwiZXbkJLuJWq6P0rK6BiwnbD7rPpg+dto8MFzXTOBglP+7takY57eErkQ/l9znCL3wcS+8XbcnDxDBppbguutdfIZj+s2fIKvHP6fsMLAb4xYHL65k8n414//uQ76fq4HbDu3YCRj/7c6FqiHmWgG1y6yBbKM3+x9yOIsxVGoU7qDAcGtW0LIDnXNIDV+dHIIokEuQYskpJaXKreOWXrxEKYRgO/Hdsmb22EtOtm862gO/KG+/OR76KKep3K5RfRElF4/Q9tJqoUKQ8DbMbqiQJT8ANH2a+kuq+3lePjGAJ0fgYoM1dZ6bXReDcFOd8tym5i1fdaoVDqlHeZMnSoV8L/OCvwWqFmWtfTfmj1KG8NkOQxV7lXrdV2fH3uVoLbL195fbFpOfzUwsfA7BF8nkpcMKz8468BKy7IRhmeMlnit63Vm9FWWjo6mNBBwTrRHgoqlrxNqaSfd8Fte7Lu3fbqONQKHdD+K5JLmnq9Vy1PghzBsXedjBfI/lz3M2dAB4sb1d75xwfZSUP4IGpGq4oahXoLare2jz7frlh+9X5uVACSgJC3hnDSHBJgPWgAUpbYTvEB2vxs3ISgKsqFr0+kCZHQz6SYuJIiGMju/mxCJ18SiG1mNtuQMnP9LE5kGrXQZctykChXslna0WNswFTCvaw4DvDEIYLSkhlY78bQ3USwpYckHWHwfdsTuCEb0TUVe28m/ykKIIqCCaZht69TUwXCyUDxJxAsGcpJITKf6aBylDbxaUEjDbFY52VICbB2QwL5Gc6XrPaVjqqp0uB/aqRtKfOI6ejWaAg64ae23T+7zQeiEKjbP7QYXyQG8LxcqiL6GDF+UsjoaNv5iu2fXQE5fTWrJ0pscLJ8+fG7LSxxmaqyySsbqRLbmvcmACKEWcck+9gMil7mHmmPfW9Lg+SkfnYCAnTjZmh5i8XwCmxuXspCoDBZfW9CinWvF7MU+C7hJOhxsXQNPF2MfkTvaJ2fCFQivem9GIUabb9PHzop0nKeACzsQqiRr7dv7srMsp2Y/8gI9OGHB3DYtN1j0H/aLGffIlef75BbHz5Mb6XlKnQSEq9sJf0azxuRcuxElYXE7KcM4eO8XszJNn4mueMjC7Rf0yXaFjSJo="
}
```

## How to Verify & Unlock After 2027-06-23

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-1-000545 --key-hex <256-hex-char-BAB-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id BAB-2026 --key-hex <256-hex-char-BAB-2026-key> --write
```

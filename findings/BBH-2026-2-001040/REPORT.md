# [BBH-2026-2-001040] S2 Medium — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001040` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [gonka-ai/gonka](https://github.com/gonka-ai/gonka) |
| **Pinned Commit** | `214728f71a1b9040a55d124f2534df4ab24b9e36` (`v0.2.18+`) |
| **Embargo Window** | 1 month / 31 days (Sealed `2026-12-24T06:05:44Z` -> Scheduled Unlock `2027-01-24`) |
| **Disclosure Channel** | Coordinated private disclosure via official HackerOne + GitHub PVR (pending submission) |
| **Current Status** | `embargoed` |

## Cryptographic Commitment & Sealed Payload

| Field | Value |
| :--- | :--- |
| **Key Identifier** | `GNK-2026` (`128` bytes / `1024`-bit master key) |
| **Key Fingerprint (`SHA-256`)** | `5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811` |
| **Cipher / KDF** | `AES-256-GCM` / `HKDF-SHA256` |
| **Plaintext Commitment (`SHA-256`)** | `d653297f41fbcaaa49adb469d832245e058671e41dd10f03c286cb952dd41dca` |
| **Plaintext Size** | `1278` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001040",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1278,
  "plaintext_sha256": "d653297f41fbcaaa49adb469d832245e058671e41dd10f03c286cb952dd41dca",
  "salt_hex": "487a9c08ebf2f66cafe66709220d2173d0d6a6a85017b53d410222955a7b6b13",
  "nonce_hex": "5fb0c16f6a87cb55dd3e12e3",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001040|2027-01-24T00:00:00Z|d653297f41fbcaaa49adb469d832245e058671e41dd10f03c286cb952dd41dca",
  "ciphertext_b64": "VpUH3KCWkYk2AlUDWP9NvXVSxx9BXE9LtRZFfj8BEf4Xgk028KGdHJAsiByszuycB+wjfS2rN+jyAFNnWVDBnufxqnJGeojqT55VPNpeXR38OjnLmtiIeXtx/lfigPfHCB9coAI6NF8B8ywh5j4wLVcNy7K3Y+h9AcPakXWng3h3TgopbJ2WFAu1/SzWgXLkcsaYmhp9XxkTppnvtrVmhP1JtYl+76XMS0hX0E8uHAELsyZquhdnMH5z1PcmC1paK5+zu2+SshsVYwhQD/gviEtXYXjVBA8/1w94VUtMxCfMol58BQ+in9MYUkBHZlYF+8dbX4KwCx8XAjPQPEKj2xPbxjAVg7cUbEDxJyyTTa7MWNuwq34bJ7hbLomVtiup248PKJFGVqSVickO1N6Ku0IhFsUVPo5Sbu+9HGxX1ozgbaXowyxh7Rizrlm4Wa98Q97+i4gykaRqrzD/o1+wR2hvyAJXFRk0axgqumEtGLPdwp8kZXXrWSGknjEx0whQyhUmXAcTtFv6UmpvS/RxGh5a3B1oIGeXfKiROW8SbOwP6Qyqynys9pgZ5zNpVed36X3G6giGB8mxvqAfCx57VgKR3k/uhiCsXJ0NA2mJi5/bnDdLKFNrBmYtqnzflbAKDdU8uhs2brEoC4VvwyPDrMHvgMVw0HCplGIHVDKRxcM7HHRoLbtL7j72e0Z3w9yt074DPh/PTDyT6J1kPKN190LQZrcBTXyepcUvABtTnkqzs5rGduG1IkKgl4Da/SnUvyTlhL0m5pswDKj9JIgX/a3Cze96rXyVS6suFtktB6Dr+AdBmWlYD0n0+llI52sb1joBM1Gv9jD0Uw/ZwzYgVxwzVHtTiClcveaPUYn3IkImbnEecSXWPS4HKAi6jyDz67jVHOlTl6vVFYeOcypP/vodqRdUN56OgH2hX0JJ5hFA1D1Sxxka8qNtFng/fUOp3K162+ZG8nEy4sRvuBEn1irF7DKRlrQ3/cW8tU0H1+hg+qNTe37AcIm24uGTII9bWNovj8cv24YpdvuoXJ5ErT+nUzh9U5aoasdKwihtbTlayDrw+uEHv6otE73XW0zOxoONMiCtcBNyQx9eb6ghCeIoGi5n+BLBnkN+yIQhKHJKsJCoLMqTZHho0k5YavA31UCkdVKWedVXz6hPycRXJmdnCyfvmiS6QJKqO0L4WAFPksp+yOJKVFxUJIWpoSgQCAx+1j2bT4WYU9aGQ48oIiqZ5k+MGat/IPFUKX3fqiHzQqbWpTPkoWpua87HLMX/+hcIj51qX1AWHo+VGskVFZlSxgXjf1Qlgz32V/DQ9D19iFboXfSU4aWJoZayFdagiQZ3ufja2PD+Y61TSrO/gVIjwsO5t7seHqL5qSmRl0Vt6vznxtWodK1aJBB6c2v4xRaF/QH+U2Z3IjFgXtRVH645GRgd6w6GBv0Mf5j9iPHLg+7Kq9Pmi0bbjvGqcpEMVsbAPjSu7cW9sj52KyydzUDoIzZVlq+QEqt2NA5XxV9pwrCSUh/8uys1uVu9wjiA5xdlWyFdoAxjdv8DVDqoNA9GMtFfsNn+GC5VLLdC2CwO7xtg7+yerDY+qVAXMjP8PR3TRhntmvwz0Jow3PG/jebmw+ORTTovEGJAgwLCJUdG9XR9H+jq/VNIP5RrER+T/dKvetDtHNPdj5Lc7s7VT54yp0M1Ro+nCxS2OpoiMypfRVrXda257syWFhwLcg=="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001040 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```

# [BBH-2026-2-001037] S2 Medium — Sealed (`GNK-2026` · Embargo Until 2027-01-24)

> **Time-Locked Proof-of-Audit**: Verified **S2 (Medium)** finding for `gonka-ai/gonka` (`v0.2.18+`, commit `214728f71a`). Sealed strictly as a cryptographic proof-of-audit commitment with a 1-month embargo until **2027-01-24** (or earlier upon coordinated remediation). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-001037` |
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
| **Plaintext Commitment (`SHA-256`)** | `a2aca9c31a66eea062beb7a4fd848c5665c2d13333b4ee9e21ecf24199d855cc` |
| **Plaintext Size** | `1339` bytes |
| **Machine-Readable Envelope** | [`REPORT.enc.json`](./REPORT.enc.json) |

### Encrypted Content (`AES-256-GCM` Envelope)

```json
{
  "schema": "bbh-sealed-advisory/v1",
  "finding_id": "BBH-2026-2-001037",
  "key_id": "GNK-2026",
  "key_bytes": 128,
  "key_fingerprint_sha256": "5793ffbc5b416ee054fe193825295bb0e45b591e651cf382daf9f833074bf811",
  "cipher": "AES-256-GCM",
  "kdf": "HKDF-SHA256",
  "sealed_at": "2026-12-24T06:05:44Z",
  "unlock_after": "2027-01-24T00:00:00Z",
  "disclosure_window_days": 31,
  "plaintext_bytes": 1339,
  "plaintext_sha256": "a2aca9c31a66eea062beb7a4fd848c5665c2d13333b4ee9e21ecf24199d855cc",
  "salt_hex": "e330ce908397b2dacfef88f62d1f6e5e2e155c712249b266e298c391b0ff0c2a",
  "nonce_hex": "e34e9e2ba65147172df8a82c",
  "aad": "BBH-SEAL-v1|BBH-2026-2-001037|2027-01-24T00:00:00Z|a2aca9c31a66eea062beb7a4fd848c5665c2d13333b4ee9e21ecf24199d855cc",
  "ciphertext_b64": "3AvVGagI49cWDnsnYsvdxppBp6PwIZe7QlfoZcmdY1SoqF3tSJRoJeXvnWKEaPwCnhwgoko1wdqmQo5RSVgPzUb3pGve/pA8eKSaMTZYHJsgfc8elFsCYlP6guLtEuA8aj1xfQRNR0gqQLYxWI0Q/C4u9XF7sBEN1m67o+rpyjagPAfU9YzUn0K0En3u5OWiaOrrVYVCbF3/rJ9spAuy18ORpphsaA3IPpox19Z7FuSQoPFZhr/82sF23pMZ1NXcZeNpg4oZJosQqfn21eos3hfTc4p6KHwLHnowluiYVc3uhNRzEMxZaDD+z7LPh+wdKTMncZjNUf7rUCVvJXQtQ0Xj2flGUAFyRM+/uBo3EFnxpcPOyv+8rQ2b8AAV3pccTXEZP/+ewWhIdJkdpWd1uSDO8o4JomPL0Cf480ZwAG5qLFxQ4rvwtvJp8kYnKZiMKXBXwZcJyOSdH48Rs4ZvYE+BMal9hx1cdmkTlb8j/8u/Ki7RDBk6YiZNeYzGQ5CC9+dKC9LuFJr7I0zxnr1VseFyJC6fOZewvpRrvVpGkVANI7P9SgPjJfZHjDDKhVZ61iDquVl1HOwJEYNO3XM89lHJ1EBxEtF4O3CPYOfg/7UNipv4OEN8rZDNBOm3cZP2ctqzdLfEzrO6UgVq5jns/U5ST1yj7QDoCZeniYKQWOiuDxoAVblNMbeTsM10H/AapV+vV2+YhR4AIgD02OYLMJF1c4z23G6KLwSdS2F/mhptd9tAxxGMMYbLngyW/EwSKxiFIeZhMUqnBVIyx1OblCHFdmu62oPysD3cHLfMCFKVntMEwbTVPJWViSvE8M0PM13NfoV28MYj2x+1T7QHxPwfA1jTKC+pev2eOPzWNo6TpkwjDugT6DhSRfabRmUw1tz4xnzf8ZYGA3pZikf0ipTRID9I2eEiws1h+sV8XKwnoBBdeJLZ3DV+TRayV6ykFWSGZ6uSEF6ZDMsDxsQoQbny/HCt6l8uf8xnJ4s8YaP5Sp7UfxESiz5pjzNmEx/XB98akrEC/KSlYHuzmCHFj2Wmm4E1AdDb5oCPO5k1CJnWbvHCY6leIozs/N2F24W848EKPyEgy8noeaJZUxn1/+rYW6x1vxbKuHnvyCCBLI981lt4hx5YEpz0CadLutUJvrkRyGc0h9JUwKJ/08kWS4pSXkG571GEaDUSTFUOvQqi6ag2GSdZ+yn5N58ViNYby9L+YYuh/t1cmKLZ/j8SifzoNX5YN0XbFH7sKOyuDgIjkwbruRqWrnb/79szYAuJ4cPhVtr63SGPGn/yrtXDeCxjKmbMiLTCw19oB31xePLqA9sn67xA5Nk7Sa/ZDzNKZYj7KC/bnP63xeXOPGh8LeTEkHH9HXp1d6MeiU/sfaR2+jJ++MhMrW+85sJH/ETdG769EDG9jDQihkwl2I6LJErdhIKXSA8zfBElniLxzoZUI9CxM+UBoazPdVXdkBcipRldxw9fVI/r8KLweNFI41jWUDjJn58Dnn7+bvRY/vaK/7xL5o+CmvRXW8zzmPf5nyO8omVPG298pxtX8AgC0RxnoZgoBzOwXx6PUg9vt8jFCIO+998MbkVbSMFLM5a6G8XV+KlZHhXIPK1R2/C8S+TS4txZbmNzu1eK8sGYm1b3XEp8MepPnE1iRDsrMy0lXOQL2VhURcX+zonlJ1/CS96M5VwkfQtGByASXBBaKXhtij/jGCRL0ntWENTGXfpNOCvWO1JZ/ZUcsQ927ZemDDb8X1geJbdChLfPv2ou0yPczERSQxdN7TfVIvBsS9z5xjzaoA/oCf80KJc="
}
```

## How to Verify & Unlock After 2027-01-24

```bash
python3 tools/crypto_seal.py unlock --id BBH-2026-2-001037 --key-hex <256-hex-char-GNK-2026-key>
python3 tools/crypto_seal.py unlock-all --key-id GNK-2026 --key-hex <256-hex-char-GNK-2026-key> --write
```

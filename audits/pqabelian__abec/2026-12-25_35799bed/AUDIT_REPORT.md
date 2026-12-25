# pqabelian/abec — Sealed Proof-of-Audit Index (`ABEL-2026`)

> **Time-Locked Proof-of-Audit (1-Month Embargo Until `2027-01-25`)**: Purely defensive 8-layer (`L1`–`L8`, L1–L8 fully active (including L7 PQC & L8 RingCT/CT-AUT)) white-box security & Lean 4.37.1 PoW soundness audit of `pqabelian/abec` (`Aconcagua (main)` @ `35799bed12f326b10df8227aa93646c563d79cb7`; 8/8 offline Go tests and Lean 4.37.1 Dual-PoW theorem passed). All **7 verified findings** (`5 S1` · `2 S3`) are sealed below as authenticated **AES-256-GCM** ciphertexts under 128-byte master key **`ABEL-2026`** (fingerprint `SHA-256`: `c6b4c06d2b8eb14162dafb6144b32c18cf7621352bb6e62988ef001208c2daab`). No vulnerability details, subsystems, layers, file paths, or symbols are exposed publicly prior to unlock.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [pqabelian/abec](https://github.com/pqabelian/abec) |
| **Pinned Commit** | `35799bed12f326b10df8227aa93646c563d79cb7` (`Aconcagua (main)`) |
| **Protocol Architecture** | Post-Quantum Lattice Privacy Dual-PoW L1 (Ethash+SHA3 Aconcagua / PQRingCTX / CT-AUT, Go) |
| **Audit Date** | `2026-12-25` |
| **Disclosure Channel** | Coordinated private disclosure via GitHub PVR / official SECURITY.md channel (pending daily PVR quota reset) |
| **Embargo Window** | 1 month (31 days) — Encrypted (`ABEL-2026`), scheduled unlock **`2027-01-25`** |
| **Total Verified Findings** | **7** (`5 S1` · `2 S3` — **all sealed**) |

## Sealed Findings Index (`ABEL-2026` · Unlockable `2027-01-25`)

| Finding ID | Severity | Status | Plaintext SHA-256 (Prefix) | Envelope |
| :--- | :---: | :---: | :---: | :---: |
| [`BBH-2026-1-001118`](../../../findings/BBH-2026-1-001118/REPORT.md) | `S1` High | `embargoed` | `c30e1cc046b19739...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001118/REPORT.enc.json) |
| [`BBH-2026-1-001119`](../../../findings/BBH-2026-1-001119/REPORT.md) | `S1` High | `embargoed` | `737f7153dff97278...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001119/REPORT.enc.json) |
| [`BBH-2026-1-001120`](../../../findings/BBH-2026-1-001120/REPORT.md) | `S1` High | `embargoed` | `e8e7e2f2163db9b9...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001120/REPORT.enc.json) |
| [`BBH-2026-1-001121`](../../../findings/BBH-2026-1-001121/REPORT.md) | `S1` High | `embargoed` | `d8a93e54b246ff06...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001121/REPORT.enc.json) |
| [`BBH-2026-1-001122`](../../../findings/BBH-2026-1-001122/REPORT.md) | `S1` High | `embargoed` | `34a7f7efedb8c4ad...` | [`REPORT.enc.json`](../../../findings/BBH-2026-1-001122/REPORT.enc.json) |
| [`BBH-2026-3-001123`](../../../findings/BBH-2026-3-001123/REPORT.md) | `S3` Low | `embargoed` | `1291a715802e33d2...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001123/REPORT.enc.json) |
| [`BBH-2026-3-001124`](../../../findings/BBH-2026-3-001124/REPORT.md) | `S3` Low | `embargoed` | `55decdf98d8ffe03...` | [`REPORT.enc.json`](../../../findings/BBH-2026-3-001124/REPORT.enc.json) |

## Cryptographic Verification

```bash
python3 tools/crypto_seal.py unlock-all --key-id ABEL-2026 --key-hex <256-hex-char-ABEL-2026-key> --write
```

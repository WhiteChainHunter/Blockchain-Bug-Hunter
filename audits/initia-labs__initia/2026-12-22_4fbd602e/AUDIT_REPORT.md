# Initia (`initia-labs/initia`) 10-Layer White-Box Security Audit Report

> **Defensive Security & Disclosure Notice**: Purely defensive 10-layer white-box security audit of `initia-labs/initia` at pinned commit `4fbd602e218b4e902d2c62bedd5d7b1263db47d6` (`v1.4.11+`). Both verified `S0` Critical findings (`BBH-2026-0-000220`, `BBH-2026-0-000221`) are submitted privately to `initia-labs/initia` via GitHub Private Vulnerability Reporting and published here strictly as **AES-256-GCM sealed ciphertexts** (`INIT-2026`, 128-byte key, 7-day coordinated disclosure window unlocking `2026-12-29`). Zero unpatched exploit details are disclosed publicly.

## Scope & Metadata

| Field | Value |
| :--- | :--- |
| **Target Repository** | [initia-labs/initia](https://github.com/initia-labs/initia) |
| **Pinned Commit** | `4fbd602e218b4e902d2c62bedd5d7b1263db47d6` (`v1.4.11+`) |
| **Protocol Architecture** | Cosmos SDK + MoveVM Hybrid L1 (ABCI++ / Enshrined Liquidity / Multi-Denom Staking, Go) |
| **Audit Date** | `2026-12-22` |
| **Upstream PVR Status** | `private-vulnerability-reporting: true` |
| **Encryption Key ID** | `INIT-2026` (128-byte AES-256-GCM, unlocks `2026-12-29`) |
| **Total Confirmed Findings** | **2** (`2 S0`, `0 S1`, `0 S2`, `0 S3`, `0 S4`) — **100% Sealed** |

- **Scope / Cross-Check**: Cross-checked against `fix/v1.4.12` branch and open PRs (#534, #538); 2 findings already patched on `fix/v1.4.12` (`abcipp/mempool_sender_state.go` `3c5b9122` and `ForwardingKeeper` `SetIBCKeepers` `ae070e69`) were excluded prior to reporting.

## Confirmed Findings Summary (All Time-Locked Encrypted)

| Finding ID | Severity | Layer(s) | Sealed Advisory |
| :--- | :---: | :---: | :--- |
| [`BBH-2026-0-000220`](../../../findings/BBH-2026-0-000220/REPORT.md) | `S0 Critical` | `L1, L7` | Encrypted S0 Critical Advisory — ABCI++ Proposal Sizing & Consensus Liveness Layer (INIT-2026) |
| [`BBH-2026-0-000221`](../../../findings/BBH-2026-0-000221/REPORT.md) | `S0 Critical` | `L3, L4` | Encrypted S0 Critical Advisory — MoveVM Privileged Root Signer Delegation Layer (INIT-2026) |

## Verified Clean Highlights

- `app/header_info/service.go` and `x/intertx/` IBC controller callbacks and ownership checks verified sound.
- `x/move/types/connector.go` (`CLAMMBaseSpotPrice`) big.Int bit-width bounds (`<= 188 bits <= 256 bits`) cannot overflow `NewIntFromBigInt`.
- `x/move/keeper/spot_price_cache.go` strictly gated to CheckTx/ReCheckTx with mutex and height invalidation; `ExecuteAuthenticate` bounded by `MaxGasForVerification = 1_000_000` with `ErrorOutOfGas` propagation.

# [BBH-2026-1-000069] noid_recursive: missing amount != 0 constraints on ordinary inputs and change outputs in mainnet financial R1CS circuits (ops 48, 64, 65)

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000069` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L7` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_recursive/src/acceptance/trace/native_assets/financial_launch_genesis.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_recursive/src/acceptance/trace/native_assets/financial_launch_genesis.rs#L130-L193) — Op 48 (`CreateLaunch`) ordinary inputs & change output
- [`noid_recursive/src/acceptance/trace/native_assets/financial_nft_funding.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_recursive/src/acceptance/trace/native_assets/financial_nft_funding.rs#L59-L174) — Op 64 (`CreateListing`) ordinary inputs & change output
- [`noid_recursive/src/acceptance/trace/native_assets/financial_listing_purchase.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_recursive/src/acceptance/trace/native_assets/financial_listing_purchase.rs#L55-L169) — Op 65 (`Purchase`) ordinary inputs & change output at ordinal 2
- [`noid_tx/src/native_assets/launch/owner.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_tx/src/native_assets/launch/owner.rs#L43-L59) — native `amount == 0` rejection
- [`noid_tx/src/native_assets/nft_market/owner.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_tx/src/native_assets/nft_market/owner.rs#L38-L54) — native `amount == 0` rejection

## Root Cause & Invariant Violation

Native Rust execution strictly rejects `amount == 0` on all ordinary inputs and outputs of ops `48` (`CreateLaunch`), `64` (`CreateListing`), and `65` (`Purchase`). However, the corresponding mainnet R1CS circuits constrain only `action.root == header.authority` on non-designated ordinary inputs and ordinary change outputs, omitting `require_nonzero(b, &amount, &ordinary)` (unlike op `80` in `funding.rs:232`).

## Impact

Allows a malicious miner/prover to produce a valid recursive `HistoryStep` ZK proof for an op 48, 64, or 65 transaction containing a 0-uNOID change output (or spending a 0-uNOID ordinary UTXO created under `BBH-2026-3-000085`) that native consensus unconditionally rejects, causing a recursive-vs-native consensus divergence.

## Offline Verification

Verified directly across `financial_launch_genesis.rs:130-193, 287-292`, `financial_nft_funding.rs:59-174`, `financial_listing_purchase.rs:85-169`, `launch/owner.rs:43,59`, and `nft_market/owner.rs:38,54`.

## Defensive Remediation

Enforce `require_nonzero(b, &packed.amount.value, &ordinary)` on every live ordinary input and every live ordinary output belonging to ops `48`, `64`, and `65`.

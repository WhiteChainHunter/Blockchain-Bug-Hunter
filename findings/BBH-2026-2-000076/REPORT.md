# [BBH-2026-2-000076] noid_gkr: historical mainnet V3 wallet authorization ZK leakage over GF(2^128) on reused pre-V2.1 addresses

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000076` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L7, L10` |
| **Mainnet Reachable** | No (superseded / historical / library / local) |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_gkr/src/zk_mlecheck.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gkr/src/zk_mlecheck.rs#L102-L124) — `zk_mlecheck_mask_coefficient_weights_for_version` returning `F::ZERO` high limb for V3
- [`noid_gkr/src/zk_auth_capsule.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gkr/src/zk_auth_capsule.rs#L498-L512) — `terminal_pad_groups = 1` for V3
- [`noid_gkr/src/zk_auth_capsule.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gkr/src/zk_auth_capsule.rs#L599-L638) — `certify_terminal_blinding_rank_for_version` rank-1 V3 padding
- [`noid_gkr/src/zk_auth_hiding.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gkr/src/zk_auth_hiding.rs#L556-L572) — `validate_v3_authorization_parameters` omitting joint hiding rank check

## Root Cause & Invariant Violation

Under `OwnerAuthorizationVersion::V3` (active on mainnet for heights `< 279,370`), both `ZkMleCheck` round polynomial coefficients and the 5 `terminal_operand_claims` in `GF(2^256)` are masked by single `GF(2^128)` base-field pads. Dividing by the public `GF(2^256)` challenge (`lambda` or `eq_2047(r)`) cancels the base-field mask identically in the `.hi` coordinate, leaking 110 unmasked round-polynomial projections and **5 exact `GF(2^128)`-linear equations** on the 268-cell Poseidon2b spend-secret trace per V3 proof.

## Impact

Any address that published multiple V3 spends prior to V2.1 (`H279,370`) has permanently leaked linear equations on its 256-bit spending secret (~54 spends suffice for direct Gaussian elimination). `OwnerAuthorizationVersion::V4` (active since `H279,370`) was verified to close both leaks completely via 2-limb `GF(2^256)` Libra masks and rank-2 dual-row terminal blinding.

## Offline Verification

Verified directly at `zk_mlecheck.rs:102-124`, `zk_auth_capsule.rs:498-512, 599-638`, and `zk_auth_hiding.rs:556-572`.

## Defensive Remediation

Publish an advisory instructing users who reused an address across multiple pre-V2.1 (`H < 279,370`) V3 spends to sweep funds to a fresh V4 address, and enforce strict rejection of V3 authorizations across RPC/mempool post-V2.1.

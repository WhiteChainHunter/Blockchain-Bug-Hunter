# [BBH-2026-0-000193] auxpow: validate_with_parent_hash omits coinbase_branch_index == 0, coinbase transaction parsing, and deterministic multi-chain Merkle slot binding

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92) (superseding prior private advisory `GHSA-jf96-hr8h-5968`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000193` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L2` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92)) |

## Affected Code

- [`src/auxpow.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/auxpow.rs#L65-L162) — `validate_with_parent_hash` & `find_commitment` omitting `coinbase_branch_index == 0`, coinbase tx validation, and chain-ID slot verification
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L3540-L3554, L1026-L1049) — `validate_block_header` and `demonstrated_work_target` crediting full AuxPoW work

## Root Cause & Invariant Violation

In `src/auxpow.rs:65-162`, `validate_with_parent_hash` hashes `ap.coinbase_txn` and verifies `compute_merkle_root(&coinbase_txid, &ap.coinbase_branch, ap.coinbase_branch_index) == parent_merkle_root`, without ever checking (1) `ap.coinbase_branch_index == 0`, (2) that `ap.coinbase_txn` is a valid Bitcoin coinbase transaction (`vin.len() == 1`, null prevout `[0;32]:0xffffffff`) with `0xfabe6d6d` appearing strictly inside `vin[0].scriptSig` (`find_commitment` blindly substring-scans raw bytes), or (3) that multi-chain trees (`chain_count > 1`) enforce `blockchain_branch.len() == chain_count.trailing_zeros()`, single magic occurrence, and deterministic chain-ID slot selection (`get_expected_index(chain_id, nonce)`).

## Impact

An attacker with zero SHA-256 mining hardware broadcasts an ordinary Bitcoin `OP_RETURN` transaction containing `0xfabe6d6d || rev(merkle_root) || chain_count || nonce`. Once mined at any Merkle index `k > 0` in any Bitcoin block, the attacker reuses Bitcoin's ~`10^14` PoW to satisfy Irium's full AuxPoW check (and with `chain_count = 1 << 20`, a single Bitcoin tx simultaneously forges valid AuxPoW proofs for `1,048,576` competing Irium blocks/forks).

## Offline Verification

Verified directly in `src/auxpow.rs:65-162` and `src/chain.rs:3540-3554`.

## Defensive Remediation

Require `ap.coinbase_branch_index == 0`; parse `ap.coinbase_txn` strictly as a Bitcoin coinbase transaction (`vin.len() == 1`, null outpoint) and accept `0xfabe6d6d` only once inside `vin[0].scriptSig`; enforce `blockchain_branch.len() == log2(chain_count)` and deterministic `get_expected_index(IRIUM_AUXPOW_CHAIN_ID, merkle_nonce, chain_count)`.

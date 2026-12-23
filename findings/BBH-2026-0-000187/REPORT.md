# [BBH-2026-0-000187] btc_spv / ltc_spv / chain: zero-PoW BTC & LTC SPV header forgery at first post-anchor retarget + missing canonical ancestry check drain all HtlcBtcSwapV1 and HtlcLtcSwapV1 swaps

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92) (superseding prior private advisory `GHSA-jf96-hr8h-5968`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000187` |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L1, L2, L4` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#92](https://github.com/iriumlabs/irium/issues/92)) |

## Affected Code

- [`src/btc_spv.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/btc_spv.rs#L409-L415, L599-L618, L654-L660) — `expected_bits_for_v` and `apply_btc_header_batch` skipping all bits checks at first retarget and inserting non-canonical fork headers
- [`src/ltc_spv.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/ltc_spv.rs#L540-L551, L726-L747, L783-L789) — Identical retarget skip and non-canonical insertion in Litecoin SPV relay
- [`src/pow.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/pow.rs#L13-L25) — `Target::to_target` allowing unconstrained compact-bits exponent up to `0xff` (> 2^256)
- [`src/chain.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/chain.rs#L6219-L6245, L6350-L6376) — `validate_input_script` checking `btc_heights`/`ltc_heights` presence without canonical ancestry against `btc_tip`/`ltc_tip`

## Root Cause & Invariant Violation

Three compounding defects break BTC and LTC SPV verification (both live on mainnet since heights `23_850` and `24_800`): (1) At the first post-anchor retarget boundary (BTC `880_992` from anchor `880_000`; LTC `3_108_672` from anchor `3_106_656` due to Art Forz `-2016-1` lookback), `expected_bits_for_v` returns `Err("expected_bits: retarget window reaches before anchor")`, and both `apply_btc_header_batch` (`src/btc_spv.rs:599-618`) and `apply_ltc_header_batch` (`src/ltc_spv.rs:726-747`) set `expected_bits_opt = None`, skipping all difficulty and max-target checks. (2) `Target::to_target` (`src/pow.rs:13-25`) imposes no upper bound on exponent (`bits = 0xff7fffff` shifts past `2^256`) and does not reject negative sign bits, making any fabricated header satisfy PoW immediately with zero hashpower. (3) Both relays insert staged fork headers into `btc_headers`/`btc_heights` (`ltc_*`) even when `final_work <= current_tip_work`, and `HtlcBtcSwapV1`/`HtlcLtcSwapV1` claim validation (`src/chain.rs:6219-6245, 6350-6376`) checks only `btc_heights.get(&block_hash)` and `tip_height + 1 - proof_height >= confirmations_required`, never verifying canonical ancestry to `btc_tip`/`ltc_tip`.

## Impact

Any swap claimer can relay a single zero-PoW synthetic header at BTC height `880_992` (or LTC `3_108_672`) committing to a fabricated payment transaction and immediately claim the IRM HTLC with zero real BTC/LTC sent (its 0-branch witness fits within 255 bytes). Independently, bug (3) allows claiming swaps using any stale orphaned BTC/LTC block once canonical tip height advances by `confirmations_required`.

## Offline Verification

Verified directly in `src/btc_spv.rs:599-660`, `src/ltc_spv.rs:726-790`, `src/pow.rs:13-25`, `src/activation.rs:71-123`, and `src/chain.rs:6219-6376`.

## Defensive Remediation

1. Pin the exact historical `bits` (or checkpoint hash) for the first post-anchor retarget heights (`880_992` BTC, `3_108_672` LTC) and enforce Bitcoin/Litecoin compact target bounds (`sign == 0`, `exp <= 34`, `target <= pow_limit`) unconditionally in `Target::to_target` and SPV relays. 2. Maintain a canonical `height -> hash` index anchored at `btc_tip`/`ltc_tip` and verify `canonical_hash_at(proof_height) == Some(proof_block_hash)` during `HtlcBtcSwapV1`/`HtlcLtcSwapV1` claim validation.

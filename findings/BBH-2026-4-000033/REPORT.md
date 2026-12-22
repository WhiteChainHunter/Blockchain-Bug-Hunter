# [BBH-2026-4-000033] Defense-in-depth hardening bundle (`ArchivalMutatorSet::batch_remove`, modular BFE coinbase release-date, 64-bit AES-GCM nonces, RPC cookie compare, Identify `observed_addr` & `source_limits` growth)

> **Defensive Security Notice**: This informational report documents defense-in-depth observations identified during static source review at pinned commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`. None of these items represents an active mainnet exploit today; each is a concrete engineering hardening recommendation.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000033` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [Neptune-Crypto/neptune-core](https://github.com/Neptune-Crypto/neptune-core) |
| **Pinned Commit** | `ebfeacf388ebaae1b48bf5e71dc26595e70de749` |
| **Audit Layer(s)** | L4, L9 |
| **Mainnet Reachable** | No *(defense-in-depth / informational)* |
| **Disclosure Mode** | `public_issue` |
| **Status** | `verified` |

## Economic Risk Triage

- **Economic Value Tier**: `None-Hardening`
- **Economic Category**: Cryptographic Hygiene, Constant-Time Comparison & Structural Hardening
- **Reachability & Trigger Threshold**: Currently mitigated by upstream invariants or local-only threat models
- **Estimated Exposure**: None directly; reduces future regression risk across upgrades
- **Recommended Remediation Phase**: `Backlog / Hardening`

## Affected Code

1. [`neptune-archival-mutator-set/src/archival_mutator_set.rs#L175-L200`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-archival-mutator-set/src/archival_mutator_set.rs#L175-L200) (`batch_remove` chunk update assumes no intra-batch duplicate absolute index sets if called directly by downstream library callers)
2. [`neptune-consensus/src/type_scripts/native_currency.rs#L361-L368`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-consensus/src/type_scripts/native_currency.rs#L361-L368) (unchecked Goldilocks field `add` for `timestamp + MINING_REWARD_TIME_LOCK_PERIOD` — currently shielded by block timestamp upper bounds, but relies on external cap rather than explicit overflow check)
3. [`neptune-wallet/src/address/symmetric_key.rs#L194-L222`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-wallet/src/address/symmetric_key.rs#L194-L222) (64-bit `BFieldElement` zero-padded to 96-bit AES-256-GCM nonce under a static symmetric key, with birthday bound ~$2^{32}$ messages; also check viewing-address encryption)
4. [`neptune-core/src/application/rpc/auth.rs#L81-L82`](https://github.com/Neptune-Crypto/neptune-core/blob/ebfeacf388ebaae1b48bf5e71dc26595e70de749/neptune-core/src/application/rpc/auth.rs#L81-L82) (`Cookie` derives `PartialEq`, using non-constant-time slice comparison for the 32-byte RPC auth secret)
5. Single-peer libp2p Identify `observed_addr` trust without multi-peer quorum confirmation and unbounded `source_limits` attempt history vector growth under prolonged churn.

## Root Cause & Hardening Analysis

1. **`ArchivalMutatorSet::batch_remove` intra-batch duplicate assumption**: Callers feeding validated blocks deduplicate inputs upstream, but direct library callers passing duplicate indices inside one batch could double-increment chunk counters; asserting or deduplicating intra-batch index sets makes the AMS API self-defending.
2. **Modular BFE addition in `NativeCurrency` (`native_currency.rs:365-366`)**: Adding `MINING_REWARD_TIME_LOCK_PERIOD` in `BFieldElement` arithmetic wraps modulo $p = 2^{64} - 2^{32} + 1$ if `timestamp` ever approached $p - \text{lock\_period}$. Today's block header timestamp cap prevents reaching $p$, so this is purely defense-in-depth — adding a range check on `timestamp` inside `NativeCurrency` decouples soundness from external block checks.
3. **64-bit AES-GCM nonces under static keys (`symmetric_key.rs:194, 214`)**: AES-GCM loses confidentiality and authenticity catastrophically upon a single `(key, nonce)` reuse. Packing a single 64-bit `BFieldElement` (with 32 trailing zero bits) reduces nonce collision resistance to ~32 bits (~$2^{32}$ ciphertexts per static key). Switching to full 96-bit random nonces (or AES-GCM-SIV / per-message HKDF subkeys) eliminates birthday-bound risk.
4. **Non-constant-time RPC cookie equality (`rpc/auth.rs:81`)**: Replace derived `PartialEq` with `subtle::ConstantTimeEq` inside `Cookie::auth()`.
5. **libp2p `observed_addr` & `source_limits`**: Require $k \ge 3$ distinct peers to corroborate external `observed_addr` before advertising it, and prune/cap per-source attempt timestamps in a ring buffer or time-window counter.

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) for verified source references at commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`.

## Defensive Remediation

Implement the five hardening items listed above incrementally in upcoming maintenance releases; none requires an emergency hotfix or consensus fork (except optional future TASM hardening in item 2).

## Timeline

- **2026-12-22**: Documented during comprehensive 10-layer audit of `ebfeacf388ebaae1b48bf5e71dc26595e70de749` and published as an informational hardening summary.

# Offline Verification — BBH-2026-3-000032

- **Target**: `Neptune-Crypto/neptune-core @ ebfeacf388ebaae1b48bf5e71dc26595e70de749`
- **Environment**: Isolated local Rust verification crate linking workspace crates directly (no mainnet interaction)

## Observed Debug & Release Verification Output

```text
$ cargo run --manifest-path neptune_verify/Cargo.toml
=== 1. Verify AbsoluteIndexSet::aocl_range() u128 overflow (BBH-2026-3-000029) ===
thread 'main' panicked at neptune-mutator-set/src/removal_record/absolute_index_set.rs:193:28:
attempt to add with overflow
[DEBUG] Deserialized AbsoluteIndexSet(min=u128::MAX-5, max_offset=10).aocl_range(): panicked=true
=== 2. Verify BigRational::new_raw unreduced fraction (BBH-2026-3-000032) ===
BigRational::new_raw(4, 2) = 4/2 (reduced=2/1)
ALL GROUP B OFFLINE VERIFICATIONS PASSED

$ cargo run --release --manifest-path neptune_verify/Cargo.toml
=== 1. Verify AbsoluteIndexSet::aocl_range() u128 overflow (BBH-2026-3-000029) ===
[RELEASE] Deserialized AbsoluteIndexSet(min=u128::MAX-5, max_offset=10).aocl_range() = Ok((0, 7))
=== 2. Verify BigRational::new_raw unreduced fraction (BBH-2026-3-000032) ===
BigRational::new_raw(4, 2) = 4/2 (reduced=2/1)
ALL GROUP B OFFLINE VERIFICATIONS PASSED
```


# Offline Verification — BBH-2026-4-000033

- **Target**: `Neptune-Crypto/neptune-core @ ebfeacf388ebaae1b48bf5e71dc26595e70de749`
- **Method**: Direct static code inspection at pinned commit `ebfeacf388ebaae1b48bf5e71dc26595e70de749`.

## Verified References

- `neptune-archival-mutator-set/src/archival_mutator_set.rs:180-198` (`batch_remove` chunk mutation loop)
- `neptune-consensus/src/type_scripts/native_currency.rs:361-368` (`push {MINING_REWARD_TIME_LOCK_PERIOD} add` in Goldilocks BFE arithmetic)
- `neptune-wallet/src/address/symmetric_key.rs:194-195, 214-215` (`[&nonce_bfe.value().to_be_bytes(), [0u8; 4].as_slice()].concat()`)
- `neptune-core/src/application/rpc/auth.rs:81-82` (`#[derive(..., PartialEq, Eq, ...)] pub struct Cookie(CookieBytes)`)

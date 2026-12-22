# Offline Verification — BBH-2026-3-000028

- **Target**: `Neptune-Crypto/neptune-core @ ebfeacf388ebaae1b48bf5e71dc26595e70de749`
- **Environment**: Isolated local unit test specification (no mainnet interaction)

## Regression Test Case

```rust
#[tokio::test]
async fn dbtmap_clear_after_reopen_should_not_panic() {
    let db = NeptuneLevelDb::open_new_test_database(false, None, None, None)
        .await
        .unwrap();
    let db_path = db.path().clone();
    {
        let mut storage = SimpleRustyStorage::new(db);
        let mut map = storage.schema.new_map::<u64, u64>("reopen-map").await;
        map.insert(1, 42).await;
        storage.persist().await;
    }
    let db2 = NeptuneLevelDb::open_test_database(&db_path, true, None, None, None)
        .await
        .unwrap();
    let mut storage2 = SimpleRustyStorage::new(db2);
    let mut map2 = storage2.schema.new_map::<u64, u64>("reopen-map").await;
    map2.restore_or_new().await;
    assert_eq!(map2.len().await, 1);
    // Before fix: panics at dbtvec_private.rs:335 ("there should be some value")
    map2.clear().await;
    assert_eq!(map2.len().await, 0);
}
```

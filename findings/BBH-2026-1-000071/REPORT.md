# [BBH-2026-1-000071] noid_node: permanent live-sync and mining livelock via forged TerminalObjectId pinning and unbounded Busy backoff

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000071` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_p2p/src/header_protocol.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_p2p/src/header_protocol.rs#L234-L243) — `HeaderAnnouncement` / `HeaderInventoryRecord` accepting arbitrary `TerminalObjectId` `byte_digest`
- [`noid_node/src/networking/object_fetcher.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_node/src/networking/object_fetcher.rs#L208-L216) — `start_primary` pinning `job.selected_object`
- [`noid_node/src/networking/object_fetcher.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_node/src/networking/object_fetcher.rs#L568-L611) — `busy_source` keeping `selected_object` pinned with uncapped `busy_responses`
- [`noid_node/src/networking/object_fetcher.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_node/src/networking/object_fetcher.rs#L864-L908) — `unfinished_transport_is_extinct` & `choose_source` filtering out honest peers
- [`noid_node/src/main.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_node/src/main.rs#L5270-L5286) — `admit_exact_suffix_offer` blocking replacement once `has_verified_objects() == true`

## Root Cause & Invariant Violation

`BlockHeader` does not commit to a recursive terminal's `byte_digest`, so a peer can advertise a genuine canonical header + genuine `BlockBodyObjectId` alongside a fabricated `TerminalObjectId`. Once the victim downloads the genuine `BlockBody` (`has_verified_objects() == true`), `admit_exact_suffix_offer` prevents newer heights from replacing `active_suffix_sync`. For the terminal job, `start_primary` pins `job.selected_object = Some(fake_terminal_id)` (tie-broken deterministically by `peer.to_bytes()`). When the peer replies `Busy`, `busy_source` never clears `job.selected_object`, never caps `busy_responses`, and never evicts the source; `choose_source` filters out all honest peers with `source.object != selected`, and `unfinished_transport_is_extinct()` stays `false` forever.

## Impact

A single P2P peer can permanently freeze live block synchronization and halt mining on any mainnet node, directly violating the invariant noted at `noid_node/src/main.rs:15168-15169`.

## Offline Verification

Verified directly at `object_fetcher.rs:198-221, 568-611, 864-908` and `noid_node/src/main.rs:5270-5286, 14762, 15145-15171`.

## Defensive Remediation

Cap consecutive `Busy` responses per job (converting excess `Busy` into `fail_source`/eviction), clear `job.selected_object` (or allow cross-`ObjectId` hedging for the same `ObjectClaimId`) when the pinned object has no ready source, randomize tie-breaking with a per-node secret salt, and enforce a hard wall-clock no-progress timeout on `active_suffix_sync`.

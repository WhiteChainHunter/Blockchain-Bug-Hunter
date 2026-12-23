# [BBH-2026-2-000174] warthog-core: cross-thread data races (Connection::state, APIHeadRequest, APIMiningRequest), HTTP response pointer ABA, unbounded public _miningCache, and startup global_init race

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `warthog-network/core` (`v0.8.22`, commit `96faef49d4`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000174` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [warthog-network/core](https://github.com/warthog-network/core) |
| **Pinned Commit** | `96faef49d44a7f70a7b6e785bd54c237241f7a6e` (`v0.8.22`) |
| **Audit Layer(s)** | `L4, L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/node/asyncio/connection.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/asyncio/connection.cpp#L324, L368) — Unsynchronized `Connection::state` write vs read
- [`src/node/api/interface.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/api/interface.cpp#L112-L238) — `APIHeadRequest` / `APIMiningRequest` mutating fields outside `std::mutex m`
- [`src/node/api/http/endpoint.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/api/http/endpoint.cpp#L42-L71, L377-L389) — `pendingRequests` keyed by raw `HttpResponse*` (ABA)
- [`src/node/chainserver/state/state.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/chainserver/state/state.cpp#L29-L43) — Unbounded `_miningCache.cache` (35 KB per address)
- [`src/node/main.cpp`](https://github.com/warthog-network/core/blob/96faef49d44a7f70a7b6e785bd54c237241f7a6e/src/node/main.cpp#L104-L121) — Spawning HTTP/Stratum threads before `global_init`

## Root Cause & Invariant Violation

Several shared fields are accessed concurrently without mutex/atomics; `pendingRequests` tracks live responses by raw pointer (vulnerable to pointer reuse ABA); `_miningCache` has no size cap on public `/chain/mine/:account`; and `main.cpp` spawns server threads before `global_init()`.

## Impact

Causes C++ undefined behavior under concurrency, potential wrong-client HTTP replies, and memory exhaustion on public API nodes.

## Offline Verification

Verified in `connection.cpp`, `interface.cpp`, `endpoint.cpp`, `state.cpp:29-43`, and `main.cpp:104-121`.

## Defensive Remediation

Synchronize `Connection::state` and API request structs under mutex/atomic, key `pendingRequests` by monotonic `uint64_t` ID, cap `_miningCache`, and run `global_init` before spawning threads.

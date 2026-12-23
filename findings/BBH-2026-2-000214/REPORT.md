# [BBH-2026-2-000214] p2p / irium-wallet: P2P-injected unvalidated feed URLs enable SSRF and OOM in irium-wallet feed-sync plus unbounded discovered_feeds.json growth

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000214` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L6, L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/p2p.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/p2p.rs#L2901-L2935, L5341, L8116) — `record_discovered_feed` accepting any `http://`/`https://` URL with no entry cap
- [`src/bin/irium-wallet.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/irium-wallet.rs#L10503-L10586, L10625-L10664, L10782-L10829) — `feed-sync` following default redirects without private-IP filtering and buffering entire body via `response.bytes().await` before size check

## Root Cause & Invariant Violation

`record_discovered_feed` (`src/p2p.rs:2901-2935`) persists peer-advertised feed URLs into `~/.irium/discovered_feeds.json` after checking only an `http://`/`https://` prefix, with no entry limit. `irium-wallet feed-sync` (`src/bin/irium-wallet.rs:10503-10829`) automatically fetches all stored URLs with default redirect following, no resolved-IP private/loopback/metadata filtering, and buffers the complete HTTP response via `response.bytes().await` before checking `bytes.len() > max_bytes`.

## Impact

Any remote P2P peer can poison `~/.irium/discovered_feeds.json` with internal/metadata URLs or multi-GB endpoints, causing `irium-wallet feed-sync` to perform SSRF or crash with OOM.

## Offline Verification

Verified directly in `src/p2p.rs:2901-2935` and `src/bin/irium-wallet.rs:10503-10829`.

## Defensive Remediation

Resolve hostnames and reject loopback/private/link-local/metadata IPs on initial request and every redirect hop (or disable redirects), stream response chunks with a hard byte limit before buffering, and cap `discovered_feeds.json` entries (e.g., `<= 64`).

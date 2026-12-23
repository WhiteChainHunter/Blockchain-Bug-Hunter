# [BBH-2026-2-000218] network / poawx_gossip: IPv4-mapped IPv6 bypass in PeerDirectory::is_private_or_unroutable and unbounded unauthenticated PoawxRoleGossipCache on testnet/devnet

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Reported via a constructive per-severity upstream GitHub Issue (`github_issue`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000218` |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L6` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`src/network.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/network.rs#L536-L559) — `PeerDirectory::is_private_or_unroutable` omitting `v6.to_ipv4_mapped()`, CGNAT `100.64.0.0/10`, and multicast checks
- [`src/poawx_gossip.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/poawx_gossip.rs#L332-L431) — `PoawxRoleGossipCache` storing unbounded unverified `precommits`/`reveals` on testnet/devnet

## Root Cause & Invariant Violation

(1) `PeerDirectory::is_private_or_unroutable` (`src/network.rs:536-559`) handles `IpAddr::V4` and `IpAddr::V6` separately without unwrapping `v6.to_ipv4_mapped()` (allowing `::ffff:127.0.0.1` and `::ffff:10.0.0.1` past private-IP filters) and omits CGNAT/multicast checks. (2) `PoawxRoleGossipCache` (`src/poawx_gossip.rs:332-431`, active on testnet/devnet) stores incoming `precommits`/`reveals` in unbounded `BTreeMap`s with no ingress signature verification.

## Impact

Remote peers can inject internal/loopback IPv4-mapped IPv6 targets into `PeerDirectory` for outbound dialing, and testnet/devnet nodes suffer memory exhaustion via role gossip.

## Offline Verification

Verified directly in `src/network.rs:536-559` and `src/poawx_gossip.rs:332-431`.

## Defensive Remediation

Unwrap `if let Some(v4) = v6.to_ipv4_mapped()` through the IPv4 private-range filter alongside CGNAT (`100.64.0.0/10`) and multicast checks; verify signatures/eligibility and bound map sizes per height in `PoawxRoleGossipCache`.

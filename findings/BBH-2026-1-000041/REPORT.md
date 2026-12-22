# [BBH-2026-1-000041] z0-qpow / z0-mining: unbounded QPoW::CurrentDifficulty and unverified state_root enable Quantus relay hijack and QPoW lane stall

> **Defensive Security & Disclosure Notice**: Purely defensive white-box audit advisory for `z0-Network/z0` (`v1.1.3+`, commit `d3c5f2315e`). Because `z0-Network/z0` has GitHub Private Vulnerability Reporting disabled (`private-vulnerability-reporting: false`), this advisory is published defensively and reported directly via GitHub Issue to notify maintainers promptly. Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000041` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [z0-Network/z0](https://github.com/z0-Network/z0) |
| **Pinned Commit** | `d3c5f2315ea9fce2138f55a9b8e92aa5362236ba` (`v1.1.3+`) |
| **Audit Layer(s)** | `L3` |
| **Mainnet Reachable** | Yes |
| **Disclosure Mode** | `public_issue` (upstream `private-vulnerability-reporting: false`) |

## Affected Code

- [`crates/z0-qpow/src/relay.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-qpow/src/relay.rs#L126-L152) — Quantus header difficulty & storage proof extraction
- [`crates/z0-mining/src/relay.rs`](https://github.com/z0-Network/z0/blob/d3c5f2315ea9fce2138f55a9b8e92aa5362236ba/crates/z0-mining/src/relay.rs#L653-L680) — `validate_insert_quantus`

## Root Cause & Invariant Violation

`validate_insert_quantus` verifies the Quantus PoW against the difficulty read from a storage proof under the header's own `state_root`, but never checks `v.next_difficulty >= min_difficulty`, never enforces Quantus's per-block difficulty transition clamp between parent and child, and cannot validate `state_root` execution transitions.

## Impact

An attacker who mines a single valid Quantus header can commit a forged `state_root` setting `QPoW::CurrentDifficulty = 1`, then extend an arbitrary-length zero-work Quantus fork inside `z0`'s relay, halting honest QPoW mining (`freshness_n = 25`), bypassing QTC treasury checks, and permanently evicting the real Quantus chain once it lags past `RELAY_WINDOW = 2880`.

## Offline Verification

Verified directly at `crates/z0-qpow/src/relay.rs:126-152` and `crates/z0-mining/src/relay.rs:653-680`.

## Defensive Remediation

Enforce `v.next_difficulty >= min_difficulty` and Quantus's exact per-block difficulty adjustment clamp on every relayed header transition in `validate_insert_quantus`, and reject sudden downward difficulty cliffs.

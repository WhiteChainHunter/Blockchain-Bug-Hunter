# [BBH-2026-1-000202] iriumd / p2p: P2P dispute resolution/escalation and offer-take handlers omit authorized-party and signature verification, enabling terminal dispute forgery, offer hijacking, and disk exhaustion

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000202` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L6, L8` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L33597-L33823) — `process_received_dispute_{raise,evidence,resolved,escalated}` missing agreement party/resolver authorization and escalation signature checks
- [`src/bin/iriumd.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/iriumd.rs#L19930-L20023) — `process_received_offer_take` missing signature verification and skipping empty `seller_pubkey` check
- [`src/p2p.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/p2p.rs#L7527-L7581) — `try_accept_offer_broadcast` rate-limiting by ephemeral `SocketAddr` instead of `IpAddr` and persisting unbounded `~/.irium/offers/`

## Root Cause & Invariant Violation

(1) `process_received_dispute_resolved` (`iriumd.rs:33708-33770`) verifies `r.verify_signature()` only against the attacker's self-declared `signer_address` without checking it matches the agreement's authorized primary/fallback resolver, yet marks the dispute terminally resolved. (2) `process_received_dispute_escalated` (`33773-33823`) performs zero signature or timeout-height verification. (3) `process_received_dispute_raise`/`evidence` (`33597-33706`) accept arbitrary keys and write unbounded files/evidence (up to 32 MiB) to disk. (4) `process_received_offer_take` (`19930-20023`) has no signature verification and skips `seller_pubkey` matching when empty. (5) `try_accept_offer_broadcast` rate-limits by full `SocketAddr` (bypassed on reconnect) with no total disk cap.

## Impact

Any remote P2P peer can unilaterally forge terminal dispute rulings (`release`/`refund`), hijack every open offer as `taken`, and exhaust node disk space.

## Offline Verification

Verified directly in `src/bin/iriumd.rs:19485-20023, 33597-33823` and `src/p2p.rs:7527-7581`.

## Defensive Remediation

Validate all P2P dispute transitions against the stored agreement's authorized party/resolver addresses, chain height, and cryptographic signatures; require valid party signatures and non-empty `seller_pubkey` matching on `OfferTakeNotification`; rate-limit `OfferBroadcast` by `IpAddr` with strict disk/TTL caps.

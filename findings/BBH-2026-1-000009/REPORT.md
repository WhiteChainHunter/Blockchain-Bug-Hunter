# [BBH-2026-1-000009] `core/vertex`: `PastCone.sharedPart` and `DAGDeltaValues` Do Not Check Unspent Status of `latest[seqID]`, Allowing Same-Slot Capital Amplification

> **Defensive Security Notice**: Purely defensive audit advisory for `lunfardo314/proxima` (`v1.9.6`, pre-launch test network). Contains only mathematical invariant analysis and remediation guidance.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000009` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [lunfardo314/proxima](https://github.com/lunfardo314/proxima) |
| **Pinned Commit** | `a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945` (`v1.9.6`) |
| **Audit Layer(s)** | `L3` (PoS / UTXO-DAG Coverage & Oracle Weight Conservation) |
| **Network Scope** | Pre-launch test network |

## Affected Code

- [`core/vertex/past_cone.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/vertex/past_cone.go#L1530-L1555) (`PastCone.sharedPart`)
- [`core/vertex/past_cone.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/core/vertex/past_cone.go#L1750-L1788) (`PastCone.DAGDeltaValues`)
- [`ledger/oracle/oracle.go`](https://github.com/lunfardo314/proxima/blob/a5ef8c4b920947a2a00ec5b7c1e59d68f4db3945/ledger/oracle/oracle.go#L174-L185) (`oracle.Build`)

## Root Cause

Both `sharedPart` (supporting `SharedScore`) and `DAGDeltaValues` (weighting oracle key ranking in `oracle.Build`) key `latest` by `base.ChainID` without requiring the selected sequencer output to remain **unspent** at the end of the past cone:

1. **Same-slot discontinue/originate chain amplification**: Because a sequencer chain may discontinue within a slot and transfer its capital into a newly originated sequencer chain ID (`TransactionPaceSequencer = 6`), the same capital `K` can appear as `latest[C_1], latest[C_2], ..., latest[C_16]` across up to 16 distinct chain IDs within ticks `9..99`, multiplying its summed support in `sharedPart` and its summed declaring capital in `oracle.Build` by up to `16×`.
2. **`ownFinal` fallback double-count in `sharedPart`**: Skipping `ownFinal(vid)` at `past_cone.go:1543` falls back to an earlier spent milestone `ms_a` of the issuer's own chain even after `ownFinal` transferred capital to a second chain `S_2`, counting the same capital twice (`2×`).
3. **Non-declaring transfer amplification in `DAGDeltaValues`**: Skipping milestones with `len(pairs) == 0` at `past_cone.go:1769` lets a sequencer declare with capital `K`, transfer `K` in a subsequent non-declaring milestone to another chain, and declare again with the same `K`.

## Defensive Remediation

- In `sharedPart`, admit a milestone `vid` into `latest` only if its sequencer output is **unspent** in the past cone (zero consumers in `consumersOf[vid][seqIdx]`); exclude `ownFinal`'s chain rather than falling back to a spent predecessor.
- In `DAGDeltaValues`, weight each declaring chain by the capital of its **unspent** tip at the end of the past cone (or `0` if discontinued within the delta).

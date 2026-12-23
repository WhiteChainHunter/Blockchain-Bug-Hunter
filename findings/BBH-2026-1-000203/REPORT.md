# [BBH-2026-1-000203] attestor_bond / irium-wallet: attestor bond locking, cooldown, and slashing rely solely on unvalidated zero-value OP_RETURN tags and local JSON with zero on-chain consensus enforcement

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `iriumlabs/irium` (`v1.9.192`, commit `f125a7793d`). Published openly via public GitHub Issue [iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93) (superseding prior private advisory `GHSA-mjx2-j4gx-vvgw`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000203` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [iriumlabs/irium](https://github.com/iriumlabs/irium) |
| **Pinned Commit** | `f125a7793d954f4609886065c55237c021cf2462` (`v1.9.192`) |
| **Audit Layer(s)** | `L4, L5` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` ([iriumlabs/irium#93](https://github.com/iriumlabs/irium/issues/93)) |

## Affected Code

- [`src/attestor_bond.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/attestor_bond.rs#L1-L150) — `AttestorBondStore` and `IRATB1`/`IRATW1`/`IRATS1` `OP_RETURN` helpers never imported by `chain.rs` or `tx.rs`
- [`src/bin/irium-wallet.rs`](https://github.com/iriumlabs/irium/blob/f125a7793d954f4609886065c55237c021cf2462/src/bin/irium-wallet.rs#L11082-L11456, L11573-L11730) — `handle_attestor_register`, `handle_attestor_withdraw_bond`, and `handle_attestor_slash` sending 0-value `OP_RETURN` while keeping 100% funds in ordinary P2PKH

## Root Cause & Invariant Violation

`attestor_bond` is never wired into `src/chain.rs`, `src/tx.rs`, `src/mempool.rs`, or `src/bin/iriumd.rs`. `handle_attestor_register` creates a 0-value `OP_RETURN` (`IRATB1:<pkh>:<atoms>`) while returning 100% of the balance (minus fee) to a standard P2PKH UTXO and recording the bond only in local `~/.irium/attestor_bonds.json`. `handle_attestor_withdraw_bond` only checks `BOND_COOLDOWN_BLOCKS` against local JSON, and `handle_attestor_slash` only emits a 0-value `IRATS1` `OP_RETURN` and edits the slasher's local JSON, seizing zero atoms on-chain.

## Impact

Dishonest attestors have zero IRM locked on-chain (can spend 100% immediately and cannot be slashed for fraudulent settlement attestations), and any third party can emit spoofed `IRATB1`/`IRATS1` `OP_RETURN` markers for arbitrary PKHs and amounts.

## Offline Verification

Verified directly in `src/attestor_bond.rs:1-150` and `src/bin/irium-wallet.rs:11082-11730`, plus grep confirming zero imports in `src/chain.rs`.

## Defensive Remediation

Implement a consensus-enforced UTXO script type (e.g., `AttestorBondV1`) locking bonded IRM on-chain behind an explicit cooldown timelock and permissionless fraud-proof slashing path.

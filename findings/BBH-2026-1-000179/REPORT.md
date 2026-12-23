# [BBH-2026-1-000179] gui/multisig_view.rs & src/wallet.rs: untrusted PartialTx.multisig_descriptors spoofs 'returns to vault' / [vault change] to conceal complete multisig vault theft

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `scruple-money/scruple` (`v0.1.0`, commit `10c44fbd9c`). Reported via a constructive upstream GitHub Issue (`private-vulnerability-reporting: false` on upstream repository). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-1-000179` |
| **Severity** | `S1` — **High** |
| **Target Repository** | [scruple-money/scruple](https://github.com/scruple-money/scruple) |
| **Pinned Commit** | `10c44fbd9c0508be8382b29768a9abc59e3dbdec` (`v0.1.0`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`gui/src/multisig_view.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/gui/src/multisig_view.rs#L3225-L3357) — `render_cosign_panel` seeding `vault_all_hashes` from untrusted `ptx.multisig_descriptors` and skipping matching outputs
- [`gui/src/multisig.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/gui/src/multisig.rs#L2570-L2589) — `build_spend_celebration_for_hashes` repeating untrusted descriptor seeding
- [`src/wallet.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/wallet.rs#L5581-L5612, L6856-L6864, L6916-L6923) — `validate_and_measure` allowing unreferenced descriptors & `format_inspection_summary` unioning untrusted descriptors

## Root Cause & Invariant Violation

`PartialTx::validate_and_measure` accepts arbitrary unreferenced `multisig_descriptors`, and both `render_cosign_panel` (`gui/src/multisig_view.rs:3225-3301`) and `format_inspection_summary` (`src/wallet.rs:6856-6864`) unconditionally add every hash in untrusted `ptx.multisig_descriptors` into `vault_all_hashes`. Any `xsl2:` output matching `vault_all_hashes` is silently skipped from the recipient list (`continue;`) and rolled into `"... returns to vault"` without displaying its address. Even rejecting unreferenced descriptors alone is insufficient because an attacker can attach a tiny dust input from their 1-of-1 `xsl2:` address.

## Impact

A compromised proposing cosigner can drain 99.99% of an M-of-N vault to their sole-custody `xsl2:` address while the victim's Desktop GUI shows only the decoy payment and `'returns to vault'`.

## Offline Verification

Verified directly in `gui/src/multisig_view.rs:3225-3357`, `gui/src/multisig.rs:2570-2589`, and `src/wallet.rs:5581-5612, 6856-6923`.

## Defensive Remediation

Reject unreferenced descriptors in `validate_and_measure`; in GUI/CLI, classify vault change strictly from locally saved `matched_vault` pools (never untrusted `ptx.multisig_descriptors`), rendering all unmatched outputs explicitly with full address & high-fee warnings.

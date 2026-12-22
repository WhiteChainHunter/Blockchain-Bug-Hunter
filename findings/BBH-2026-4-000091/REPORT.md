# [BBH-2026-4-000091] noid_gui / noid_node / noid_fri / noid_ivc_core / noid_tx: photo-key spec mismatch & missing image limits/zeroize, WalletHandle unwrap panics, unnormalized OS URL launch, and dead unsound code

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `ignotusnemo/parano1d` (`v2.1.1`, commit `6a483f5d95`). Reported privately to upstream via GitHub Private Vulnerability Reporting (`github_private_advisory`). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-4-000091` |
| **Severity** | `S4` — **Info** |
| **Target Repository** | [ignotusnemo/parano1d](https://github.com/ignotusnemo/parano1d) |
| **Pinned Commit** | `6a483f5d9510a7cceec9dbc9df73793f5eda38d2` (`v2.1.1`) |
| **Audit Layer(s)** | `L10, L7` |
| **Mainnet Reachable** | No (superseded / historical / library / local) |
| **Upstream Channel** | `github_private_advisory` |

## Affected Code

- [`noid_gui/src/secret.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gui/src/secret.rs#L15) — domain string `ParanO(1)d` vs `docs/wallet/photo-key.md:21` `Parano1d`; missing `image::Limits` and pixel zeroize (`L85-L105`)
- [`noid_node/src/wallet/mod.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_node/src/wallet/mod.rs#L792-L1231) — 15 `self.inner.lock().unwrap()` calls in `WalletHandle`
- [`noid_gui/src/app.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_gui/src/app.rs#L780-L798) — raw unnormalized website URL passed to `rundll32`/`xdg-open` (`media.rs:192-200`)
- [`noid_fri/src/verifier.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_fri/src/verifier.rs#L24-L232) — dead unsound legacy FRI verifier (zero production callers)
- [`noid_ivc_core/src/verifier.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_ivc_core/src/verifier.rs#L618-L622) — missing `checked_fri_configuration` on untrusted direct-caller `PcsParams`
- [`noid_tx/src/native_assets/profile.rs`](https://github.com/ignotusnemo/parano1d/blob/6a483f5d9510a7cceec9dbc9df73793f5eda38d2/noid_tx/src/native_assets/profile.rs#L8-L33) — retired batch-clearing opcodes left enabled in `profile.rs`

## Root Cause & Invariant Violation

Low-severity hygiene and dead-code issues across GUI, wallet, and legacy library modules: domain separator mismatch between `secret.rs` and `docs/wallet/photo-key.md`, missing `image::Limits`/zeroization on photo-key decode, 15 `.lock().unwrap()` calls in `WalletHandle`, unnormalized URL string passed to OS launchers, dead unsound `noid_fri::verifier::verify` and `noid_core::ntt`, unchecked `PcsParams` in direct `noid_ivc_core` calls, and retired batch-clearing opcodes still listed in `profile.rs`.

## Impact

No direct mainnet consensus or remote funds impact, but creates recovery-tooling footguns, local GUI crash risks, and latent dead-code hazards.

## Offline Verification

Verified directly across all cited source files.

## Defensive Remediation

Align `docs/wallet/photo-key.md` with the production domain string without changing derivation, enforce `image::Limits` and zeroize pixel buffers, replace `.lock().unwrap()` in `WalletHandle`, reject whitespace/quotes and normalize URLs before OS launch, gate/remove dead `noid_fri::verifier::verify` and retired `profile.rs` codes, and validate `checked_fri_configuration` in `noid_ivc_core`.

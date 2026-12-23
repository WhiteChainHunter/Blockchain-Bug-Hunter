# [BBH-2026-3-000185] gui/src/wallet_store.rs: GUI wallet deletion leaves behind <wallet>.ecash/ sidecar directory containing plaintext meta.json and activity.json

> **Defensive Security Notice**: Purely defensive white-box audit advisory for `scruple-money/scruple` (`v0.1.0`, commit `10c44fbd9c`). Reported via a constructive upstream GitHub Issue (`private-vulnerability-reporting: false` on upstream repository). Contains only root-cause analysis, invariant verification, and concrete remediation guidance — no weaponized exploit scripts or live-network attack payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-3-000185` |
| **Severity** | `S3` — **Low** |
| **Target Repository** | [scruple-money/scruple](https://github.com/scruple-money/scruple) |
| **Pinned Commit** | `10c44fbd9c0508be8382b29768a9abc59e3dbdec` (`v0.1.0`) |
| **Audit Layer(s)** | `L10` |
| **Mainnet Reachable** | Yes |
| **Upstream Channel** | `github_issue` |

## Affected Code

- [`gui/src/wallet_store.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/gui/src/wallet_store.rs#L266-L271) — `delete_wallet_files` removing only `.json` and `.lock`
- [`gui/src/dialogs.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/gui/src/dialogs.rs#L1446-L1462) — `Dialog::DeleteWallet` omitting eCash sidecar warning/cleanup
- [`src/ecash/storage.rs`](https://github.com/scruple-money/scruple/blob/10c44fbd9c0508be8382b29768a9abc59e3dbdec/src/ecash/storage.rs#L42-L52) — `ecash_root_dir` sidecar path `<wallet>.ecash/`

## Root Cause & Invariant Violation

`delete_wallet_files` deletes only the wallet `.json` and `.lock` files, leaving `<wallet>.ecash/<seed_fp>/<network>/{meta.json,activity.json,wallet.enc,outgoing.enc}` intact.

## Impact

Plaintext eCash transaction history remains orphaned on disk contrary to user expectations upon wallet deletion.

## Offline Verification

Verified in `gui/src/wallet_store.rs:266-271` and `src/ecash/storage.rs:42-52`.

## Defensive Remediation

Warn if non-zero eCash balance exists in `Dialog::DeleteWallet` and remove `<wallet>.ecash/` after releasing `EcashDirLock` upon confirmed deletion.

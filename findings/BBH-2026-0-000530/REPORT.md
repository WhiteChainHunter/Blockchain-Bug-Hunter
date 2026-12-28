# [BBH-2026-0-000530] Pausing `Vector::send_message` via `TxPause` / `BaseCallFilter` Bypasses `failed_send_message_txs`, Committing Unbacked Bridge Transfers to `data_root` (Total Ethereum Bridge Drain)

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000530` (Local Audit Ref: `AVL-02`) |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**:
  - `runtime/src/impls.rs:781-801, 823` (`TxPauseWhitelistedCalls`, `pallet_tx_pause::Config`, `BaseCallFilter`)
  - `pallets/vector/src/lib.rs:533-559` (`Pallet::send_message`)
  - `runtime/src/transaction_filter.rs:22-52, 101-134` (`HeaderExtensionDataFilter::filter`, `filter_vector_call`)
  - `base/src/header_extension/builder_data.rs:63-80` (`HeaderExtensionBuilderData::from_opaque_extrinsics`)
- **Root Cause**:
  `BaseCallFilter = InsideBoth<Everything, TxPause>` with `TxPauseWhitelistedCalls::contains` returning `false` allows Root (or TechnicalCommittee 5/7 via `Mandate`) to pause `("Vector", "send_message")`. Because no `SignedExtra` checks `BaseCallFilter`, signed `Vector::send_message` extrinsics pass pool validation and `pre_dispatch`, enter `System::ExtrinsicData`, and fail in `RuntimeCall::dispatch` with `System::CallFiltered` **before ever entering `Pallet::send_message`**.
  Because `FAILED_SEND_MSG_ID` is only updated *inside* `Pallet::send_message` (`pallets/vector/src/lib.rs:542-556`), `tx_idx` is **never added** to `failed_send_message_txs`. `filter_vector_call` checks `if failed_transactions.contains(&tx_index)` (`false`) and commits the unexecuted, unbacked `Message::FungibleToken` into `bridged_root` -> `data_root`.
- **Attack Path & Impact**:
  Whenever governance pauses `("Vector", "send_message")` during an emergency/upgrade, any unprivileged user with ~0.1 AVAIL for tx fees submits `Vector::send_message(Message::FungibleToken { asset_id: H256::zero(), amount: <entire_ETH_bridge_vault> }, attacker_eth, domain: 2)`. The tx fails with `System::CallFiltered` (0 AVAIL transferred), `failed_send_message_txs` passes with `[] == []`, GRANDPA finalizes the forged `data_root`, and once attested to Ethereum by VectorX, `kate_queryDataProof` generates a valid Merkle proof draining **100% of Ethereum Vector bridge liquidity**.
  *(Companion flaws: pausing `("DataAvailability", "submit_data")` still commits unexecuted blobs to `data_root`/Kate grid; pausing `("Vector", "failed_send_message_txs")` immediately halts the chain with `BadMandatory`.)*
- **Minimal Remediation**:
  Replace the failure denylist with an explicit **success allowlist** (record `tx_idx` only *after* `do_send_message` succeeds, or hook `SignedExtension::post_dispatch` which runs even on `CallFiltered`). Whitelist `("Vector", "send_message")`, `("Vector", "failed_send_message_txs")`, and `("DataAvailability", "submit_data")` in `TxPauseWhitelistedCalls` and enforce bridge pauses inside `do_send_message` or a `SignedExtension`.

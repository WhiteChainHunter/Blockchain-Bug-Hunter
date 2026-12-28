# [BBH-2026-2-000534] `RlpNodeCodec::decode_plan` Omits `NodeHandlePlan::Inline` Decoding for Embedded Ethereum MPT Nodes (< 32 Bytes), Breaking Valid EIP-1186 Bridge Proofs

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-2-000534` (Local Audit Ref: `AVL-06`) |
| **Severity** | `S2` — **Medium** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**: `patricia-merkle-trie/src/node_codec.rs:89-99, 109-119`; callers `pallets/vector/src/storage_utils.rs:25-84` -> `pallets/vector/src/lib.rs:451-466`.
- **Root Cause**: `decode_plan` unconditionally emits `NodeHandlePlan::Hash` for every non-empty `Extension` and `Branch` child (stripping `i.header_len` and never checking `item.is_list()` or `len < 32`), whereas Ethereum's MPT spec embeds child nodes with RLP length `< 32` bytes inline. (Distinct from excluded PR #856.)
- **Impact**: Valid EIP-1186 proofs containing any inline child node fail with `TrieError::InvalidHash` -> `CannotGetStorageValue`/`CannotGetStorageRoot`, permanently stranding those Ethereum->Avail bridge messages.
- **Minimal Remediation**: Emit `NodeHandlePlan::Inline` when `item.is_list() && i.header_len + i.value_len < 32`, `NodeHandlePlan::Hash` only when `item.is_data() && i.value_len == 32`, and reject malformed handles and non-canonical HP prefixes.

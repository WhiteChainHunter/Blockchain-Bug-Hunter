# [BBH-2026-0-000529] Complete KZG Commitment / DA Verification Bypass (`get_faulty_header` Self-Validation) and Arbitrary Grid Dimension Forgery in `da_block_import`

> **Defensive Security Advisory**: Purely defensive white-box security audit finding for `availproject/avail` (`v2.4.0.1`, pinned commit `c2501a130b`). Sealed strictly as a time-locked proof-of-audit commitment (`AVL-2026`, 6-month embargo through `2027-06-23`). Contains root-cause analysis, violated invariants, and concrete remediation guidance — no exploit scripts or weaponized payloads.

## Advisory Metadata

| Field | Value |
| :--- | :--- |
| **Finding ID** | `BBH-2026-0-000529` (Local Audit Ref: `AVL-01`) |
| **Severity** | `S0` — **Critical** |
| **Target Repository** | [availproject/avail](https://github.com/availproject/avail) |
| **Pinned Commit** | `c2501a130b21e920ce43818c817d33a3c1493256` (`v2.4.0.1`) |

## Technical Analysis & Defensive Remediation

- **Verified Locations**:
  - `node/src/da_block_import.rs:81-111` (`BlockImport::ensure_valid_header_extension`)
  - `node/src/da_block_import.rs:171-179` (`extension_block_len`)
  - `pallets/system/src/native/build_extension_v2.rs:115-145` (`build_extension`)
  - `pallets/system/src/limits.rs:214-229, 272-288` (`BlockLength::with_normal_ratio`, `BlockLength::max_per_class`)
- **Root Cause**:
  `frame-executive`'s `final_checks` verifies `digest`, `state_root`, and `extrinsics_root`, but never checks `header.extension`. Thus `da_block_import::BlockImport::ensure_valid_header_extension` is the sole consensus check validating KZG commitments, matrix dimensions, and `app_lookup` on imported blocks. However, `ensure_valid_header_extension` derives `block_len` directly from the **untrusted imported header's** `extension.rows()` and `extension.cols()` instead of enforcing on-chain `DynamicBlockLength`:
  ```rust
  // node/src/da_block_import.rs:85, 106-109, 171-179
  let block_len = extension_block_len(&block.header.extension)?;
  ...
  let extension = api.build_extension(parent_hash, extrinsics(), data_root, block_len, block_number)?;
  ensure!(block.header.extension == extension, extension_mismatch(&block.header.extension, &extension));
  ```
  `BlockLength::with_normal_ratio` only checks that `cols * rows * 32` does not overflow `u32`, accepting `(0, 0)`, values `< MIN_WIDTH`, non-powers-of-two, and dimensions up to `32768 x 4`. Meanwhile, `build_extension_v2.rs:123-133` catches any `build_grid` / `build_commitment` failure and **silently returns `HeaderExtension::get_faulty_header(data_root, version)`** (`rows = 0, cols = 0, commitment = [], app_lookup = empty`).
- **Attack Path & Impact**:
  1. **Zero-KZG Commitment Bypass**: A single malicious BABE block author includes valid `DataAvailability::submit_data` extrinsics, computes the real `data_root`, replaces `block.header.extension` with `HeaderExtension::get_faulty_header(data_root, HeaderVersion::V3)`, seals the block, and broadcasts it. Every honest validator reads `(0, 0)` from the untrusted header, calls `build_extension` on non-empty `submitted` with `0x0` capacity, triggers `Err` in `build_grid`, gets `HeaderExtension::get_faulty_header(data_root, HeaderVersion::V3)`, and passes `block.header.extension == extension`! Paid rollup DA blobs are finalized by GRANDPA with **zero KZG commitments and empty `app_lookup`**, breaking light-client DAS and `kate_query*` RPCs while still committing `data_root` to L1 Vector attestations.
  2. **Arbitrary Non-Canonical Matrix Reshaping & 128x Header/CPU Amplification**: The author can pick arbitrary `(rows, cols)` (e.g., `cols = 4, rows = 32768`), forcing every validator to compute `2 * 32768 = 65,536` BLS12-381 G1 commitments (~3.14 MB header, 128x normal worst case) and causing `kate_queryProof` / `kate_queryRows` (which use on-chain `api.block_length(at)`) to serve proofs for a mismatched grid shape.
- **Minimal Remediation**:
  Never derive `block_len` from untrusted `block.header.extension`; verify `header.extension` against the authoritative on-chain `DynamicBlockLength` (`api.block_length(...)` or inside `Executive::final_checks`). Explicitly reject non-empty DA blocks whose `header.extension` has `rows == 0 || cols == 0 || commitment.is_empty()` or out-of-range/non-power-of-two dimensions.

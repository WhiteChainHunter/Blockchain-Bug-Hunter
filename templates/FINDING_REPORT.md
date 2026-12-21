# [{{ID}}] {{TITLE}}

> **Defensive Security Notice**: This report is based solely on static source-code analysis, mathematical invariant verification, and isolated offline unit/regression testing at a pinned commit. It contains no mainnet exploit scripts or weaponized payloads.

## Summary

| Field | Value |
| :--- | :--- |
| **Finding ID** | `{{ID}}` |
| **Severity** | `S{{SEVERITY}}` — **{{SEVERITY_LABEL}}** |
| **Target Repository** | [{{ORG}}/{{REPO}}]({{REPO_URL}}) |
| **Pinned Commit** | `{{COMMIT}}` |
| **Audit Layer(s)** | {{LAYERS}} |
| **Mainnet Reachable** | {{MAINNET_REACHABLE}} |
| **Disclosure Mode** | `{{DISCLOSURE_MODE}}` |
| **Status** | `{{STATUS}}` |

## Economic Risk Triage

- **Economic Value Tier**: `{{ECONOMIC_TIER}}`
- **Economic Category**: {{ECONOMIC_CATEGORY}}
- **Reachability & Trigger Threshold**: {{TRIGGER_THRESHOLD}}
- **Estimated Exposure**: {{ESTIMATED_EXPOSURE}}
- **Recommended Remediation Phase**: `{{FIX_PHASE}}`

## Affected Code

- [`<path/to/file>`]({{REPO_URL}}/blob/{{COMMIT}}/<path/to/file>#L1-L20)

## Root Cause & Mathematical Proof

<!-- Explain the violated mathematical or consensus invariant, trace all upstream/downstream defense layers, and show why the check fails. -->

## Offline Verification

See [`verification/verify.md`](./verification/verify.md) for the isolated offline unit/regression test confirming the defect and validating the fix.

## Defensive Remediation

<!-- Provide concrete patch guidance, invariant assertions, and CI negative regression test recommendations. -->

## Timeline

- **{{DATE}}**: Identified, human-confirmed, and verified offline against commit `{{COMMIT}}`.

#!/usr/bin/env python3
"""Allocate a new BBH-YYYY-S-NNNNNN identifier and scaffold findings/<BUG-ID>/."""

from __future__ import annotations

import argparse
import datetime
import json
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
REGISTRY_DIR = REPO_ROOT / "registry"
FINDINGS_DIR = REPO_ROOT / "findings"
TEMPLATES_DIR = REPO_ROOT / "templates"

SEVERITY_LABELS = {
    0: "Critical",
    1: "High",
    2: "Medium",
    3: "Low",
    4: "Info",
}


def render_template(template_text: str, mapping: dict[str, str]) -> str:
    result = template_text
    for key, val in mapping.items():
        result = result.replace("{{" + key + "}}", str(val))
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description="Mint a formal BBH-YYYY-S-NNNNNN ID.")
    parser.add_argument("--severity", type=int, required=True, choices=[0, 1, 2, 3, 4])
    parser.add_argument("--title", required=True)
    parser.add_argument("--org", required=True)
    parser.add_argument("--repo", required=True)
    parser.add_argument("--commit", required=True)
    parser.add_argument("--chain-type", required=True)
    parser.add_argument("--layers", required=True, help="Comma-separated layers, e.g. L1,L4")
    parser.add_argument(
        "--economic-tier",
        required=True,
        choices=["High-Direct", "Medium-Indirect", "None-Hardening"],
    )
    parser.add_argument("--economic-category", required=True)
    parser.add_argument("--mainnet-reachable", action="store_true")
    parser.add_argument("--trigger-threshold", required=True)
    parser.add_argument("--estimated-exposure", required=True)
    parser.add_argument("--fix-phase", required=True)
    parser.add_argument("--redacted", action="store_true", help="Create redacted public placeholder for private disclosure")
    parser.add_argument("--year", type=int, default=datetime.datetime.now(datetime.timezone.utc).year)
    args = parser.parse_args()

    # Enforce responsible disclosure guardrail: live mainnet S0/S1 must default to private redacted mode.
    if args.severity in (0, 1) and args.mainnet_reachable and not args.redacted:
        raise SystemExit(
            "ERROR: Mainnet-reachable S0/S1 findings MUST use --redacted under DISCLOSURE_POLICY.md "
            "until an upstream patch is released."
        )

    counter_path = REGISTRY_DIR / "counter.json"
    counter = json.loads(counter_path.read_text(encoding="utf-8"))
    seq = int(counter["next_id"])
    bug_id = f"BBH-{args.year}-{args.severity}-{seq:06d}"
    today = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")

    target_dir = FINDINGS_DIR / bug_id
    if target_dir.exists():
        raise SystemExit(f"ERROR: Finding directory already exists: {target_dir}")

    layers = [x.strip() for x in args.layers.split(",") if x.strip()]
    disclosure_mode = "private_advisory" if args.redacted else "public_issue"
    channel = "github_private_advisory" if args.redacted else "github_issue"
    status = "reported_private" if args.redacted else "verified"
    repo_url = f"https://github.com/{args.org}/{args.repo}"

    meta = {
        "id": bug_id,
        "severity": args.severity,
        "severity_label": SEVERITY_LABELS[args.severity],
        "title": args.title,
        "redacted": bool(args.redacted),
        "target": {
            "org": args.org,
            "repo": args.repo,
            "url": repo_url,
            "commit": args.commit,
            "chain_type": args.chain_type,
        },
        "audit": {
            "layers": layers,
            "economic_tier": args.economic_tier,
            "economic_category": args.economic_category,
            "mainnet_reachable": bool(args.mainnet_reachable),
            "trigger_threshold": args.trigger_threshold,
            "estimated_exposure": args.estimated_exposure,
            "fix_phase": args.fix_phase,
        },
        "lifecycle": {
            "status": status,
            "disclosure_mode": disclosure_mode,
            "found_at": today,
            "confirmed_at": today,
            "verified_at": today,
            "reported_at": None,
            "fixed_at": None,
            "disclosed_at": None if args.redacted else today,
        },
        "upstream": {
            "channel": channel,
            "url": None,
            "fix_pr": None,
            "fix_commit": None,
        },
        "related_kill_chains": [],
    }

    target_dir.mkdir(parents=True, exist_ok=False)
    (target_dir / "meta.json").write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")

    mapping = {
        "ID": bug_id,
        "TITLE": args.title,
        "SEVERITY": str(args.severity),
        "SEVERITY_LABEL": SEVERITY_LABELS[args.severity],
        "ORG": args.org,
        "REPO": args.repo,
        "REPO_URL": repo_url,
        "COMMIT": args.commit,
        "LAYERS": ", ".join(layers),
        "MAINNET_REACHABLE": "Yes" if args.mainnet_reachable else "No",
        "DISCLOSURE_MODE": disclosure_mode,
        "STATUS": status,
        "ECONOMIC_TIER": args.economic_tier,
        "ECONOMIC_CATEGORY": args.economic_category,
        "TRIGGER_THRESHOLD": args.trigger_threshold,
        "ESTIMATED_EXPOSURE": args.estimated_exposure,
        "FIX_PHASE": args.fix_phase,
        "CHANNEL": channel,
        "REPORTED_AT": "Pending",
        "DATE": today,
    }

    if args.redacted:
        tmpl = (TEMPLATES_DIR / "REDACTED_ADVISORY.md").read_text(encoding="utf-8")
        (target_dir / "REPORT.md").write_text(render_template(tmpl, mapping), encoding="utf-8")
    else:
        (target_dir / "verification").mkdir(exist_ok=True)
        (target_dir / "upstream").mkdir(exist_ok=True)
        report_tmpl = (TEMPLATES_DIR / "FINDING_REPORT.md").read_text(encoding="utf-8")
        issue_tmpl = (TEMPLATES_DIR / "UPSTREAM_ISSUE_EN.md").read_text(encoding="utf-8")
        (target_dir / "REPORT.md").write_text(render_template(report_tmpl, mapping), encoding="utf-8")
        (target_dir / "upstream" / "issue_draft.md").write_text(
            render_template(issue_tmpl, mapping), encoding="utf-8"
        )
        (target_dir / "verification" / "verify.md").write_text(
            f"# Offline Verification — {bug_id}\n\n"
            f"- **Target**: `{args.org}/{args.repo} @ {args.commit}`\n"
            f"- **Environment**: Isolated local test harness (no mainnet interaction)\n\n"
            f"## Reproduction Steps\n\n<!-- Fill exact offline test command and observed output. -->\n",
            encoding="utf-8",
        )

    counter["next_id"] = seq + 1
    counter_path.write_text(json.dumps(counter, indent=2) + "\n", encoding="utf-8")

    findings_path = REGISTRY_DIR / "findings.json"
    registry = json.loads(findings_path.read_text(encoding="utf-8"))
    registry["updated_at"] = today
    registry["findings"].append(meta)
    findings_path.write_text(json.dumps(registry, indent=2) + "\n", encoding="utf-8")

    print(f"Allocated {bug_id} -> {target_dir}")


if __name__ == "__main__":
    main()

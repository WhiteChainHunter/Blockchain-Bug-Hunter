#!/usr/bin/env python3
"""Render README.md dashboard tables and docs/data.json from registry/."""

from __future__ import annotations

import datetime
import json
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
REGISTRY_DIR = REPO_ROOT / "registry"
DOCS_DIR = REPO_ROOT / "docs"
README_PATH = REPO_ROOT / "README.md"

BEGIN_MARKER = "<!-- BEGIN_AUTO_DASHBOARD -->"
END_MARKER = "<!-- END_AUTO_DASHBOARD -->"

SEV_BADGE = {
    0: "`S0` Critical",
    1: "`S1` High",
    2: "`S2` Medium",
    3: "`S3` Low",
    4: "`S4` Info",
}


def build_readme_section(projects: list[dict], findings: list[dict]) -> str:
    counts = {i: 0 for i in range(5)}
    fixed_only = 0
    ack_only = 0
    resolved_count = 0
    for f in findings:
        sev = int(f["severity"])
        counts[sev] = counts.get(sev, 0) + 1
        st = f["lifecycle"]["status"]
        if st == "fixed":
            fixed_only += 1
        elif st == "acknowledged":
            ack_only += 1
        if st in ("fixed", "disclosed"):
            resolved_count += 1

    lines = [
        BEGIN_MARKER,
        "## Live Audit & Findings Dashboard",
        "",
        "| Audited Projects | Total Verified Findings | `S0` Critical | `S1` High | `S2` Medium | `S3` Low | `S4` Info | Fixed (Official) | Acknowledged | Fixed / Disclosed |",
        "| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |",
        f"| **{len(projects)}** | **{len(findings)}** | **{counts[0]}** | **{counts[1]}** | **{counts[2]}** | **{counts[3]}** | **{counts[4]}** | **{fixed_only}** | **{ack_only}** | **{resolved_count}** |",
        "",
        "### Audited Protocols",
        "",
    ]

    if not projects:
        lines.append("*No protocols published yet. Audits are added after human review and offline verification.*")
    else:
        lines.extend([
            "| Protocol | Chain Type | Audited Commit | Repo Updated | Audit Date | Status | Report / Official Fix |",
            "| :--- | :--- | :---: | :---: | :---: | :---: | :--- |",
        ])
        for p in projects:
            repo_link = f"[{p['org']}/{p['repo']}]({p['url']})"
            short_sha = p["audited_commit"][:10]
            repo_upd = p.get("repo_updated_at") or "—"
            report_cell = (
                f"[Audit Report](./{p['audit_report_path']})"
                if p.get("audit_report_path")
                else "In Progress"
            )
            if p.get("fix_release") and p.get("fix_release_url"):
                report_cell += f" · [Fix `{p['fix_release']}`]({p['fix_release_url']})"
            lines.append(
                f"| {repo_link} | {p['chain_type']} | `{short_sha}` | {repo_upd} | {p['audited_at']} | `{p['status']}` | {report_cell} |"
            )

    lines.extend(["", "### Verified Findings Index", ""])
    if not findings:
        lines.append("*No findings published yet.*")
    else:
        lines.extend([
            "| ID | Severity | Protocol | Layer(s) | Mainnet | Disclosure | Status | Upstream |",
            "| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |",
        ])
        for f in sorted(findings, key=lambda x: x["id"]):
            fid = f["id"]
            sev = SEV_BADGE[int(f["severity"])]
            proto = f"{f['target']['org']}/{f['target']['repo']}"
            layers = ", ".join(f["audit"]["layers"]) or "—"
            mainnet = "Yes" if f["audit"]["mainnet_reachable"] else "No"
            enc = f.get("encryption") or {}
            if enc.get("sealed"):
                disc = f"Encrypted (`{enc.get('key_id', 'SEALED')}` · {enc.get('unlock_after', '7d')})"
            elif f.get("redacted"):
                disc = "Redacted (Private)"
            else:
                disc = "Public"
            status = f"`{f['lifecycle']['status']}`"
            up = f["upstream"]
            up_url = up.get("url")
            up_parts = []
            if up_url:
                up_parts.append(f"[Link]({up_url})")
            fix_commit = up.get("fix_commit")
            fix_release = up.get("fix_release")
            fix_release_url = up.get("fix_release_url")
            if fix_commit:
                fix_label = (
                    f"Fix `{fix_release}` (`{fix_commit[:7]}`)"
                    if fix_release
                    else f"Fix `{fix_commit[:7]}`"
                )
                up_parts.append(f"[{fix_label}]({f['target']['url']}/commit/{fix_commit})")
            elif fix_release_url:
                up_parts.append(f"[Fix `{fix_release or 'Release'}`]({fix_release_url})")
            upstream = " · ".join(up_parts) if up_parts else "Pending"
            lines.append(
                f"| [`{fid}`](./findings/{fid}/REPORT.md) | {sev} | `{proto}` | {layers} | {mainnet} | {disc} | {status} | {upstream} |"
            )

    lines.extend(["", END_MARKER])
    return "\n".join(lines)


def main() -> None:
    projects_data = json.loads((REGISTRY_DIR / "projects.json").read_text(encoding="utf-8"))
    findings_data = json.loads((REGISTRY_DIR / "findings.json").read_text(encoding="utf-8"))
    sponsors_path = REGISTRY_DIR / "sponsors.json"
    sponsors_data = json.loads(sponsors_path.read_text(encoding="utf-8")) if sponsors_path.exists() else {}
    projects = projects_data.get("projects", [])
    findings = findings_data.get("findings", [])
    sponsors = sponsors_data.get("sponsors", [])

    # 1. Update README.md
    readme = README_PATH.read_text(encoding="utf-8")
    if BEGIN_MARKER not in readme or END_MARKER not in readme:
        raise SystemExit("README.md is missing auto-dashboard markers.")
    before = readme.split(BEGIN_MARKER, 1)[0]
    after = readme.split(END_MARKER, 1)[1]
    updated_readme = before + build_readme_section(projects, findings) + after
    README_PATH.write_text(updated_readme, encoding="utf-8")

    # 2. Generate docs/data.json for GitHub Pages interactive dashboard
    DOCS_DIR.mkdir(exist_ok=True)
    layer_counts = {f"L{i}": 0 for i in range(1, 11)}
    sev_counts = {str(i): 0 for i in range(5)}
    for f in findings:
        sev_counts[str(f["severity"])] += 1
        for layer in f["audit"]["layers"]:
            if layer in layer_counts:
                layer_counts[layer] += 1

    site_payload = {
        "generated_at": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "repository": "WhiteChainHunter/Blockchain-Bug-Hunter",
        "stats": {
            "total_projects": len(projects),
            "total_findings": len(findings),
            "by_severity": sev_counts,
            "by_layer": layer_counts,
            "fixed": sum(
                1 for f in findings if f["lifecycle"]["status"] == "fixed"
            ),
            "acknowledged": sum(
                1 for f in findings if f["lifecycle"]["status"] == "acknowledged"
            ),
            "false_positive": sum(
                1 for f in findings if f["lifecycle"]["status"] == "false_positive"
            ),
            "fixed_or_disclosed": sum(
                1 for f in findings if f["lifecycle"]["status"] in ("fixed", "disclosed")
            ),
            "embargoed_private": sum(1 for f in findings if f.get("redacted")),
        },
        "projects": projects,
        "findings": findings,
        "sponsors": sponsors,
    }
    (DOCS_DIR / "data.json").write_text(json.dumps(site_payload, indent=2) + "\n", encoding="utf-8")
    print(f"Rendered README.md and docs/data.json ({len(projects)} projects, {len(findings)} findings, {len(sponsors)} sponsors).")


if __name__ == "__main__":
    main()

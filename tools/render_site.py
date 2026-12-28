#!/usr/bin/env python3
"""Render README.md dashboard tables and docs/data.json from registry/."""

from __future__ import annotations

import copy
import datetime
import json
import re
from pathlib import Path

GHSA_RE = re.compile(r"GHSA-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}", re.IGNORECASE)
PRIVATE_ADVISORY_KEYS = ("ghsa_id", "mirror_ghsa_id", "mirror_ghsa_url", "prior_ghsa_id")

REPO_ROOT = Path(__file__).resolve().parent.parent
REGISTRY_DIR = REPO_ROOT / "registry"
DOCS_DIR = REPO_ROOT / "docs"
README_PATH = REPO_ROOT / "README.md"

BEGIN_MARKER = "<!-- BEGIN_AUTO_DASHBOARD -->"
END_MARKER = "<!-- END_AUTO_DASHBOARD -->"


def build_readme_section(projects: list[dict], findings: list[dict]) -> str:
    counts = {i: 0 for i in range(5)}
    fixed_only = 0
    ack_only = 0
    disputed_only = 0
    fp_only = 0
    sealed_total = 0
    by_project: dict[tuple[str, str], list[dict]] = {}

    for f in findings:
        sev = int(f["severity"])
        counts[sev] = counts.get(sev, 0) + 1
        st = f["lifecycle"]["status"]
        if st == "fixed":
            fixed_only += 1
        elif st == "acknowledged":
            ack_only += 1
        elif st == "disputed":
            disputed_only += 1
            if f["lifecycle"].get("acknowledged"):
                ack_only += 1
        elif st == "false_positive":
            fp_only += 1
        if (f.get("encryption") or {}).get("sealed") or f.get("redacted"):
            sealed_total += 1
        key = (f["target"]["org"], f["target"]["repo"])
        by_project.setdefault(key, []).append(f)

    extra_notes = []
    if disputed_only > 0:
        extra_notes.append(f"**{disputed_only}** upstream-disputed")
    if fp_only > 0:
        extra_notes.append(f"**{fp_only}** false positive")
    fp_note = (" · " + " · ".join(extra_notes)) if extra_notes else ""

    lines = [
        BEGIN_MARKER,
        "## Live Audit Summary",
        "",
        "| Projects | Findings | `S0` Critical | `S1` High | `S2` Medium | `S3` Low | `S4` Info | Fixed | Acknowledged | Sealed |",
        "| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |",
        f"| **{len(projects)}** | **{len(findings)}** | **{counts[0]}** | **{counts[1]}** | **{counts[2]}** | **{counts[3]}** | **{counts[4]}** | **{fixed_only}** | **{ack_only}** | **{sealed_total}** |",
        "",
        f"> Browse, search, and filter all **{len(findings)} findings** (including per-commit fix links{fp_note}) on the **[Live Observatory](https://whitechainhunter.github.io/Blockchain-Bug-Hunter/)** or in [`registry/findings.json`](./registry/findings.json).",
        "",
        "### Audited Protocols",
        "",
    ]

    if not projects:
        lines.append("*No protocols published yet. Audits are added after human review and offline verification.*")
    else:
        lines.extend([
            "| Protocol | Commit | Findings | Status / Disclosure | Report & Fix |",
            "| :--- | :---: | :---: | :--- | :--- |",
        ])
        for p in projects:
            repo_link = f"[{p['org']}/{p['repo']}]({p['url']})"
            short_sha = p["audited_commit"][:8]
            pf = by_project.get((p["org"], p["repo"]), [])
            total = len(pf)
            s0 = sum(1 for x in pf if int(x["severity"]) == 0)
            s1 = sum(1 for x in pf if int(x["severity"]) == 1)
            sev_bits = []
            if s0:
                sev_bits.append(f"S0:{s0}")
            if s1:
                sev_bits.append(f"S1:{s1}")
            findings_cell = f"**{total}** (`{' '.join(sev_bits)}`)" if sev_bits else f"**{total}**"

            p_fixed = sum(1 for x in pf if x["lifecycle"]["status"] == "fixed")
            p_ack = sum(1 for x in pf if x["lifecycle"]["status"] == "acknowledged")
            p_disputed = sum(1 for x in pf if x["lifecycle"]["status"] == "disputed")
            p_fp = sum(1 for x in pf if x["lifecycle"]["status"] == "false_positive")
            p_wontfix = sum(1 for x in pf if x["lifecycle"]["status"] == "wontfix")
            p_sealed = [x for x in pf if (x.get("encryption") or {}).get("sealed")]
            p_redacted_unsealed = [
                x for x in pf if x.get("redacted") and not (x.get("encryption") or {}).get("sealed")
            ]

            status_parts = []
            if p_fixed:
                status_parts.append(f"**{p_fixed} Fixed**")
            if p_ack:
                status_parts.append(f"{p_ack} Ack")
            if p_disputed:
                status_parts.append(f"{p_disputed} Ack · Disputed")
            if p_fp:
                status_parts.append(f"{p_fp} FP")
            if p_wontfix:
                status_parts.append(f"{p_wontfix} Intended")
            if p_sealed:
                unlock_dates = sorted({
                    str((x.get("encryption") or {}).get("unlock_after") or "15d")
                    for x in p_sealed
                })
                date_str = ", ".join(unlock_dates)
                if len(p_sealed) == total:
                    status_parts.append(f"Sealed (`{date_str}`)")
                else:
                    status_parts.append(f"{len(p_sealed)} Sealed (`{date_str}`)")
            elif p_redacted_unsealed:
                status_parts.append(f"{len(p_redacted_unsealed)} Redacted")
            elif p_disputed:
                status_parts.append("Public")
            if not status_parts:
                status_parts.append("Public")

            report_cell = (
                f"[Report](./{p['audit_report_path']})"
                if p.get("audit_report_path")
                else "In Progress"
            )
            if p.get("fix_release") and p.get("fix_release_url"):
                report_cell += f" · [Fix `{p['fix_release']}`]({p['fix_release_url']})"

            lines.append(
                f"| {repo_link} | `{short_sha}` | {findings_cell} | {' · '.join(status_parts)} | {report_cell} |"
            )

    lines.extend([
        "",
        "### Full Findings Index",
        "",
        "To keep this README concise as coverage scales, the full per-finding table is maintained in the **[Interactive Dashboard](https://whitechainhunter.github.io/Blockchain-Bug-Hunter/)**, per-protocol `AUDIT_REPORT.md` files under [`audits/`](./audits/), individual dossiers under [`findings/`](./findings/), and [`registry/findings.json`](./registry/findings.json).",
        "",
        END_MARKER,
    ])
    return "\n".join(lines)


def is_private_advisory(finding: dict) -> bool:
    up = finding.get("upstream") or {}
    if up.get("advisory_public") is True:
        return False
    if up.get("pvr_submitted") is True or up.get("channel") == "github_private_advisory":
        return True
    url = str(up.get("url") or "")
    return "/security/advisories/" in url or bool(GHSA_RE.search(url))


def sanitize_finding_for_site(finding: dict) -> dict:
    """Return a public-safe finding copy for docs/data.json without private GHSA identifiers."""
    sf = copy.deepcopy(finding)
    up = sf.get("upstream")
    if isinstance(up, dict):
        pvr = is_private_advisory(sf)
        for k in PRIVATE_ADVISORY_KEYS:
            up.pop(k, None)
        if pvr:
            up["url"] = None
            up["pvr_submitted"] = True
        else:
            url = str(up.get("url") or "")
            if "/security/advisories/" in url or GHSA_RE.search(url):
                up["url"] = None
    return sf


def main() -> None:
    projects_data = json.loads((REGISTRY_DIR / "projects.json").read_text(encoding="utf-8"))
    findings_data = json.loads((REGISTRY_DIR / "findings.json").read_text(encoding="utf-8"))
    donors_path = REGISTRY_DIR / "donors.json"
    legacy_sponsors_path = REGISTRY_DIR / "sponsors.json"
    if donors_path.exists():
        donors_data = json.loads(donors_path.read_text(encoding="utf-8"))
        raw_donors = donors_data.get("donors", [])
    elif legacy_sponsors_path.exists():
        donors_data = json.loads(legacy_sponsors_path.read_text(encoding="utf-8"))
        raw_donors = donors_data.get("donors", donors_data.get("sponsors", []))
    else:
        raw_donors = []
    projects = projects_data.get("projects", [])
    findings = findings_data.get("findings", [])
    donors = [
        {
            k: d[k]
            for k in ("name", "url", "icon", "date")
            if d.get(k)
        }
        for d in raw_donors
        if d.get("name")
    ]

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
    layer_counts = {f"L{i}": 0 for i in range(1, 9)}
    sev_counts = {str(i): 0 for i in range(5)}
    for f in findings:
        sev_counts[str(f["severity"])] += 1
        for layer in f["audit"]["layers"]:
            layer_counts[layer] = layer_counts.get(layer, 0) + 1

    site_findings = [sanitize_finding_for_site(f) for f in findings]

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
                1
                for f in findings
                if f["lifecycle"]["status"] == "acknowledged"
                or (f["lifecycle"]["status"] == "disputed" and f["lifecycle"].get("acknowledged"))
            ),
            "disputed": sum(
                1 for f in findings if f["lifecycle"]["status"] == "disputed"
            ),
            "pvr_submitted": sum(
                1
                for f in findings
                if f["lifecycle"]["status"] == "pvr_submitted"
                or (f["lifecycle"]["status"] == "reported_private" and is_private_advisory(f))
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
        "findings": site_findings,
        "donors": donors,
    }
    (DOCS_DIR / "data.json").write_text(json.dumps(site_payload, indent=2) + "\n", encoding="utf-8")
    print(f"Rendered README.md and docs/data.json ({len(projects)} projects, {len(findings)} findings, {len(donors)} donors).")


if __name__ == "__main__":
    main()

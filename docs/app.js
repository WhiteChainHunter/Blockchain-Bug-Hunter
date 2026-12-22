(() => {
  const REPO_BLOB = "https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter/blob/main";

  const SEVERITIES = [
    { code: 0, label: "S0 · Critical", color: "#ef4444", pill: "pill-s0" },
    { code: 1, label: "S1 · High", color: "#f97316", pill: "pill-s1" },
    { code: 2, label: "S2 · Medium", color: "#eab308", pill: "pill-s2" },
    { code: 3, label: "S3 · Low", color: "#38bdf8", pill: "pill-s3" },
    { code: 4, label: "S4 · Info", color: "#94a3b8", pill: "pill-s4" },
  ];

  const STATUSES = [
    { code: "verified", label: "Verified", color: "#38bdf8" },
    { code: "reported_private", label: "Private", color: "#a78bfa" },
    { code: "issue_opened", label: "Issue Opened", color: "#eab308" },
    { code: "acknowledged", label: "Acknowledged", color: "#818cf8" },
    { code: "fixed", label: "Fixed", color: "#10b981" },
    { code: "disclosed", label: "Disclosed", color: "#34d399" },
  ];

  const STATUS_LABELS = Object.fromEntries(STATUSES.map((s) => [s.code, s.label]));

  const state = {
    data: null,
    search: "",
    severity: "",
    status: "",
    project: "",
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function statusPill(status, redacted) {
    const text = STATUS_LABELS[status] || status;
    if (status === "fixed" || status === "disclosed") {
      return `<span class="pill pill-ok">${esc(text)}</span>`;
    }
    if (redacted || status === "reported_private") {
      return `<span class="pill pill-priv">${esc(text)}</span>`;
    }
    if (status === "issue_opened") {
      return `<span class="pill pill-s2">${esc(text)}</span>`;
    }
    if (status === "verified" || status === "acknowledged") {
      return `<span class="pill pill-s3">${esc(text)}</span>`;
    }
    return `<span class="pill pill-neutral">${esc(text)}</span>`;
  }

  function projectStatusPill(status) {
    const s = String(status || "").toLowerCase();
    if (s === "audited" || s === "completed" || s === "done") {
      return `<span class="pill pill-ok">${esc(status)}</span>`;
    }
    if (s === "in_progress" || s === "auditing") {
      return `<span class="pill pill-s3">${esc(status)}</span>`;
    }
    return `<span class="pill pill-neutral">${esc(status)}</span>`;
  }

  function renderKPIs(data) {
    const s = data.stats;
    const synced = (data.generated_at || "").replace("T", " ").replace("Z", " UTC");
    document.getElementById("last-updated").textContent = synced ? `Updated ${synced}` : "Synced";
    document.getElementById("kpi-projects").textContent = s.total_projects;
    document.getElementById("kpi-findings").textContent = s.total_findings;
    document.getElementById("kpi-s0").textContent = s.by_severity["0"] || 0;
    document.getElementById("kpi-s1").textContent = s.by_severity["1"] || 0;
    document.getElementById("kpi-fixed").textContent = s.fixed_or_disclosed || 0;
    document.getElementById("kpi-embargo").textContent = s.embargoed_private || 0;
  }

  function renderSeverityBars(data) {
    const container = document.getElementById("severity-bars");
    const total = Math.max(data.stats.total_findings, 1);
    container.innerHTML = SEVERITIES.map((sev) => {
      const count = data.stats.by_severity[String(sev.code)] || 0;
      const pct = Math.round((count / total) * 100);
      const active = state.severity === String(sev.code) ? "active" : "";
      return `
        <div class="sev-row ${active}" data-sev="${sev.code}" title="Filter by ${sev.label}">
          <span class="pill ${sev.pill}">${sev.label}</span>
          <div class="sev-track">
            <div class="sev-fill" style="width:${pct}%; background:${sev.color}"></div>
          </div>
          <span class="sev-count">${count}</span>
        </div>
      `;
    }).join("");

    container.querySelectorAll(".sev-row").forEach((row) => {
      row.addEventListener("click", () => {
        const val = row.getAttribute("data-sev");
        state.severity = state.severity === val ? "" : val;
        document.getElementById("severity-filter").value = state.severity;
        renderSeverityBars(data);
        renderFindings();
      });
    });
  }

  function renderStatusGrid(data) {
    const container = document.getElementById("status-grid");
    const counts = {};
    (data.findings || []).forEach((f) => {
      const st = (f.lifecycle && f.lifecycle.status) || "";
      counts[st] = (counts[st] || 0) + 1;
    });

    container.innerHTML = STATUSES.map((st) => {
      const count = counts[st.code] || 0;
      const active = state.status === st.code ? "active" : "";
      return `
        <div class="status-chip ${active}" data-status="${st.code}" title="Filter by ${st.label}">
          <div class="status-chip-top">
            <span class="status-dot" style="background:${st.color}; box-shadow:0 0 8px ${st.color};"></span>
            <span class="status-chip-count">${count}</span>
          </div>
          <div class="status-chip-name">${esc(st.label)}</div>
        </div>
      `;
    }).join("");

    container.querySelectorAll(".status-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const val = chip.getAttribute("data-status");
        state.status = state.status === val ? "" : val;
        document.getElementById("status-filter").value = state.status;
        renderStatusGrid(data);
        renderFindings();
      });
    });
  }

  function renderProjects(data) {
    const grid = document.getElementById("projects-grid");
    const projects = data.projects || [];
    if (projects.length === 0) {
      grid.innerHTML = `<div class="empty-card">No audited projects yet.</div>`;
      return;
    }

    grid.innerHTML = projects.map((p) => {
      const fullName = `${p.org}/${p.repo}`;
      const pFindings = (data.findings || []).filter(
        (f) => f.target.org === p.org && f.target.repo === p.repo
      );
      const counts = [0, 0, 0, 0, 0];
      pFindings.forEach((f) => { counts[f.severity] = (counts[f.severity] || 0) + 1; });
      const badges = counts
        .map((c, idx) => (c > 0 ? `<span class="pill pill-s${idx}">S${idx}: ${c}</span>` : ""))
        .filter(Boolean)
        .join("") || `<span class="pill pill-neutral">0 findings</span>`;

      const reportLink = p.audit_report_path
        ? `<a href="${REPO_BLOB}/${esc(p.audit_report_path)}" target="_blank" rel="noopener">Audit Report →</a>`
        : "";
      const active = state.project === fullName ? "active" : "";

      return `
        <article class="project-card ${active}">
          <div class="project-top">
            <div>
              <div class="project-name">${esc(fullName)}</div>
              <div class="project-meta">
                <span>${esc(p.chain_type)}</span>
                <span>·</span>
                <span><code>${esc((p.audited_commit || "").slice(0, 10))}</code></span>
                <span>·</span>
                <span>${esc(p.audited_at)}</span>
              </div>
            </div>
            ${projectStatusPill(p.status)}
          </div>
          <div class="project-badges">${badges}</div>
          <div class="project-actions">
            <a href="${esc(p.url)}" target="_blank" rel="noopener">Repo ↗</a>
            ${reportLink}
            <button type="button" class="link-btn" data-project="${esc(fullName)}">${active ? "Clear filter" : "Filter"}</button>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = btn.getAttribute("data-project");
        state.project = state.project === proj ? "" : proj;
        renderProjects(data);
        renderFindings();
      });
    });
  }

  function renderFindings() {
    const tbody = document.getElementById("findings-tbody");
    const banner = document.getElementById("active-filter-banner");
    const findings = (state.data && state.data.findings) || [];

    const q = state.search.trim().toLowerCase();
    const filtered = findings.filter((f) => {
      if (state.severity !== "" && String(f.severity) !== state.severity) return false;
      if (state.status !== "" && f.lifecycle.status !== state.status) return false;
      if (state.project !== "" && `${f.target.org}/${f.target.repo}` !== state.project) return false;
      if (q) {
        const hay = [f.id, f.title, f.target.org, f.target.repo].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const activeFilters = [];
    if (state.project !== "") activeFilters.push(`Project: ${state.project}`);
    if (state.severity !== "") activeFilters.push(`Severity: S${state.severity}`);
    if (state.status !== "") activeFilters.push(`Status: ${STATUS_LABELS[state.status] || state.status}`);
    if (q) activeFilters.push(`Query: "${state.search}"`);

    if (activeFilters.length > 0) {
      banner.classList.remove("hidden");
      banner.textContent = `Filtered (${filtered.length}/${findings.length}): ${activeFilters.join(" · ")}`;
    } else {
      banner.classList.add("hidden");
    }

    if (filtered.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align:center; padding:28px; color:var(--muted);">
            ${findings.length === 0 ? "No findings yet." : "No matching findings."}
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtered
      .slice()
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((f) => {
        const sev = SEVERITIES[f.severity] || SEVERITIES[4];
        const isSealed = Boolean(f.encryption && f.encryption.sealed);
        const titleCell = isSealed
          ? `<span class="pill pill-priv">Encrypted · ${esc(f.encryption.unlock_after || "7d")}</span> ${esc(f.title)}`
          : f.redacted
            ? `<span class="pill pill-priv">Redacted</span> ${esc(f.title)}`
            : esc(f.title);
        const mainnet = f.audit && f.audit.mainnet_reachable
          ? `<span class="pill pill-s0">Yes</span>`
          : `<span class="pill pill-neutral">No</span>`;
        const reportUrl = `${REPO_BLOB}/findings/${encodeURIComponent(f.id)}/REPORT.md`;
        const encLink = isSealed
          ? ` · <a href="${REPO_BLOB}/findings/${encodeURIComponent(f.id)}/REPORT.enc.json" target="_blank" rel="noopener">Ciphertext</a>`
          : "";
        const upLabel = (f.upstream && f.upstream.channel === "github_private_advisory") ? "Advisory ↗" : "Issue ↗";
        const upstreamLink = f.upstream && f.upstream.url
          ? ` · <a href="${esc(f.upstream.url)}" target="_blank" rel="noopener">${upLabel}</a>`
          : "";

        return `
          <tr>
            <td><code>${esc(f.id)}</code></td>
            <td><span class="pill ${sev.pill}">${sev.label}</span></td>
            <td><a href="${esc(f.target.url)}" target="_blank" rel="noopener">${esc(f.target.org)}/${esc(f.target.repo)}</a></td>
            <td>${titleCell}</td>
            <td>${mainnet}</td>
            <td>${statusPill(f.lifecycle.status, f.redacted)}</td>
            <td style="white-space:nowrap;">
              <a href="${reportUrl}" target="_blank" rel="noopener">Report</a>${encLink}${upstreamLink}
            </td>
          </tr>
        `;
      }).join("");
  }

  function wireControls() {
    document.getElementById("search-input").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderFindings();
    });
    document.getElementById("severity-filter").addEventListener("change", (e) => {
      state.severity = e.target.value;
      if (state.data) renderSeverityBars(state.data);
      renderFindings();
    });
    document.getElementById("status-filter").addEventListener("change", (e) => {
      state.status = e.target.value;
      if (state.data) renderStatusGrid(state.data);
      renderFindings();
    });
    document.getElementById("clear-filters").addEventListener("click", () => {
      state.search = "";
      state.severity = "";
      state.status = "";
      state.project = "";
      document.getElementById("search-input").value = "";
      document.getElementById("severity-filter").value = "";
      document.getElementById("status-filter").value = "";
      if (state.data) {
        renderSeverityBars(state.data);
        renderStatusGrid(state.data);
        renderProjects(state.data);
      }
      renderFindings();
    });
  }

  async function init() {
    wireControls();
    try {
      const resp = await fetch("./data.json", { cache: "no-store" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      state.data = await resp.json();
      renderKPIs(state.data);
      renderSeverityBars(state.data);
      renderStatusGrid(state.data);
      renderProjects(state.data);
      renderFindings();
    } catch (err) {
      document.getElementById("last-updated").textContent = `Load error (${err.message})`;
    }
  }

  init();
})();

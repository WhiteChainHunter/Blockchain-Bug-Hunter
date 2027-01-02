(() => {
  const REPO_BLOB = "https://github.com/WhiteChainHunter/Blockchain-Bug-Hunter/blob/main";

  const SEVERITIES = [
    { code: 0, label: "S0 · Critical", color: "#dc2626", pill: "pill-s0" },
    { code: 1, label: "S1 · High", color: "#eab308", pill: "pill-s1" },
    { code: 2, label: "S2 · Medium", color: "#d97706", pill: "pill-s2" },
    { code: 3, label: "S3 · Low", color: "#475569", pill: "pill-s3" },
    { code: 4, label: "S4 · Info", color: "#a8a29e", pill: "pill-s4" },
  ];

  const STATUSES = [
    { code: "fixed", label: "Fixed", color: "#15803d" },
    { code: "acknowledged", label: "Acknowledged", color: "#0f766e" },
    { code: "pvr_submitted", label: "PVR Submitted", color: "#1d4ed8" },
    { code: "reported_private", label: "Private", color: "#111111" },
    { code: "embargoed", label: "Embargoed", color: "#57534e" },
    { code: "issue_opened", label: "Issue Opened", color: "#ca8a04" },
    { code: "verified", label: "Verified", color: "#475569" },
    { code: "disclosed", label: "Disclosed", color: "#16a34a" },
    { code: "wontfix", label: "Intended", color: "#94a3b8" },
    { code: "disputed", label: "Ack · Disputed", color: "#9333ea" },
    { code: "false_positive", label: "False Positive", color: "#78716c" },
  ];

  const STATUS_LABELS = Object.fromEntries(STATUSES.map((s) => [s.code, s.label]));

  const GHSA_RE = /GHSA-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}/i;

  function isPrivateAdvisory(f) {
    const up = (f && f.upstream) || {};
    if (up.advisory_public === true) return false;
    if (up.pvr_submitted === true || up.channel === "github_private_advisory") return true;
    const url = String(up.url || "");
    return url.includes("/security/advisories/") || GHSA_RE.test(url);
  }

  function getEffectiveStatus(f) {
    const raw = (f && f.lifecycle && f.lifecycle.status) || "";
    if (raw === "pvr_submitted") return "pvr_submitted";
    if (raw === "reported_private" && isPrivateAdvisory(f)) return "pvr_submitted";
    return raw;
  }

  const PROJECT_META = {
    "lunfardo314/proxima": { ticker: "PROX", name: "Proxima", icon: "./icons/prox.svg" },
    "Neptune-Crypto/neptune-core": { ticker: "XNT", name: "Neptune", icon: "./icons/xnt.png" },
    "z0-Network/z0": { ticker: "Z0", name: "z0 Network", icon: "./icons/z0.png" },
    "ignotusnemo/parano1d": { ticker: "NOID", name: "Parano1d", icon: "./icons/noid.svg" },
    "soqucoin/soqucoin": { ticker: "SOQ", name: "Soqucoin", icon: "./icons/soq.png" },
    "xelis-project/xelis-blockchain": { ticker: "XEL", name: "XELIS", icon: "./icons/xel.png" },
    "lataris-network/lataris": { ticker: "LTR", name: "Lataris", icon: "./icons/ltr.png" },
    "warthog-network/core": { ticker: "WART", name: "Warthog", icon: "./icons/wart.png" },
    "scruple-money/scruple": { ticker: "XSL", name: "Scruple", icon: "./icons/xsl.png" },
    "iriumlabs/irium": { ticker: "IRM", name: "Irium", icon: "./icons/irm.png" },
    "initia-labs/initia": { ticker: "INIT", name: "Initia", icon: "./icons/init.png" },
    "pearl-research-labs/pearl": { ticker: "PRL", name: "Pearl", icon: "./icons/prl.png" },
    "Tenrai-Technologies-Official/tenrai": { ticker: "TRAI", name: "Tenrai", icon: "./icons/trai.png" },
    "theQRL/go-qrl": { ticker: "QRL", name: "QRL 2.0", icon: "./icons/qrl.png" },
    "ergoplatform/ergo": { ticker: "ERG", name: "Ergo", icon: "./icons/erg.png" },
    "alephium/alephium": { ticker: "ALPH", name: "Alephium", icon: "./icons/alph.png" },
    "nervosnetwork/ckb": { ticker: "CKB", name: "Nervos", icon: "./icons/ckb.png" },
    "nockchain/nockchain": { ticker: "NOCK", name: "Nockchain", icon: "./icons/nock.png" },
    "Conflux-Chain/conflux-rust": { ticker: "CFX", name: "Conflux", icon: "./icons/cfx.png" },
    "kaspanet/rusty-kaspa": { ticker: "KAS", name: "Kaspa", icon: "./icons/kas.png" },
    "stacks-network/stacks-core": { ticker: "STX", name: "Stacks", icon: "./icons/stx.png" },
    "availproject/avail": { ticker: "AVAIL", name: "Avail", icon: "./icons/avail.png" },
    "babylonlabs-io/babylon": { ticker: "BABY", name: "Babylon", icon: "./icons/baby.png" },
    "category-labs/monad-bft": { ticker: "MON", name: "Monad", icon: "./icons/mon.svg" },
    "sei-protocol/sei-chain": { ticker: "SEI", name: "Sei", icon: "./icons/sei.png" },
    "tari-project/tari": { ticker: "XTM", name: "Tari", icon: "./icons/xtm.png" },
    "chainwayxyz/citrea": { ticker: "cBTC", name: "Citrea", icon: "./icons/cbtc.png" },
    "piplabs/story": { ticker: "IP", name: "Story", icon: "./icons/ip.png" },
    "berachain/beacon-kit": { ticker: "BERA", name: "Berachain", icon: "./icons/bera.png" },
    "aleo-labs-protocol/snarkOS": { ticker: "ALEO", name: "Aleo", icon: "./icons/aleo.png" },
    "Quantova/Quantova-Chain": { ticker: "QTOV", name: "Quantova", icon: "./icons/qtov.png" },
    "SilasEigen/neb": { ticker: "NEB", name: "NEB", icon: "./icons/neb.png" },
    "blocknetprivacy/core": { ticker: "BNT", name: "Blocknet", icon: "./icons/bnt.png" },
    "btcqproof/bitcoin": { ticker: "BTCQ", name: "BTCQ", icon: "./icons/btcq.svg" },
    "rime-network/rime": { ticker: "RIME", name: "Rime", icon: "./icons/rime.png" },
    "bimbochainnetwork-gif/BimboChain-Node-Miner": { ticker: "BMC", name: "BimboChain", icon: "./icons/bmc.png" },
    "neuralblockco/neuralblock": { ticker: "NEU", name: "NeuralBlock", icon: "./icons/neu.png" },
    "CrimsonLuckyLabs/Canary-Coin": { ticker: "CANARY", name: "Canary", icon: "./icons/canary.png" },
    "powmachina/powmachina": { ticker: "POWM", name: "PowMachina", icon: "./icons/powm.png" },
    "armaxcoincore/armax-coin": { ticker: "ARMX", name: "Armaxcoin", icon: "./icons/armx.png" },
    "Quantus-Network/chain": { ticker: "QTC", name: "Quantus", icon: "./icons/qtc.png" },
    "tensorcash/bcore": { ticker: "TSC", name: "TensorCash", icon: "./icons/tsc.png" },
    "super-quantum/qubitcoin": { ticker: "QBIT", name: "Qubitcoin", icon: "./icons/qbit.png" },
    "nexa/nexa": { ticker: "NEXA", name: "Nexa", icon: "./icons/nexa.png" },
    "VerusCoin/VerusCoin": { ticker: "VRSC", name: "VerusCoin", icon: "./icons/vrsc.png" },
    "gonka-ai/gonka": { ticker: "GNK", name: "Gonka", icon: "./icons/gnk.png" },
    "zecnero/zecnerod": { ticker: "ZMR", name: "Zecnero", icon: "./icons/zmr.png" },
    "ZcashFoundation/zebra": { ticker: "ZEC", name: "Zcash (Zebra)", icon: "./icons/zec.png" },
    "etclabscore/core-geth": { ticker: "ETC", name: "Ethereum Classic (CoreGeth)", icon: "./icons/etc.png" },
    "dashpay/dash": { ticker: "DASH", name: "Dash", icon: "./icons/dash.png" },
    "decred/dcrd": { ticker: "DCR", name: "Decred", icon: "./icons/dcr.png" },
    "DigiByte-Core/digibyte": { ticker: "DGB", name: "DigiByte", icon: "./icons/dgb.png" },
    "qubic/core": { ticker: "QUBIC", name: "Qubic", icon: "./icons/qubic.png" },
    "SiaFoundation/core": { ticker: "SC", name: "Siacoin", icon: "./icons/sc.png" },
    "firoorg/firo": { ticker: "FIRO", name: "Firo", icon: "./icons/firo.png" },
    "dominant-strategies/go-quai": { ticker: "QUAI", name: "Quai Network", icon: "./icons/quai.png" },
    "pqabelian/abec": { ticker: "ABEL", name: "Abelian", icon: "./icons/abel.png" },
    "tidecoin/tidecoin": { ticker: "TDC", name: "Tidecoin", icon: "./icons/tdc.png" },
    "BeamMW/beam": { ticker: "BEAM", name: "Beam", icon: "./icons/beam.png" },
    "HathorNetwork/hathor-core": { ticker: "HTR", name: "Hathor Network", icon: "./icons/htr.png" },
    "XDagger/xdagj": { ticker: "XDAG", name: "XDAG", icon: "./icons/xdag.png" },
    "btxchain/btx": { ticker: "BTX", name: "BTX Chain", icon: "./icons/btx.png" },
    "shaicoin/shaicoin": { ticker: "SHAI", name: "Shaicoin", icon: "./icons/shai.png" },
  };

  function getProjectMeta(org, repo) {
    const full = `${org}/${repo}`;
    const hit = PROJECT_META[full];
    if (hit) return hit;
    const raw = (repo || org || "?").replace(/[^a-zA-Z0-9]/g, "");
    return {
      ticker: raw.slice(0, 4).toUpperCase() || "L1",
      name: repo || org || full,
      icon: "",
    };
  }

  function projectIconHtml(meta, sizeCls = "proj-ico-sm") {
    if (meta && meta.icon) {
      return `<span class="proj-ico ${sizeCls}"><img src="${esc(meta.icon)}" alt="${esc(meta.ticker)}" loading="lazy" decoding="async" /></span>`;
    }
    const abbr = esc((meta && meta.ticker ? meta.ticker : "?").slice(0, 3));
    return `<span class="proj-ico ${sizeCls} proj-ico-fallback" aria-hidden="true">${abbr}</span>`;
  }

  const state = {
    data: null,
    search: "",
    projectSearch: "",
    projectSevFilter: "",
    severities: new Set(),
    status: "",
    project: "",
    scope: "",
    sortKey: "id",
    sortDir: "asc",
  };

  function hasSeverity(code) {
    return state.severities.has(String(code));
  }

  function syncSeveritySelect() {
    const sel = document.getElementById("severity-filter");
    if (!sel) return;
    let multiOpt = sel.querySelector("option[value='__multi__']");
    if (state.severities.size > 1) {
      const sorted = Array.from(state.severities).sort();
      const label = `Multi: ${sorted.map((s) => `S${s}`).join(", ")}`;
      if (!multiOpt) {
        multiOpt = document.createElement("option");
        multiOpt.value = "__multi__";
        sel.appendChild(multiOpt);
      }
      multiOpt.textContent = label;
      sel.value = "__multi__";
    } else {
      if (multiOpt) multiOpt.remove();
      sel.value = state.severities.size === 1 ? Array.from(state.severities)[0] : "";
    }
  }

  function toggleSeverity(code, singleOnly = false) {
    const val = String(code);
    if (val === "") {
      state.severities.clear();
    } else if (singleOnly) {
      if (state.severities.size === 1 && state.severities.has(val)) {
        state.severities.clear();
      } else {
        state.severities = new Set([val]);
      }
    } else {
      if (state.severities.has(val)) {
        state.severities.delete(val);
      } else {
        state.severities.add(val);
      }
    }
    syncSeveritySelect();
    if (state.data) {
      renderSeverityBars(state.data);
      renderQuickFilterBars(state.data);
    }
    renderFindings();
    syncUrlParams();
  }

  function syncUrlParams() {
    try {
      const params = new URLSearchParams();
      if (state.project) params.set("project", state.project);
      if (state.severities.size > 0) {
        params.set("severity", Array.from(state.severities).sort().join(","));
      }
      if (state.status) params.set("status", state.status);
      if (state.scope) params.set("scope", state.scope);
      if (state.search.trim()) params.set("q", state.search.trim());
      const qs = params.toString();
      const target = qs ? `${window.location.pathname}?${qs}${window.location.hash}` : `${window.location.pathname}${window.location.hash}`;
      window.history.replaceState(null, "", target);
    } catch (_) {
      // Ignore history errors on file:// origins
    }
  }

  function applyUrlParams(data) {
    try {
      const params = new URLSearchParams(window.location.search);
      const projParam = (params.get("project") || "").trim();
      if (projParam) {
        const projects = data.projects || [];
        const exact = projects.find((p) => `${p.org}/${p.repo}`.toLowerCase() === projParam.toLowerCase());
        const byRepo = exact || projects.find((p) => p.repo.toLowerCase() === projParam.toLowerCase());
        if (byRepo) {
          state.project = `${byRepo.org}/${byRepo.repo}`;
        }
      }
      const sevParam = (params.get("severity") || "").trim();
      if (sevParam) {
        sevParam.split(",").forEach((raw) => {
          const clean = raw.trim().replace(/^s/i, "");
          if (["0", "1", "2", "3", "4"].includes(clean)) {
            state.severities.add(clean);
          }
        });
      }
      const stParam = (params.get("status") || "").trim();
      if (stParam && STATUS_LABELS[stParam]) {
        state.status = stParam;
      }
      const scParam = (params.get("scope") || "").trim();
      if (scParam === "sealed" || scParam === "resolved") {
        state.scope = scParam;
      }
      const qParam = (params.get("q") || "").trim();
      if (qParam) {
        state.search = qParam;
      }
      document.getElementById("project-filter").value = state.project;
      document.getElementById("status-filter").value = state.status;
      document.getElementById("search-input").value = state.search;
      syncSeveritySelect();
      return Boolean(projParam || sevParam || stParam || scParam || qParam);
    } catch (_) {
      return false;
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pctStr(part, total) {
    if (!total) return "0%";
    const v = (part / total) * 100;
    return v >= 10 || v === 0 ? `${Math.round(v)}%` : `${v.toFixed(1)}%`;
  }

  function statusPill(status, redacted) {
    const text = STATUS_LABELS[status] || status;
    if (status === "fixed") {
      return `<span class="pill pill-fixed">Fixed ✓</span>`;
    }
    if (status === "disclosed") {
      return `<span class="pill pill-ok">${esc(text)}</span>`;
    }
    if (status === "acknowledged") {
      return `<span class="pill pill-ack">${esc(text)}</span>`;
    }
    if (status === "pvr_submitted") {
      return `<span class="pill pill-pvr">PVR Submitted</span>`;
    }
    if (status === "embargoed") {
      return `<span class="pill pill-embargo">${esc(text)}</span>`;
    }
    if (redacted || status === "reported_private") {
      return `<span class="pill pill-status-priv">${esc(text)}</span>`;
    }
    if (status === "issue_opened") {
      return `<span class="pill pill-s2">${esc(text)}</span>`;
    }
    if (status === "verified") {
      return `<span class="pill pill-s3">${esc(text)}</span>`;
    }
    if (status === "disputed") {
      return `<span class="pill pill-disputed" title="Upstream acknowledged receipt and closed as not live vulnerabilities (not a false-positive retraction)">Ack · Disputed</span>`;
    }
    if (status === "false_positive") {
      return `<span class="pill pill-fp">False Positive</span>`;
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
    const total = s.total_findings || 0;
    const findings = data.findings || [];
    const mainnetCount = findings.filter((f) => f.audit && f.audit.mainnet_reachable).length;
    const s0 = s.by_severity["0"] || 0;
    const s1 = s.by_severity["1"] || 0;
    const fixed = s.fixed_or_disclosed || 0;
    const fixedOnly = s.fixed ?? findings.filter((f) => f.lifecycle && f.lifecycle.status === "fixed").length;
    const ackOnly = s.acknowledged ?? findings.filter((f) => f.lifecycle && (f.lifecycle.status === "acknowledged" || (f.lifecycle.status === "disputed" && f.lifecycle.acknowledged))).length;
    const disputedOnly = s.disputed ?? findings.filter((f) => f.lifecycle && f.lifecycle.status === "disputed").length;
    const pvrOnly = s.pvr_submitted ?? findings.filter((f) => getEffectiveStatus(f) === "pvr_submitted").length;
    const embargo = s.embargoed_private || 0;

    const synced = (data.generated_at || "").replace("T", " ").replace("Z", " UTC");
    document.getElementById("last-updated").textContent = synced ? `Updated ${synced}` : "Synced";
    const summaryParts = [`${s.total_projects} projects`, `${total} findings`, `${mainnetCount} mainnet`];
    if (fixedOnly > 0) summaryParts.push(`${fixedOnly} fixed`);
    if (ackOnly > 0) summaryParts.push(`${ackOnly} acknowledged`);
    if (disputedOnly > 0) summaryParts.push(`${disputedOnly} disputed`);
    if (pvrOnly > 0) summaryParts.push(`${pvrOnly} PVR submitted`);
    document.getElementById("head-summary").textContent = summaryParts.join(" · ");

    document.getElementById("kpi-projects").textContent = s.total_projects;
    document.getElementById("kpi-projects-sub").textContent =
      `${(data.projects || []).filter((p) => p.status === "audited").length} audited`;
    document.getElementById("kpi-findings").textContent = total;
    document.getElementById("kpi-mainnet-sub").textContent = `${mainnetCount} mainnet`;
    document.getElementById("kpi-s0").textContent = s0;
    document.getElementById("kpi-s0-pct").textContent = pctStr(s0, total);
    document.getElementById("kpi-s1").textContent = s1;
    document.getElementById("kpi-s1-pct").textContent = pctStr(s1, total);
    document.getElementById("kpi-fixed").textContent = fixed;
    document.getElementById("kpi-fixed-pct").textContent =
      fixedOnly > 0 ? `${fixedOnly} fixed · ${pctStr(fixed, total)}` : pctStr(fixed, total);
    document.getElementById("kpi-embargo").textContent = embargo;
    document.getElementById("kpi-embargo-pct").textContent = pctStr(embargo, total);
  }

  function renderSeverityBars(data) {
    const total = data.stats.total_findings || 0;
    const denom = Math.max(total, 1);

    const mix = document.getElementById("severity-mix");
    mix.innerHTML = SEVERITIES.map((sev) => {
      const count = data.stats.by_severity[String(sev.code)] || 0;
      if (!count) return "";
      const w = (count / denom) * 100;
      return `<div class="mix-seg" style="width:${w}%; background:${sev.color}" title="${sev.label}: ${count}"></div>`;
    }).join("");

    const container = document.getElementById("severity-bars");
    container.innerHTML = SEVERITIES.map((sev) => {
      const count = data.stats.by_severity[String(sev.code)] || 0;
      const pct = Math.round((count / denom) * 100);
      const active = hasSeverity(sev.code) ? "active" : "";
      return `
        <div class="sev-row ${active}" data-sev="${sev.code}" title="Toggle filter for ${sev.label}">
          <span class="pill ${sev.pill}">${sev.label}</span>
          <div class="sev-track">
            <div class="sev-fill" style="width:${pct}%; background:${sev.color}"></div>
          </div>
          <span class="sev-count">${count}<span>${pctStr(count, total)}</span></span>
        </div>
      `;
    }).join("");

    container.querySelectorAll(".sev-row").forEach((row) => {
      row.addEventListener("click", () => {
        toggleSeverity(row.getAttribute("data-sev"), false);
      });
    });
  }

  function renderStatusGrid(data) {
    const container = document.getElementById("status-grid");
    const findings = data.findings || [];
    const denom = Math.max(findings.length, 1);
    const counts = {};
    findings.forEach((f) => {
      const st = getEffectiveStatus(f);
      counts[st] = (counts[st] || 0) + 1;
    });

    const visibleStatuses = STATUSES.filter((st) => (counts[st.code] || 0) > 0 || st.code === state.status);
    const list = visibleStatuses.length > 0 ? visibleStatuses : STATUSES.slice(0, 6);

    container.innerHTML = list.map((st) => {
      const count = counts[st.code] || 0;
      const pct = Math.round((count / denom) * 100);
      const active = state.status === st.code ? "active" : "";
      return `
        <div class="status-chip ${active}" data-status="${st.code}" title="Filter by ${st.label}">
          <div>
            <div class="status-chip-top">
              <span class="status-dot" style="background:${st.color};"></span>
              <span class="status-chip-count">${count}</span>
            </div>
            <div class="status-chip-name">${esc(st.label)}</div>
          </div>
          <div class="status-chip-bar">
            <div class="status-chip-bar-fill" style="width:${pct}%; background:${st.color};"></div>
          </div>
        </div>
      `;
    }).join("");

    container.querySelectorAll(".status-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const val = chip.getAttribute("data-status");
        state.status = state.status === val ? "" : val;
        document.getElementById("status-filter").value = state.status;
        renderStatusGrid(data);
        renderQuickFilterBars(data);
        renderFindings();
        syncUrlParams();
      });
    });
  }

  function renderTopProjects(data) {
    const container = document.getElementById("top-projects");
    const projects = data.projects || [];
    const findings = data.findings || [];
    if (!projects.length) {
      container.innerHTML = `<div class="hint" style="padding:12px 0;">No audited projects yet.</div>`;
      return;
    }

    const stats = projects.map((p) => {
      const fullName = `${p.org}/${p.repo}`;
      const meta = getProjectMeta(p.org, p.repo);
      const counts = [0, 0, 0, 0, 0];
      let total = 0;
      findings.forEach((f) => {
        if (f.target.org === p.org && f.target.repo === p.repo) {
          counts[f.severity] = (counts[f.severity] || 0) + 1;
          total += 1;
        }
      });
      return { repo: p.repo, fullName, meta, counts, total };
    });

    stats.sort((a, b) => b.total - a.total || b.counts[0] - a.counts[0] || a.meta.ticker.localeCompare(b.meta.ticker));
    const top = stats.slice(0, 6);
    const maxTotal = Math.max(top[0].total, 1);

    container.innerHTML = top.map((item) => {
      const active = state.project === item.fullName ? "active" : "";
      const segs = SEVERITIES.map((sev) => {
        const c = item.counts[sev.code] || 0;
        if (!c) return "";
        const w = (c / maxTotal) * 100;
        return `<div class="top-proj-seg" style="width:${w}%; background:${sev.color}" title="${sev.label}: ${c}"></div>`;
      }).join("");
      return `
        <div class="top-proj-row ${active}" data-top-project="${esc(item.fullName)}" title="Filter ${esc(item.meta.ticker)} · ${esc(item.meta.name)} (${esc(item.fullName)})">
          <span class="top-proj-name">${projectIconHtml(item.meta, "proj-ico-sm")}<span>${esc(item.meta.ticker)}</span><span class="top-proj-sub">${esc(item.meta.name)}</span></span>
          <div class="top-proj-track">${segs}</div>
          <span class="top-proj-count">${item.total}</span>
        </div>
      `;
    }).join("");

    container.querySelectorAll("[data-top-project]").forEach((row) => {
      row.addEventListener("click", () => {
        const proj = row.getAttribute("data-top-project");
        toggleProjectFilter(proj);
      });
    });
  }

  function populateProjectSelect(data) {
    const sel = document.getElementById("project-filter");
    const projects = (data.projects || []).slice().sort((a, b) => {
      const ma = getProjectMeta(a.org, a.repo);
      const mb = getProjectMeta(b.org, b.repo);
      return ma.ticker.localeCompare(mb.ticker) || `${a.org}/${a.repo}`.localeCompare(`${b.org}/${b.repo}`);
    });
    sel.innerHTML =
      `<option value="">All Projects</option>` +
      projects
        .map((p) => {
          const full = `${p.org}/${p.repo}`;
          const m = getProjectMeta(p.org, p.repo);
          return `<option value="${esc(full)}">${esc(m.ticker)} — ${esc(m.name)} (${esc(full)})</option>`;
        })
        .join("");
    sel.value = state.project;
  }

  function toggleProjectFilter(proj, scrollToFindings = false) {
    state.project = state.project === proj ? "" : proj;
    document.getElementById("project-filter").value = state.project;
    if (state.data) {
      renderTopProjects(state.data);
      renderProjects(state.data);
      renderQuickFilterBars(state.data);
    }
    renderFindings();
    syncUrlParams();
    if (scrollToFindings && state.project) {
      document.getElementById("findings").scrollIntoView({ behavior: "smooth" });
    }
  }

  function matchesBaseFilters(f, ignoreSeverity, ignoreProject) {
    if (!ignoreSeverity && state.severities.size > 0 && !state.severities.has(String(f.severity))) return false;
    if (!ignoreProject && state.project !== "" && `${f.target.org}/${f.target.repo}` !== state.project) return false;
    if (state.status !== "" && getEffectiveStatus(f) !== state.status) return false;
    if (state.scope === "sealed" && !(f.redacted || (f.encryption && f.encryption.sealed))) return false;
    if (state.scope === "resolved" && !["fixed", "disclosed"].includes(f.lifecycle.status)) return false;
    const q = state.search.trim().toLowerCase();
    if (q) {
      const pm = getProjectMeta(f.target.org, f.target.repo);
      const hay = [
        f.id,
        f.title,
        pm.ticker,
        pm.name,
        f.target.org,
        f.target.repo,
        (f.upstream && f.upstream.fix_release) || "",
        (f.upstream && f.upstream.fix_commit) || "",
      ].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function renderQuickFilterBars(data) {
    const sevBar = document.getElementById("severity-quick-bar");
    const projBar = document.getElementById("project-quick-bar");
    const findings = (data && data.findings) || [];
    const projects = (data && data.projects) || [];

    if (sevBar) {
      const baseForSev = findings.filter((f) => matchesBaseFilters(f, true, false));
      const sevCounts = [0, 0, 0, 0, 0];
      baseForSev.forEach((f) => { sevCounts[f.severity] = (sevCounts[f.severity] || 0) + 1; });
      const allActive = state.severities.size === 0 ? "is-active" : "";
      sevBar.innerHTML =
        `<button type="button" class="qpill ${allActive}" data-quick-sev="">All <span class="qpill-count">${baseForSev.length}</span></button>` +
        SEVERITIES.map((sev) => {
          const c = sevCounts[sev.code] || 0;
          const active = hasSeverity(sev.code) ? "is-active" : "";
          const zero = c === 0 && !active ? "is-zero" : "";
          return `<button type="button" class="qpill qpill-s${sev.code} ${active} ${zero}" data-quick-sev="${sev.code}" title="Toggle ${sev.label} (multi-select)">${sev.label} <span class="qpill-count">${c}</span></button>`;
        }).join("");

      sevBar.querySelectorAll("[data-quick-sev]").forEach((btn) => {
        btn.addEventListener("click", () => {
          toggleSeverity(btn.getAttribute("data-quick-sev"), false);
        });
      });
    }

    if (projBar) {
      const baseForProj = findings.filter((f) => matchesBaseFilters(f, false, true));
      const pCounts = {};
      baseForProj.forEach((f) => {
        const key = `${f.target.org}/${f.target.repo}`;
        pCounts[key] = (pCounts[key] || 0) + 1;
      });
      const sortedProjects = projects.slice().sort((a, b) => {
        const fa = `${a.org}/${a.repo}`;
        const fb = `${b.org}/${b.repo}`;
        return (pCounts[fb] || 0) - (pCounts[fa] || 0) || a.repo.localeCompare(b.repo);
      });
      const allProjActive = state.project === "" ? "is-active" : "";
      projBar.innerHTML =
        `<button type="button" class="qpill ${allProjActive}" data-quick-proj="">All Projects <span class="qpill-count">${baseForProj.length}</span></button>` +
        sortedProjects.map((p) => {
          const full = `${p.org}/${p.repo}`;
          const m = getProjectMeta(p.org, p.repo);
          const c = pCounts[full] || 0;
          const active = state.project === full ? "is-active" : "";
          const zero = c === 0 && !active ? "is-zero" : "";
          return `<button type="button" class="qpill ${active} ${zero}" data-quick-proj="${esc(full)}" title="Filter ${esc(m.ticker)} · ${esc(m.name)} (${esc(full)})">${projectIconHtml(m, "proj-ico-xs")}<span>${esc(m.ticker)}</span> <span class="qpill-count">${c}</span></button>`;
        }).join("");

      projBar.querySelectorAll("[data-quick-proj]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetProj = btn.getAttribute("data-quick-proj");
          if (targetProj === "") {
            state.project = "";
            document.getElementById("project-filter").value = "";
            renderTopProjects(data);
            renderProjects(data);
            renderQuickFilterBars(data);
            renderFindings();
            syncUrlParams();
          } else {
            toggleProjectFilter(targetProj, false);
          }
        });
      });
    }
  }

  const INACTIVE_THRESHOLD_DAYS = 90;

  function getRepoAgeDays(p) {
    const raw = p.repo_pushed_at || p.repo_updated_at || p.audited_at;
    if (!raw) return null;
    const ts = Date.parse(raw.length === 10 ? `${raw}T00:00:00Z` : raw);
    if (Number.isNaN(ts)) return null;
    const nowMs = Date.now();
    return Math.max(0, Math.floor((nowMs - ts) / 86400000));
  }

  function isProjectInactive(p) {
    if (p.repo_archived) return true;
    const days = getRepoAgeDays(p);
    return days !== null && days > INACTIVE_THRESHOLD_DAYS;
  }

  function formatRelativeAge(days) {
    if (days === null) return "";
    if (days === 0) return "today";
    if (days === 1) return "1d ago";
    if (days < 30) return `${days}d ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return `${months}mo ago`;
    const years = (days / 365).toFixed(1).replace(/\.0$/, "");
    return `${years}y ago`;
  }

  function renderProjectCard(p, data, inactive) {
    const fullName = `${p.org}/${p.repo}`;
    const meta = getProjectMeta(p.org, p.repo);
    const pFindings = (data.findings || []).filter(
      (f) => f.target.org === p.org && f.target.repo === p.repo
    );
    const counts = [0, 0, 0, 0, 0];
    pFindings.forEach((f) => { counts[f.severity] = (counts[f.severity] || 0) + 1; });
    const total = pFindings.length;

    const barSegs = total
      ? SEVERITIES.map((sev) => {
          const c = counts[sev.code] || 0;
          if (!c) return "";
          return `<div style="width:${(c / total) * 100}%; background:${sev.color}"></div>`;
        }).join("")
      : "";

    const fixedCount = pFindings.filter((f) => f.lifecycle && f.lifecycle.status === "fixed").length;
    const ackCount = pFindings.filter((f) => f.lifecycle && f.lifecycle.status === "acknowledged").length;
    const disputedCount = pFindings.filter((f) => f.lifecycle && f.lifecycle.status === "disputed").length;
    const pvrCount = pFindings.filter((f) => getEffectiveStatus(f) === "pvr_submitted").length;
    const fpCount = pFindings.filter((f) => f.lifecycle && f.lifecycle.status === "false_positive").length;
    const outcomeBadges = [
      fixedCount > 0 ? `<span class="pill pill-fixed">Fixed: ${fixedCount}</span>` : "",
      ackCount > 0 ? `<span class="pill pill-ack">Ack: ${ackCount}</span>` : "",
      disputedCount > 0 ? `<span class="pill pill-disputed" title="Upstream reviewed and closed as not live vulnerabilities">Ack · Disputed: ${disputedCount}</span>` : "",
      pvrCount > 0 ? `<span class="pill pill-pvr">PVR: ${pvrCount}</span>` : "",
      fpCount > 0 ? `<span class="pill pill-fp">FP: ${fpCount}</span>` : "",
    ].filter(Boolean).join("");
    const badges = (counts
      .map((c, idx) => (c > 0 ? `<button type="button" class="pill pill-s${idx} is-clickable" data-card-project="${esc(fullName)}" data-card-sev="${idx}" title="Filter ${esc(p.repo)} · S${idx}">S${idx}: ${c}</button>` : ""))
      .filter(Boolean)
      .join("") || `<span class="pill pill-neutral">0 findings</span>`) + outcomeBadges;

    const reportLink = p.audit_report_path
      ? `<a href="${REPO_BLOB}/${esc(p.audit_report_path)}" target="_blank" rel="noopener">Audit Report →</a>`
      : "";
    const fixReleaseLink = p.fix_release_url
      ? `<a class="fix-link" href="${esc(p.fix_release_url)}" target="_blank" rel="noopener">Fix ${esc(p.fix_release || "Release")} ↗</a>`
      : "";
    const tag = p.release_tag ? `<span>${esc(p.release_tag.split(" ")[0])}</span><span>·</span>` : "";
    const active = state.project === fullName ? "active" : "";

    const ageDays = getRepoAgeDays(p);
    const updatedDate = p.repo_updated_at || (p.repo_pushed_at ? p.repo_pushed_at.slice(0, 10) : "");
    const relAge = formatRelativeAge(ageDays);
    const actCls = inactive ? "is-stale" : (ageDays !== null && ageDays > 45 ? "is-aging" : "");
    const actLabel = p.repo_archived
      ? `Archived · ${updatedDate || "—"}`
      : updatedDate
        ? `Repo updated ${updatedDate}${relAge ? ` (${relAge})` : ""}`
        : "Repo update unknown";

    return `
      <article class="project-card ${active} ${inactive ? "is-inactive" : ""}">
        <div class="project-top">
          <div class="project-head-left">
            ${projectIconHtml(meta, "proj-ico-lg")}
            <div class="project-title-wrap">
              <div class="project-name" title="${esc(meta.ticker)} · ${esc(meta.name)} (${esc(fullName)})">
                <span class="project-ticker">${esc(meta.ticker)}</span>
                <span class="project-label">${esc(meta.name)}</span>
              </div>
              <div class="project-repo-sub" title="${esc(fullName)}">${esc(fullName)}</div>
            </div>
          </div>
          ${projectStatusPill(p.status)}
        </div>
        <div class="project-chain" title="${esc(p.chain_type)}">${esc(p.chain_type)}</div>
        <div class="project-meta">
          <code>${esc((p.audited_commit || "").slice(0, 8))}</code>
          <span>·</span>
          ${tag}
          <span>Audited ${esc(p.audited_at)}</span>
        </div>
        <div class="project-activity ${actCls}" title="Latest upstream GitHub repository update">
          <span class="act-dot" aria-hidden="true"></span>
          <span>${esc(actLabel)}</span>
        </div>
        <div class="project-bar">${barSegs}</div>
        <div class="project-badges">${badges}</div>
        <div class="project-actions">
          <a href="${esc(p.url)}" target="_blank" rel="noopener">Repo ↗</a>
          ${reportLink}
          ${fixReleaseLink}
          <button type="button" class="link-btn" data-project="${esc(fullName)}">${active ? "Clear" : "Filter"}</button>
          <span class="project-total">${total} bugs</span>
        </div>
      </article>
    `;
  }

  function wireProjectCardActions(container, data) {
    if (!container) return;
    container.querySelectorAll("[data-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleProjectFilter(btn.getAttribute("data-project"), true);
      });
    });

    container.querySelectorAll("[data-card-project][data-card-sev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const proj = btn.getAttribute("data-card-project");
        const sev = btn.getAttribute("data-card-sev");
        state.project = proj;
        state.severities = new Set([sev]);
        document.getElementById("project-filter").value = state.project;
        syncSeveritySelect();
        renderTopProjects(data);
        renderProjects(data);
        renderSeverityBars(data);
        renderQuickFilterBars(data);
        renderFindings();
        syncUrlParams();
        document.getElementById("findings").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function renderProjects(data) {
    const grid = document.getElementById("projects-grid");
    const inactivePanel = document.getElementById("inactive-projects-panel");
    const inactiveGrid = document.getElementById("inactive-projects-grid");
    const inactiveCountEl = document.getElementById("inactive-projects-count");

    const allProjects = data.projects || [];
    const allFindings = data.findings || [];
    const pq = state.projectSearch.trim().toLowerCase();
    const psf = state.projectSevFilter;

    const projects = allProjects.filter((p) => {
      const m = getProjectMeta(p.org, p.repo);
      if (pq && !`${m.ticker} ${m.name} ${p.org}/${p.repo} ${p.chain_type} ${p.release_tag || ""} ${p.repo_updated_at || ""}`.toLowerCase().includes(pq)) {
        return false;
      }
      if (psf) {
        const pf = allFindings.filter((f) => f.target.org === p.org && f.target.repo === p.repo);
        if (psf === "fixed") return pf.some((f) => f.lifecycle && f.lifecycle.status === "fixed");
        return pf.some((f) => String(f.severity) === psf);
      }
      return true;
    });

    const activeProjects = [];
    const inactiveProjects = [];
    projects.forEach((p) => {
      if (isProjectInactive(p)) {
        inactiveProjects.push(p);
      } else {
        activeProjects.push(p);
      }
    });

    document.getElementById("projects-count").textContent =
      (pq || psf) ? `${projects.length}/${allProjects.length}` : `${allProjects.length}`;

    if (activeProjects.length === 0) {
      grid.innerHTML = `<div class="empty-card">${
        allProjects.length === 0
          ? "No audited projects yet."
          : inactiveProjects.length > 0
            ? "No active projects match — see Inactive Projects below."
            : "No matching projects."
      }</div>`;
    } else {
      grid.innerHTML = activeProjects.map((p) => renderProjectCard(p, data, false)).join("");
      wireProjectCardActions(grid, data);
    }

    if (inactiveCountEl) {
      inactiveCountEl.textContent = `${inactiveProjects.length}`;
    }
    if (inactiveGrid) {
      if (inactiveProjects.length === 0) {
        inactiveGrid.innerHTML = `<div class="inactive-empty">${
          (pq || psf)
            ? "No inactive projects match the current filter."
            : "All tracked repositories have been updated within the last 3 months (90 days)."
        }</div>`;
      } else {
        inactiveGrid.innerHTML = inactiveProjects.map((p) => renderProjectCard(p, data, true)).join("");
        wireProjectCardActions(inactiveGrid, data);
      }
    }
    if (inactivePanel && inactiveProjects.length > 0) {
      const selectedInactive = inactiveProjects.some((p) => `${p.org}/${p.repo}` === state.project);
      if (pq || selectedInactive) {
        inactivePanel.open = true;
      }
    }
  }

  function updateSortHeaders() {
    document.querySelectorAll(".findings-table thead th.sortable").forEach((th) => {
      const key = th.getAttribute("data-sort");
      const icon = th.querySelector(".sort-icon");
      if (key === state.sortKey) {
        icon.textContent = state.sortDir === "asc" ? "▲" : "▼";
      } else {
        icon.textContent = "";
      }
    });
  }

  function compareFindings(a, b) {
    const dir = state.sortDir === "asc" ? 1 : -1;
    let cmp = 0;
    if (state.sortKey === "severity") {
      cmp = (a.severity ?? 9) - (b.severity ?? 9);
    } else if (state.sortKey === "project") {
      const ma = getProjectMeta(a.target.org, a.target.repo);
      const mb = getProjectMeta(b.target.org, b.target.repo);
      cmp = ma.ticker.localeCompare(mb.ticker) || `${a.target.org}/${a.target.repo}`.localeCompare(`${b.target.org}/${b.target.repo}`);
    } else if (state.sortKey === "mainnet") {
      cmp = Number(Boolean(b.audit && b.audit.mainnet_reachable)) - Number(Boolean(a.audit && a.audit.mainnet_reachable));
    } else if (state.sortKey === "status") {
      cmp = getEffectiveStatus(a).localeCompare(getEffectiveStatus(b));
    } else {
      cmp = a.id.localeCompare(b.id);
    }
    if (cmp === 0) cmp = a.id.localeCompare(b.id);
    return cmp * dir;
  }

  function renderFindings() {
    const tbody = document.getElementById("findings-tbody");
    const banner = document.getElementById("active-filter-banner");
    const findings = (state.data && state.data.findings) || [];

    const q = state.search.trim().toLowerCase();
    const filtered = findings.filter((f) => matchesBaseFilters(f, false, false));

    const chips = [];
    if (state.project !== "") {
      const [po, pr] = state.project.split("/");
      const pm = getProjectMeta(po, pr);
      chips.push({ key: "project", val: state.project, label: `Project: ${pm.ticker} · ${pm.name}` });
    }
    Array.from(state.severities).sort().forEach((s) => {
      const sevObj = SEVERITIES[Number(s)];
      chips.push({ key: "sev", val: s, label: sevObj ? sevObj.label : `S${s}` });
    });
    if (state.status !== "") {
      chips.push({ key: "status", val: state.status, label: `Status: ${STATUS_LABELS[state.status] || state.status}` });
    }
    if (state.scope === "sealed") {
      chips.push({ key: "scope", val: "sealed", label: "Private / Sealed" });
    }
    if (state.scope === "resolved") {
      chips.push({ key: "scope", val: "resolved", label: "Fixed / Disclosed" });
    }
    if (q) {
      chips.push({ key: "q", val: state.search, label: `Query: "${state.search}"` });
    }

    document.querySelectorAll("[data-kpi-sev]").forEach((el) => {
      el.classList.toggle("active", hasSeverity(el.getAttribute("data-kpi-sev")));
    });
    document.querySelectorAll("[data-kpi-scope]").forEach((el) => {
      el.classList.toggle("active", state.scope === el.getAttribute("data-kpi-scope"));
    });

    document.getElementById("findings-count").textContent =
      chips.length > 0 ? `${filtered.length}/${findings.length}` : `${findings.length}`;

    if (chips.length > 0) {
      banner.classList.remove("hidden");
      banner.innerHTML = `
        <div class="filter-chips">
          <span class="filter-banner-meta">Showing ${filtered.length}/${findings.length}:</span>
          ${chips.map((c) => `
            <span class="filter-chip">
              <span>${esc(c.label)}</span>
              <button type="button" class="filter-chip-x" data-remove-key="${esc(c.key)}" data-remove-val="${esc(c.val)}" aria-label="Remove ${esc(c.label)}">×</button>
            </span>
          `).join("")}
        </div>
        <button type="button" class="link-btn" id="banner-clear-all">Clear all</button>
      `;
      banner.querySelectorAll("[data-remove-key]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const k = btn.getAttribute("data-remove-key");
          const v = btn.getAttribute("data-remove-val");
          if (k === "project") {
            state.project = "";
            document.getElementById("project-filter").value = "";
          } else if (k === "sev") {
            state.severities.delete(v);
            syncSeveritySelect();
          } else if (k === "status") {
            state.status = "";
            document.getElementById("status-filter").value = "";
          } else if (k === "scope") {
            state.scope = "";
          } else if (k === "q") {
            state.search = "";
            document.getElementById("search-input").value = "";
          }
          if (state.data) {
            renderSeverityBars(state.data);
            renderStatusGrid(state.data);
            renderTopProjects(state.data);
            renderProjects(state.data);
            renderQuickFilterBars(state.data);
          }
          renderFindings();
          syncUrlParams();
        });
      });
      const clearBtn = document.getElementById("banner-clear-all");
      if (clearBtn) clearBtn.addEventListener("click", resetAllFilters);
    } else {
      banner.classList.add("hidden");
      banner.innerHTML = "";
    }

    updateSortHeaders();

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
      .sort(compareFindings)
      .map((f) => {
        const sev = SEVERITIES[f.severity] || SEVERITIES[4];
        const isSealed = Boolean(f.encryption && f.encryption.sealed);
        const titleCell = isSealed
          ? `<span class="pill pill-priv">Encrypted · ${esc(f.encryption.unlock_after || "15d")}</span> ${esc(f.title)}`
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
        const effStatus = getEffectiveStatus(f);
        const isPvr = isPrivateAdvisory(f);
        const rawUpUrl = (f.upstream && f.upstream.url) || "";
        const safeUpUrl = (!isPvr && rawUpUrl && !rawUpUrl.includes("/security/advisories/") && !GHSA_RE.test(rawUpUrl))
          ? rawUpUrl
          : "";
        const upLabel = (f.upstream && f.upstream.channel === "security_email") ? "Portal ↗" : "Issue ↗";
        const upstreamLink = safeUpUrl
          ? ` · <a href="${esc(safeUpUrl)}" target="_blank" rel="noopener">${upLabel}</a>`
          : isPvr
            ? ` · <span class="link-pvr" title="Submitted via GitHub Private Vulnerability Reporting (GHSA withheld)">PVR</span>`
            : "";
        const fixCommit = f.upstream && f.upstream.fix_commit;
        const fixRelease = f.upstream && f.upstream.fix_release;
        const fixReleaseUrl = f.upstream && f.upstream.fix_release_url;
        const fixLabel = fixCommit
          ? (fixRelease ? `Fix ${fixRelease}@${fixCommit.slice(0, 7)}` : `Fix ${fixCommit.slice(0, 7)}`)
          : `Fix ${fixRelease || "Release"}`;
        const fixLink = fixCommit
          ? ` · <a class="fix-link" href="${esc(f.target.url)}/commit/${esc(fixCommit)}" target="_blank" rel="noopener" title="Verified fix commit ${esc(fixCommit.slice(0, 10))}${fixRelease ? ` (${esc(fixRelease)})` : ""}">${esc(fixLabel)} ↗</a>`
          : fixReleaseUrl
            ? ` · <a class="fix-link" href="${esc(fixReleaseUrl)}" target="_blank" rel="noopener">${esc(fixLabel)} ↗</a>`
            : "";

        const pm = getProjectMeta(f.target.org, f.target.repo);
        return `
          <tr>
            <td class="col-id"><code>${esc(f.id)}</code></td>
            <td class="col-sev"><span class="pill ${sev.pill}">${sev.label}</span></td>
            <td class="col-proj"><a class="proj-cell-link" href="${esc(f.target.url)}" target="_blank" rel="noopener" title="${esc(pm.ticker)} · ${esc(pm.name)} (${esc(f.target.org)}/${esc(f.target.repo)})">${projectIconHtml(pm, "proj-ico-sm")}<span class="proj-cell-ticker">${esc(pm.ticker)}</span><span class="proj-cell-name">${esc(pm.name)}</span></a></td>
            <td class="col-summary">${titleCell}</td>
            <td class="cell-center">${mainnet}</td>
            <td class="col-status">${statusPill(effStatus, f.redacted)}</td>
            <td class="cell-right">
              <a href="${reportUrl}" target="_blank" rel="noopener">Report</a>${encLink}${upstreamLink}${fixLink}
            </td>
          </tr>
        `;
      }).join("");
  }

  function resetAllFilters() {
    state.search = "";
    state.severities.clear();
    state.status = "";
    state.project = "";
    state.scope = "";
    document.getElementById("search-input").value = "";
    syncSeveritySelect();
    document.getElementById("status-filter").value = "";
    document.getElementById("project-filter").value = "";
    if (state.data) {
      renderSeverityBars(state.data);
      renderStatusGrid(state.data);
      renderTopProjects(state.data);
      renderProjects(state.data);
      renderQuickFilterBars(state.data);
    }
    renderFindings();
    syncUrlParams();
  }

  function wireControls() {
    document.getElementById("project-search").addEventListener("input", (e) => {
      state.projectSearch = e.target.value;
      if (state.data) renderProjects(state.data);
    });
    document.querySelectorAll("#project-sev-pills [data-proj-sev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projectSevFilter = btn.getAttribute("data-proj-sev");
        document.querySelectorAll("#project-sev-pills [data-proj-sev]").forEach((b) => {
          b.classList.toggle("is-active", b.getAttribute("data-proj-sev") === state.projectSevFilter);
        });
        if (state.data) renderProjects(state.data);
      });
    });
    document.getElementById("search-input").addEventListener("input", (e) => {
      state.search = e.target.value;
      if (state.data) renderQuickFilterBars(state.data);
      renderFindings();
      syncUrlParams();
    });
    document.getElementById("project-filter").addEventListener("change", (e) => {
      state.project = e.target.value;
      if (state.data) {
        renderTopProjects(state.data);
        renderProjects(state.data);
        renderQuickFilterBars(state.data);
      }
      renderFindings();
      syncUrlParams();
    });
    document.getElementById("severity-filter").addEventListener("change", (e) => {
      const val = e.target.value;
      if (val === "__multi__") return;
      state.severities = val === "" ? new Set() : new Set([val]);
      syncSeveritySelect();
      if (state.data) {
        renderSeverityBars(state.data);
        renderQuickFilterBars(state.data);
      }
      renderFindings();
      syncUrlParams();
    });
    document.getElementById("status-filter").addEventListener("change", (e) => {
      state.status = e.target.value;
      if (state.data) {
        renderStatusGrid(state.data);
        renderQuickFilterBars(state.data);
      }
      renderFindings();
      syncUrlParams();
    });
    document.getElementById("clear-filters").addEventListener("click", resetAllFilters);

    document.querySelectorAll("[data-kpi-action='reset']").forEach((el) => {
      el.addEventListener("click", resetAllFilters);
    });
    document.querySelectorAll("[data-kpi-sev]").forEach((el) => {
      el.addEventListener("click", () => {
        toggleSeverity(el.getAttribute("data-kpi-sev"), true);
        document.getElementById("findings").scrollIntoView({ behavior: "smooth" });
      });
    });
    document.querySelectorAll("[data-kpi-scope]").forEach((el) => {
      el.addEventListener("click", () => {
        const val = el.getAttribute("data-kpi-scope");
        state.scope = state.scope === val ? "" : val;
        if (state.scope) {
          state.status = "";
          document.getElementById("status-filter").value = "";
          if (state.data) renderStatusGrid(state.data);
        }
        if (state.data) renderQuickFilterBars(state.data);
        renderFindings();
        syncUrlParams();
        document.getElementById("findings").scrollIntoView({ behavior: "smooth" });
      });
    });

    document.querySelectorAll(".findings-table thead th.sortable").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.getAttribute("data-sort");
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        } else {
          state.sortKey = key;
          state.sortDir = "asc";
        }
        renderFindings();
      });
    });
  }

  let svgIdSeq = 0;

  function coinIcon(id) {
    const uid = ++svgIdSeq;
    switch (id) {
      case "btc":
        return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#F7931A"/><path fill="#FFF" d="M22.5 14.1c.3-2-1.2-3.1-3.3-3.8l.7-2.7-1.6-.4-.7 2.6c-.4-.1-.9-.2-1.3-.3l.7-2.6-1.6-.4-.7 2.7c-.4-.1-.7-.2-1-.2l-2.3-.6-.4 1.7s1.2.3 1.2.3c.7.2.8.6.8 1l-.8 3.1c.1 0 .1 0 .2.1h-.2l-1.1 4.4c-.1.2-.3.5-.8.4 0 0-1.2-.3-1.2-.3l-.8 1.9 2.1.5c.4.1.8.2 1.2.3l-.7 2.7 1.6.4.7-2.7c.4.1.9.2 1.3.3l-.7 2.7 1.6.4.7-2.7c2.8.5 4.9.3 5.8-2.2.7-2 0-3.2-1.5-4 1.1-.3 1.9-1 2.1-2.5zm-3.8 5.3c-.5 2-3.9.9-5 .7l.9-3.6c1.1.3 4.6.8 4.1 2.9zm.5-5.3c-.5 1.8-3.3.9-4.2.7l.8-3.2c.9.2 3.9.6 3.4 2.5z"/></svg>`;
      case "eth":
        return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#627EEA"/><path fill="#FFF" fill-opacity=".65" d="M16.4 5v8.1l6.9 3.1z"/><path fill="#FFF" d="M16.4 5L9.5 16.2l6.9-3.1z"/><path fill="#FFF" fill-opacity=".65" d="M16.4 21.5V27l6.9-9.5z"/><path fill="#FFF" d="M16.4 27v-5.5l-6.9-4z"/><path fill="#FFF" fill-opacity=".25" d="M16.4 20.2l6.9-4-6.9-3.1z"/><path fill="#FFF" fill-opacity=".6" d="M9.5 16.2l6.9 4v-7.1z"/></svg>`;
      case "base":
        return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#0052FF"/><path fill="#FFF" d="M16 6.8a9.2 9.2 0 1 1-9.1 10.6h10.8v-2.8H6.9A9.2 9.2 0 0 1 16 6.8z"/></svg>`;
      case "bnb":
        return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#F0B90B"/><path fill="#FFF" d="M12.1 14.4L16 10.5l3.9 3.9 2.3-2.3L16 6l-6.2 6.1 2.3 2.3zM6 16l2.3-2.3L10.5 16l-2.2 2.3L6 16zm6.1 1.6L16 21.5l3.9-3.9 2.3 2.3L16 26l-6.2-6.1 2.3-2.3zM21.5 16l2.2-2.3L26 16l-2.3 2.3L21.5 16zm-3.2 0L16 13.7 13.7 16 16 18.3 18.3 16z"/></svg>`;
      case "arb":
        return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#213147"/><path fill="#28A0F0" d="M16 5.5l9 5.2v10.6l-9 5.2-9-5.2V10.7l9-5.2z"/><path fill="#213147" d="M16 7.7l7.1 4.1v8.4L16 24.3l-7.1-4.1v-8.4L16 7.7z"/><path fill="#FFF" d="M15.4 12.2l-3.8 9.2h2.3l2.6-6.3 2.7 6.3h2.3l-3.8-9.2h-2.3z"/><path fill="#28A0F0" d="M18.3 15.8l2.5 5.6h2.1l-3.5-7.8-1.1 2.2z"/></svg>`;
      case "op":
        return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#FF0420"/><path fill="#FFF" d="M12.1 20.6c-2.6 0-4.3-1.6-4.3-4.2 0-3 2-5.2 4.9-5.2 2.6 0 4.3 1.6 4.3 4.2 0 3-2 5.2-4.9 5.2zm.3-2.3c1.3 0 2.1-1.2 2.1-2.7 0-1.2-.7-2-1.8-2-1.3 0-2.1 1.2-2.1 2.7 0 1.2.7 2 1.8 2zm5.2 2.1l1.6-9h3.9c2 0 3.2 1 3.2 2.7 0 2.1-1.5 3.6-3.9 3.6h-1.8l-.5 2.7h-2.5zm3.4-4.9h1.3c1 0 1.6-.5 1.6-1.3 0-.6-.4-.9-1.2-.9h-1.3l-.4 2.2z"/></svg>`;
      case "pol":
        return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#8247E5"/><path fill="#FFF" d="M21.4 12.4c-.5-.3-1.1-.3-1.6 0l-2.5 1.5-1.7 1-2.5 1.5c-.5.3-1.1.3-1.6 0l-2-1.2c-.5-.3-.8-.8-.8-1.4v-2.3c0-.6.3-1.1.8-1.4l2-1.1c.5-.3 1.1-.3 1.6 0l2 1.1c.5.3.8.8.8 1.4v1.5l1.7-1V9.5c0-.6-.3-1.1-.8-1.4l-3.6-2.1c-.5-.3-1.1-.3-1.6 0L7 8.1c-.5.3-.8.8-.8 1.4v4.2c0 .6.3 1.1.8 1.4l3.6 2.1c.5.3 1.1.3 1.6 0l2.5-1.4 1.7-1 2.5-1.4c.5-.3 1.1-.3 1.6 0l2 1.1c.5.3.8.8.8 1.4v2.3c0 .6-.3 1.1-.8 1.4l-2 1.2c-.5.3-1.1.3-1.6 0l-2-1.1c-.5-.3-.8-.8-.8-1.4v-1.5l-1.7 1v1.5c0 .6.3 1.1.8 1.4l3.6 2.1c.5.3 1.1.3 1.6 0l3.6-2.1c.5-.3.8-.8.8-1.4v-4.2c0-.6-.3-1.1-.8-1.4l-3.6-2.1z"/></svg>`;
      case "sol":
        return `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="sg${uid}" x1="4" y1="28" x2="28" y2="4" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#9945FF"/><stop offset="52%" stop-color="#19FB9B"/><stop offset="100%" stop-color="#00FFA3"/></linearGradient></defs><circle cx="16" cy="16" r="16" fill="#0B1221"/><path fill="url(#sg${uid})" d="M10.1 20.4c.2-.2.4-.3.7-.3h12.6c.4 0 .6.5.3.8l-2.4 2.4c-.2.2-.4.3-.7.3H8c-.4 0-.6-.5-.3-.8l2.4-2.4zm0-11.7c.2-.2.4-.3.7-.3h12.6c.4 0 .6.5.3.8l-2.4 2.4c-.2.2-.4.3-.7.3H8c-.4 0-.6-.5-.3-.8l2.4-2.4zm11.2 5.8c-.2-.2-.4-.3-.7-.3H8c-.4 0-.6.5-.3.8l2.4 2.4c.2.2.4.3.7.3h12.6c.4 0 .6-.5.3-.8l-2.4-2.4z"/></svg>`;
      case "usdt":
        return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#26A17B"/><path fill="#FFF" d="M17.9 17.1v-.1c-.1 0-.7.1-1.9.1-1 0-1.7-.1-1.9-.1v.1c-3.8-.2-6.6-.8-6.6-1.6 0-.8 2.8-1.4 6.6-1.6v2.5c.2 0 1 .1 1.9.1 1.2 0 1.8-.1 1.9-.1v-2.5c3.8.2 6.6.8 6.6 1.6 0 .8-2.8 1.4-6.6 1.6zm0-3.5v-2.3h5.3V8H8.8v3.3h5.3v2.3c-4.3.2-7.5 1-7.5 2 0 1 3.2 1.8 7.5 2v7.2h3.8v-7.2c4.3-.2 7.5-1 7.5-2 0-1-3.2-1.8-7.5-2z"/></svg>`;
      case "usdc":
        return `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#2775CA"/><path fill="#FFF" d="M16 5.8a10.2 10.2 0 1 0 0 20.4 10.2 10.2 0 0 0 0-20.4zm0 18.6a8.4 8.4 0 1 1 0-16.8 8.4 8.4 0 0 1 0 16.8z"/><path fill="#FFF" d="M16.9 14.9c-1.5-.4-2-.7-2-1.4 0-.7.6-1.1 1.6-1.1 1 0 1.5.4 1.7 1.1.1.2.2.3.4.3h1c.3 0 .4-.2.4-.5-.2-1.2-1.1-2.1-2.5-2.3V9.7c0-.2-.2-.4-.4-.4h-1c-.2 0-.4.2-.4.4V11c-1.6.2-2.7 1.2-2.7 2.6 0 1.6 1 2.3 2.9 2.7 1.4.3 1.9.7 1.9 1.5s-.7 1.3-1.8 1.3c-1.2 0-1.8-.5-2-1.3-.1-.2-.2-.3-.4-.3h-1c-.3 0-.4.2-.4.5.3 1.4 1.2 2.3 2.8 2.6v1.3c0 .2.2.4.4.4h1c.2 0 .4-.2.4-.4v-1.3c1.7-.3 2.8-1.3 2.8-2.8 0-1.7-1-2.4-3.1-2.9z"/></svg>`;
      default:
        return "";
    }
  }

  const DONATIONS = [
    {
      id: "btc",
      tab: "BTC",
      title: "Bitcoin",
      sub: "Taproot · bc1p",
      mainIcon: "btc",
      address: "bc1p8xwxyeer29fykdpersm8l9m93yr8yf2jgt0trhek63w3y92f9xjqpj0l39",
      explorerName: "Mempool",
      explorerUrl: "https://mempool.space/address/bc1p8xwxyeer29fykdpersm8l9m93yr8yf2jgt0trhek63w3y92f9xjqpj0l39",
      note: "Native Bitcoin (Taproot / SegWit v1)",
      tokens: [{ id: "btc", label: "BTC" }],
      extraTag: "",
      qr: {
        vb: 41,
        d: "M4 4h7v1h-7zM13 4h3v1h-3zM18 4h1v1h-1zM20 4h2v1h-2zM23 4h6v1h-6zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM14 5h1v1h-1zM17 5h1v1h-1zM19 5h2v1h-2zM22 5h1v1h-1zM26 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h4v1h-4zM18 6h1v1h-1zM23 6h1v1h-1zM25 6h1v1h-1zM27 6h2v1h-2zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h2v1h-2zM17 7h1v1h-1zM19 7h3v1h-3zM24 7h1v1h-1zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h1v1h-1zM16 8h3v1h-3zM23 8h1v1h-1zM26 8h3v1h-3zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM15 9h2v1h-2zM19 9h1v1h-1zM21 9h2v1h-2zM25 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM12 11h1v1h-1zM16 11h1v1h-1zM18 11h3v1h-3zM23 11h6v1h-6zM4 12h1v1h-1zM6 12h5v1h-5zM13 12h2v1h-2zM17 12h2v1h-2zM20 12h2v1h-2zM24 12h1v1h-1zM26 12h2v1h-2zM30 12h5v1h-5zM4 13h1v1h-1zM6 13h3v1h-3zM12 13h1v1h-1zM15 13h4v1h-4zM21 13h5v1h-5zM27 13h4v1h-4zM34 13h1v1h-1zM36 13h1v1h-1zM6 14h1v1h-1zM10 14h1v1h-1zM13 14h3v1h-3zM19 14h2v1h-2zM22 14h1v1h-1zM24 14h1v1h-1zM28 14h1v1h-1zM32 14h2v1h-2zM35 14h1v1h-1zM5 15h1v1h-1zM8 15h2v1h-2zM12 15h1v1h-1zM14 15h1v1h-1zM16 15h1v1h-1zM18 15h2v1h-2zM22 15h1v1h-1zM24 15h5v1h-5zM34 15h2v1h-2zM4 16h4v1h-4zM10 16h1v1h-1zM21 16h1v1h-1zM26 16h1v1h-1zM28 16h2v1h-2zM32 16h2v1h-2zM36 16h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM9 17h1v1h-1zM11 17h1v1h-1zM14 17h1v1h-1zM17 17h1v1h-1zM20 17h8v1h-8zM29 17h3v1h-3zM33 17h2v1h-2zM36 17h1v1h-1zM4 18h5v1h-5zM10 18h2v1h-2zM13 18h4v1h-4zM19 18h1v1h-1zM26 18h1v1h-1zM30 18h2v1h-2zM35 18h1v1h-1zM4 19h2v1h-2zM7 19h1v1h-1zM9 19h1v1h-1zM11 19h1v1h-1zM13 19h3v1h-3zM17 19h1v1h-1zM19 19h1v1h-1zM23 19h1v1h-1zM25 19h1v1h-1zM34 19h1v1h-1zM36 19h1v1h-1zM5 20h2v1h-2zM8 20h1v1h-1zM10 20h6v1h-6zM17 20h6v1h-6zM26 20h1v1h-1zM29 20h1v1h-1zM32 20h2v1h-2zM4 21h1v1h-1zM6 21h1v1h-1zM8 21h1v1h-1zM11 21h3v1h-3zM21 21h1v1h-1zM23 21h5v1h-5zM29 21h2v1h-2zM34 21h3v1h-3zM5 22h3v1h-3zM10 22h1v1h-1zM12 22h1v1h-1zM14 22h9v1h-9zM26 22h1v1h-1zM29 22h1v1h-1zM31 22h1v1h-1zM33 22h3v1h-3zM4 23h2v1h-2zM7 23h3v1h-3zM11 23h4v1h-4zM16 23h1v1h-1zM18 23h3v1h-3zM22 23h1v1h-1zM25 23h2v1h-2zM31 23h4v1h-4zM6 24h5v1h-5zM12 24h2v1h-2zM15 24h1v1h-1zM17 24h2v1h-2zM20 24h2v1h-2zM24 24h1v1h-1zM28 24h2v1h-2zM32 24h2v1h-2zM36 24h1v1h-1zM4 25h2v1h-2zM7 25h3v1h-3zM13 25h6v1h-6zM21 25h1v1h-1zM23 25h1v1h-1zM26 25h2v1h-2zM29 25h2v1h-2zM34 25h1v1h-1zM36 25h1v1h-1zM4 26h1v1h-1zM7 26h1v1h-1zM9 26h3v1h-3zM17 26h1v1h-1zM19 26h1v1h-1zM22 26h1v1h-1zM24 26h2v1h-2zM28 26h1v1h-1zM30 26h1v1h-1zM32 26h1v1h-1zM35 26h1v1h-1zM4 27h1v1h-1zM7 27h3v1h-3zM11 27h1v1h-1zM13 27h1v1h-1zM16 27h1v1h-1zM22 27h1v1h-1zM25 27h2v1h-2zM28 27h2v1h-2zM33 27h2v1h-2zM36 27h1v1h-1zM4 28h1v1h-1zM6 28h1v1h-1zM8 28h1v1h-1zM10 28h7v1h-7zM21 28h1v1h-1zM23 28h2v1h-2zM26 28h7v1h-7zM35 28h2v1h-2zM12 29h1v1h-1zM14 29h1v1h-1zM17 29h1v1h-1zM20 29h1v1h-1zM22 29h4v1h-4zM28 29h1v1h-1zM32 29h1v1h-1zM34 29h3v1h-3zM4 30h7v1h-7zM19 30h2v1h-2zM22 30h1v1h-1zM27 30h2v1h-2zM30 30h1v1h-1zM32 30h1v1h-1zM34 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM14 31h1v1h-1zM17 31h1v1h-1zM19 31h1v1h-1zM24 31h5v1h-5zM32 31h1v1h-1zM34 31h1v1h-1zM36 31h1v1h-1zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM12 32h1v1h-1zM14 32h3v1h-3zM18 32h1v1h-1zM21 32h1v1h-1zM24 32h1v1h-1zM26 32h1v1h-1zM28 32h6v1h-6zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM12 33h1v1h-1zM14 33h1v1h-1zM18 33h1v1h-1zM20 33h2v1h-2zM23 33h1v1h-1zM26 33h4v1h-4zM32 33h1v1h-1zM35 33h2v1h-2zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM12 34h2v1h-2zM15 34h1v1h-1zM17 34h3v1h-3zM24 34h1v1h-1zM27 34h2v1h-2zM30 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM13 35h3v1h-3zM17 35h3v1h-3zM22 35h1v1h-1zM25 35h2v1h-2zM31 35h1v1h-1zM33 35h2v1h-2zM4 36h7v1h-7zM12 36h1v1h-1zM19 36h5v1h-5zM26 36h3v1h-3zM30 36h3v1h-3zM35 36h1v1h-1z",
      },
    },
    {
      id: "evm",
      tab: "EVM",
      title: "EVM Networks",
      sub: "Unified 0x Address",
      mainIcon: "eth",
      address: "0xffe8cd914ec568d144ddc9b2a8ae25662147b63d",
      explorerName: "Blockscan",
      explorerUrl: "https://blockscan.com/address/0xffe8cd914ec568d144ddc9b2a8ae25662147b63d",
      note: "Same address across ETH, Base, BNB Chain, Arbitrum, Optimism, Polygon & ERC-20",
      tokens: [
        { id: "eth", label: "ETH" },
        { id: "base", label: "Base" },
        { id: "bnb", label: "BNB" },
        { id: "arb", label: "ARB" },
        { id: "op", label: "OP" },
        { id: "pol", label: "POL" },
        { id: "usdt", label: "USDT" },
        { id: "usdc", label: "USDC" },
      ],
      extraTag: "+ All EVM",
      qr: {
        vb: 37,
        d: "M4 4h7v1h-7zM15 4h1v1h-1zM18 4h1v1h-1zM22 4h3v1h-3zM26 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h2v1h-2zM16 5h1v1h-1zM18 5h5v1h-5zM26 5h1v1h-1zM32 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h3v1h-3zM19 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6h3v1h-3zM32 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM12 7h4v1h-4zM17 7h1v1h-1zM19 7h4v1h-4zM26 7h1v1h-1zM28 7h3v1h-3zM32 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM18 8h1v1h-1zM21 8h1v1h-1zM23 8h2v1h-2zM26 8h1v1h-1zM28 8h3v1h-3zM32 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h3v1h-3zM17 9h3v1h-3zM22 9h1v1h-1zM26 9h1v1h-1zM32 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h7v1h-7zM12 11h1v1h-1zM16 11h1v1h-1zM18 11h1v1h-1zM24 11h1v1h-1zM4 12h1v1h-1zM6 12h5v1h-5zM14 12h1v1h-1zM16 12h6v1h-6zM26 12h5v1h-5zM8 13h1v1h-1zM13 13h1v1h-1zM16 13h1v1h-1zM22 13h8v1h-8zM31 13h2v1h-2zM6 14h3v1h-3zM10 14h2v1h-2zM13 14h3v1h-3zM17 14h1v1h-1zM19 14h1v1h-1zM21 14h2v1h-2zM25 14h1v1h-1zM27 14h2v1h-2zM30 14h1v1h-1zM5 15h3v1h-3zM13 15h3v1h-3zM20 15h1v1h-1zM22 15h1v1h-1zM24 15h1v1h-1zM26 15h4v1h-4zM31 15h2v1h-2zM5 16h4v1h-4zM10 16h4v1h-4zM15 16h1v1h-1zM17 16h1v1h-1zM19 16h4v1h-4zM24 16h2v1h-2zM30 16h1v1h-1zM4 17h4v1h-4zM9 17h1v1h-1zM11 17h1v1h-1zM14 17h1v1h-1zM16 17h1v1h-1zM18 17h1v1h-1zM23 17h1v1h-1zM26 17h4v1h-4zM31 17h2v1h-2zM6 18h8v1h-8zM17 18h3v1h-3zM21 18h2v1h-2zM28 18h2v1h-2zM4 19h1v1h-1zM6 19h2v1h-2zM11 19h1v1h-1zM20 19h1v1h-1zM22 19h1v1h-1zM24 19h1v1h-1zM27 19h2v1h-2zM31 19h1v1h-1zM6 20h1v1h-1zM9 20h2v1h-2zM16 20h2v1h-2zM19 20h3v1h-3zM24 20h2v1h-2zM27 20h1v1h-1zM29 20h4v1h-4zM4 21h1v1h-1zM8 21h2v1h-2zM12 21h2v1h-2zM16 21h1v1h-1zM18 21h1v1h-1zM22 21h2v1h-2zM26 21h1v1h-1zM28 21h1v1h-1zM30 21h1v1h-1zM32 21h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM10 22h1v1h-1zM13 22h1v1h-1zM16 22h2v1h-2zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h1v1h-1zM27 22h2v1h-2zM4 23h1v1h-1zM8 23h2v1h-2zM11 23h1v1h-1zM14 23h2v1h-2zM18 23h3v1h-3zM25 23h2v1h-2zM28 23h2v1h-2zM31 23h1v1h-1zM4 24h1v1h-1zM7 24h4v1h-4zM14 24h1v1h-1zM17 24h6v1h-6zM24 24h5v1h-5zM30 24h2v1h-2zM12 25h2v1h-2zM21 25h1v1h-1zM23 25h2v1h-2zM28 25h1v1h-1zM32 25h1v1h-1zM4 26h7v1h-7zM13 26h1v1h-1zM15 26h2v1h-2zM18 26h2v1h-2zM22 26h3v1h-3zM26 26h1v1h-1zM28 26h4v1h-4zM4 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM14 27h1v1h-1zM22 27h1v1h-1zM24 27h1v1h-1zM28 27h2v1h-2zM31 27h2v1h-2zM4 28h1v1h-1zM6 28h3v1h-3zM10 28h1v1h-1zM12 28h3v1h-3zM19 28h3v1h-3zM24 28h5v1h-5zM30 28h3v1h-3zM4 29h1v1h-1zM6 29h3v1h-3zM10 29h1v1h-1zM12 29h2v1h-2zM15 29h3v1h-3zM22 29h1v1h-1zM25 29h1v1h-1zM27 29h1v1h-1zM29 29h1v1h-1zM31 29h2v1h-2zM4 30h1v1h-1zM6 30h3v1h-3zM10 30h1v1h-1zM12 30h1v1h-1zM14 30h1v1h-1zM16 30h1v1h-1zM18 30h3v1h-3zM22 30h2v1h-2zM26 30h1v1h-1zM28 30h1v1h-1zM31 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM14 31h2v1h-2zM17 31h4v1h-4zM24 31h5v1h-5zM31 31h1v1h-1zM4 32h7v1h-7zM12 32h1v1h-1zM15 32h3v1h-3zM19 32h1v1h-1zM21 32h1v1h-1zM23 32h1v1h-1zM25 32h1v1h-1zM29 32h2v1h-2z",
      },
    },
    {
      id: "sol",
      tab: "SOL",
      title: "Solana",
      sub: "SOL & All SPL Tokens",
      mainIcon: "sol",
      address: "7W8nvVHTCQPF8JBzDDtdrq5SbdzL3sAQSaqKWMPbBfpQ",
      explorerName: "Solscan",
      explorerUrl: "https://solscan.io/account/7W8nvVHTCQPF8JBzDDtdrq5SbdzL3sAQSaqKWMPbBfpQ",
      note: "Supports SOL, USDT, USDC & all SPL tokens on Solana",
      tokens: [
        { id: "sol", label: "SOL" },
        { id: "usdt", label: "USDT" },
        { id: "usdc", label: "USDC" },
      ],
      extraTag: "+ All SPL",
      qr: {
        vb: 41,
        d: "M4 4h7v1h-7zM12 4h1v1h-1zM15 4h1v1h-1zM17 4h1v1h-1zM19 4h2v1h-2zM23 4h3v1h-3zM30 4h7v1h-7zM4 5h1v1h-1zM10 5h1v1h-1zM17 5h1v1h-1zM19 5h2v1h-2zM22 5h1v1h-1zM26 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM36 5h1v1h-1zM4 6h1v1h-1zM6 6h3v1h-3zM10 6h1v1h-1zM15 6h3v1h-3zM20 6h1v1h-1zM22 6h2v1h-2zM25 6h2v1h-2zM28 6h1v1h-1zM30 6h1v1h-1zM32 6h3v1h-3zM36 6h1v1h-1zM4 7h1v1h-1zM6 7h3v1h-3zM10 7h1v1h-1zM13 7h3v1h-3zM17 7h1v1h-1zM20 7h1v1h-1zM22 7h1v1h-1zM25 7h3v1h-3zM30 7h1v1h-1zM32 7h3v1h-3zM36 7h1v1h-1zM4 8h1v1h-1zM6 8h3v1h-3zM10 8h1v1h-1zM12 8h1v1h-1zM14 8h7v1h-7zM22 8h1v1h-1zM30 8h1v1h-1zM32 8h3v1h-3zM36 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM14 9h1v1h-1zM18 9h2v1h-2zM22 9h1v1h-1zM24 9h1v1h-1zM30 9h1v1h-1zM36 9h1v1h-1zM4 10h7v1h-7zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h7v1h-7zM16 11h2v1h-2zM19 11h2v1h-2zM25 11h1v1h-1zM27 11h2v1h-2zM5 12h7v1h-7zM13 12h1v1h-1zM15 12h1v1h-1zM20 12h3v1h-3zM24 12h4v1h-4zM31 12h2v1h-2zM36 12h1v1h-1zM6 13h2v1h-2zM9 13h1v1h-1zM12 13h1v1h-1zM14 13h1v1h-1zM18 13h4v1h-4zM23 13h2v1h-2zM27 13h3v1h-3zM33 13h2v1h-2zM36 13h1v1h-1zM4 14h1v1h-1zM7 14h1v1h-1zM9 14h3v1h-3zM14 14h2v1h-2zM17 14h1v1h-1zM20 14h2v1h-2zM25 14h2v1h-2zM28 14h1v1h-1zM31 14h1v1h-1zM33 14h1v1h-1zM35 14h1v1h-1zM4 15h2v1h-2zM7 15h1v1h-1zM12 15h1v1h-1zM16 15h1v1h-1zM19 15h1v1h-1zM21 15h2v1h-2zM24 15h4v1h-4zM29 15h1v1h-1zM31 15h2v1h-2zM34 15h1v1h-1zM36 15h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM8 16h4v1h-4zM16 16h3v1h-3zM20 16h1v1h-1zM24 16h3v1h-3zM28 16h2v1h-2zM31 16h1v1h-1zM33 16h1v1h-1zM5 17h2v1h-2zM12 17h1v1h-1zM16 17h3v1h-3zM21 17h2v1h-2zM24 17h3v1h-3zM29 17h1v1h-1zM33 17h3v1h-3zM5 18h3v1h-3zM10 18h1v1h-1zM12 18h2v1h-2zM17 18h1v1h-1zM19 18h3v1h-3zM29 18h1v1h-1zM32 18h1v1h-1zM34 18h2v1h-2zM5 19h3v1h-3zM12 19h1v1h-1zM14 19h1v1h-1zM16 19h1v1h-1zM18 19h2v1h-2zM21 19h2v1h-2zM25 19h1v1h-1zM28 19h1v1h-1zM31 19h1v1h-1zM33 19h4v1h-4zM4 20h2v1h-2zM10 20h3v1h-3zM14 20h1v1h-1zM16 20h1v1h-1zM18 20h1v1h-1zM21 20h2v1h-2zM26 20h1v1h-1zM28 20h2v1h-2zM31 20h1v1h-1zM33 20h1v1h-1zM35 20h1v1h-1zM6 21h1v1h-1zM8 21h2v1h-2zM13 21h1v1h-1zM15 21h2v1h-2zM18 21h1v1h-1zM20 21h7v1h-7zM36 21h1v1h-1zM8 22h4v1h-4zM13 22h2v1h-2zM18 22h5v1h-5zM25 22h1v1h-1zM28 22h1v1h-1zM31 22h2v1h-2zM34 22h2v1h-2zM6 23h1v1h-1zM8 23h2v1h-2zM16 23h1v1h-1zM19 23h3v1h-3zM24 23h2v1h-2zM28 23h2v1h-2zM33 23h4v1h-4zM5 24h1v1h-1zM10 24h1v1h-1zM12 24h2v1h-2zM15 24h2v1h-2zM19 24h1v1h-1zM21 24h1v1h-1zM24 24h1v1h-1zM26 24h1v1h-1zM29 24h1v1h-1zM32 24h1v1h-1zM4 25h1v1h-1zM6 25h4v1h-4zM13 25h1v1h-1zM15 25h1v1h-1zM22 25h3v1h-3zM27 25h1v1h-1zM29 25h1v1h-1zM35 25h2v1h-2zM4 26h1v1h-1zM8 26h6v1h-6zM15 26h1v1h-1zM17 26h4v1h-4zM22 26h1v1h-1zM32 26h1v1h-1zM4 27h1v1h-1zM6 27h2v1h-2zM12 27h1v1h-1zM16 27h1v1h-1zM18 27h2v1h-2zM23 27h3v1h-3zM28 27h4v1h-4zM33 27h2v1h-2zM4 28h1v1h-1zM7 28h2v1h-2zM10 28h3v1h-3zM16 28h2v1h-2zM20 28h1v1h-1zM22 28h1v1h-1zM24 28h3v1h-3zM28 28h5v1h-5zM34 28h3v1h-3zM12 29h5v1h-5zM19 29h2v1h-2zM23 29h3v1h-3zM27 29h2v1h-2zM32 29h2v1h-2zM35 29h1v1h-1zM4 30h7v1h-7zM12 30h1v1h-1zM14 30h2v1h-2zM20 30h1v1h-1zM22 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h1v1h-1zM35 30h1v1h-1zM4 31h1v1h-1zM10 31h1v1h-1zM12 31h3v1h-3zM17 31h2v1h-2zM20 31h1v1h-1zM22 31h1v1h-1zM24 31h2v1h-2zM27 31h2v1h-2zM32 31h4v1h-4zM4 32h1v1h-1zM6 32h3v1h-3zM10 32h1v1h-1zM12 32h1v1h-1zM16 32h2v1h-2zM20 32h1v1h-1zM25 32h2v1h-2zM28 32h6v1h-6zM35 32h1v1h-1zM4 33h1v1h-1zM6 33h3v1h-3zM10 33h1v1h-1zM12 33h4v1h-4zM17 33h1v1h-1zM22 33h4v1h-4zM27 33h3v1h-3zM33 33h1v1h-1zM36 33h1v1h-1zM4 34h1v1h-1zM6 34h3v1h-3zM10 34h1v1h-1zM12 34h1v1h-1zM14 34h1v1h-1zM16 34h1v1h-1zM19 34h1v1h-1zM22 34h1v1h-1zM25 34h2v1h-2zM28 34h2v1h-2zM34 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM12 35h3v1h-3zM17 35h5v1h-5zM23 35h1v1h-1zM25 35h1v1h-1zM31 35h2v1h-2zM34 35h1v1h-1zM4 36h7v1h-7zM17 36h3v1h-3zM21 36h1v1h-1zM25 36h6v1h-6zM33 36h1v1h-1zM35 36h1v1h-1z",
      },
    },
  ];

  const DONATION_MAP = Object.fromEntries(DONATIONS.map((d) => [d.id, d]));
  let activeDonateId = "btc";

  const EVM_BALANCE_CHAINS = [
    {
      id: "eth",
      label: "ETH",
      native: "ETH",
      priceKey: "eth",
      rpcs: ["https://ethereum-rpc.publicnode.com", "https://eth.drpc.org"],
      usdt: { addr: "0xdAC17F958D2ee523a2206206994597C13D831ec7", decimals: 6 },
      usdc: { addr: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", decimals: 6 },
    },
    {
      id: "base",
      label: "Base",
      native: "ETH",
      priceKey: "eth",
      rpcs: ["https://base-rpc.publicnode.com", "https://mainnet.base.org"],
      usdt: { addr: "0xfde4C96c8593536E31F229EA8f37b2ADa2699bb2", decimals: 6 },
      usdc: { addr: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", decimals: 6 },
    },
    {
      id: "bnb",
      label: "BNB",
      native: "BNB",
      priceKey: "bnb",
      rpcs: ["https://bsc-rpc.publicnode.com", "https://bsc-dataseed.binance.org"],
      usdt: { addr: "0x55d398326f99059fF775485246999027B3197955", decimals: 18 },
      usdc: { addr: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d", decimals: 18 },
    },
    {
      id: "arb",
      label: "ARB",
      native: "ETH",
      priceKey: "eth",
      rpcs: ["https://arbitrum-one-rpc.publicnode.com", "https://arbitrum.drpc.org"],
      usdt: { addr: "0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9", decimals: 6 },
      usdc: { addr: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", decimals: 6 },
    },
    {
      id: "op",
      label: "OP",
      native: "ETH",
      priceKey: "eth",
      rpcs: ["https://optimism-rpc.publicnode.com", "https://mainnet.optimism.io"],
      usdt: { addr: "0x94b008aA00579c1307B0EF2c499aD98a8ce58e58", decimals: 6 },
      usdc: { addr: "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", decimals: 6 },
    },
    {
      id: "pol",
      label: "POL",
      native: "POL",
      priceKey: "pol",
      rpcs: ["https://polygon-bor-rpc.publicnode.com", "https://polygon.drpc.org"],
      usdt: { addr: "0xc2132D05D31c914a87C6611C10748AEb04B58e8F", decimals: 6 },
      usdc: { addr: "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", decimals: 6 },
    },
  ];

  // Canonical Associated Token Accounts (PDAs) for the Solana donation address
  const SOL_ATA = {
    usdt: "4vuvspCYyJKkFe2v3dGe6QkuhJ5xMMWNVE9Par1GNzNG",
    usdc: "H5PKGTGpenReZNZeh5XYXdnJfEtUsj5GteBEzM1cxrCf",
  };

  const donationBalanceState = {
    prices: null,
    loading: false,
    chains: {
      btc: { status: "loading" },
      evm: { status: "loading" },
      sol: { status: "loading" },
    },
  };

  async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 9000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const resp = await fetch(url, { ...options, signal: controller.signal });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      return await resp.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function hexToUnits(hex, decimals) {
    if (!hex || typeof hex !== "string" || hex === "0x") return 0;
    try {
      const raw = BigInt(hex);
      if (raw === 0n) return 0;
      const d = BigInt(decimals);
      const base = 10n ** d;
      const whole = raw / base;
      const frac = raw % base;
      const fracStr = frac.toString().padStart(decimals, "0").slice(0, 8);
      return Number(`${whole}.${fracStr}`);
    } catch (_) {
      return 0;
    }
  }

  function fmtTokenAmt(val, maxDec = 6) {
    if (!Number.isFinite(val) || val <= 0) return "0";
    if (val < 1 / Math.pow(10, maxDec)) return `<0.${"0".repeat(maxDec - 1)}1`;
    const dec = val >= 1000 ? 2 : val >= 1 ? Math.min(4, maxDec) : maxDec;
    return val.toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: dec,
    });
  }

  function fmtUsd(val) {
    if (!Number.isFinite(val)) return "—";
    if (val > 0 && val < 0.01) return "<$0.01";
    return `$${val.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  async function fetchSpotPrices() {
    try {
      const cg = await fetchJsonWithTimeout(
        "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,binancecoin,solana,polygon-ecosystem-token&vs_currencies=usd",
        { cache: "no-store" },
        7000
      );
      if (cg && cg.bitcoin && cg.bitcoin.usd) {
        return {
          btc: Number(cg.bitcoin.usd) || 0,
          eth: Number(cg.ethereum && cg.ethereum.usd) || 0,
          bnb: Number(cg.binancecoin && cg.binancecoin.usd) || 0,
          sol: Number(cg.solana && cg.solana.usd) || 0,
          pol: Number(cg["polygon-ecosystem-token"] && cg["polygon-ecosystem-token"].usd) || 0,
        };
      }
    } catch (_) {}

    try {
      const cb = await fetchJsonWithTimeout(
        "https://api.coinbase.com/v2/exchange-rates?currency=USD",
        { cache: "no-store" },
        7000
      );
      const rates = cb && cb.data && cb.data.rates;
      if (rates && rates.BTC) {
        const inv = (k) => {
          const r = Number(rates[k]);
          return r > 0 ? 1 / r : 0;
        };
        return {
          btc: inv("BTC"),
          eth: inv("ETH"),
          bnb: inv("BNB"),
          sol: inv("SOL"),
          pol: inv("POL") || inv("MATIC"),
        };
      }
    } catch (_) {}

    return null;
  }

  async function fetchBtcBalance() {
    const addr = DONATION_MAP.btc.address;
    const urls = [
      { source: "Mempool", url: `https://mempool.space/api/address/${addr}` },
      { source: "Blockstream", url: `https://blockstream.info/api/address/${addr}` },
    ];
    let lastErr = null;
    for (const ep of urls) {
      try {
        const d = await fetchJsonWithTimeout(ep.url, { cache: "no-store" }, 9000);
        const cs = d.chain_stats || {};
        const ms = d.mempool_stats || {};
        const confirmedSats = (Number(cs.funded_txo_sum) || 0) - (Number(cs.spent_txo_sum) || 0);
        const pendingSats = (Number(ms.funded_txo_sum) || 0) - (Number(ms.spent_txo_sum) || 0);
        const btc = Math.max(0, confirmedSats + pendingSats) / 1e8;
        const txCount = (Number(cs.tx_count) || 0) + (Number(ms.tx_count) || 0);
        return {
          status: "live",
          source: ep.source,
          btc,
          txCount,
        };
      } catch (err) {
        lastErr = err;
      }
    }
    return { status: "error", error: lastErr ? lastErr.message : "Failed" };
  }

  async function querySingleEvmChain(chain, addr) {
    const balOfData = `0x70a08231000000000000000000000000${addr.slice(2).toLowerCase()}`;
    const payload = [
      { jsonrpc: "2.0", id: 1, method: "eth_getBalance", params: [addr, "latest"] },
      { jsonrpc: "2.0", id: 2, method: "eth_call", params: [{ to: chain.usdt.addr, data: balOfData }, "latest"] },
      { jsonrpc: "2.0", id: 3, method: "eth_call", params: [{ to: chain.usdc.addr, data: balOfData }, "latest"] },
    ];
    for (const rpc of chain.rpcs) {
      try {
        const res = await fetchJsonWithTimeout(
          rpc,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          },
          9000
        );
        if (!Array.isArray(res)) throw new Error("Unexpected RPC response");
        const byId = Object.fromEntries(res.map((r) => [r.id, r]));
        if (!byId[1] || byId[1].error) throw new Error("Balance RPC error");
        return {
          ok: true,
          chain,
          nativeAmt: hexToUnits(byId[1].result, 18),
          usdtAmt: byId[2] && !byId[2].error ? hexToUnits(byId[2].result, chain.usdt.decimals) : 0,
          usdcAmt: byId[3] && !byId[3].error ? hexToUnits(byId[3].result, chain.usdc.decimals) : 0,
        };
      } catch (_) {}
    }
    return { ok: false, chain };
  }

  async function fetchEvmBalance() {
    const addr = DONATION_MAP.evm.address;
    const settled = await Promise.all(EVM_BALANCE_CHAINS.map((c) => querySingleEvmChain(c, addr)));
    const okList = settled.filter((r) => r.ok);
    if (okList.length === 0) {
      return { status: "error", error: "RPC unavailable" };
    }
    const items = [];
    let totalEth = 0;
    let totalBnb = 0;
    let totalPol = 0;
    let totalStable = 0;

    for (const r of okList) {
      if (r.nativeAmt > 0) {
        items.push({
          label: r.chain.label === r.chain.native ? r.chain.native : `${r.chain.label} ${r.chain.native}`,
          amount: r.nativeAmt,
          symbol: r.chain.native,
          priceKey: r.chain.priceKey,
        });
      }
      if (r.chain.native === "ETH") totalEth += r.nativeAmt;
      else if (r.chain.native === "BNB") totalBnb += r.nativeAmt;
      else if (r.chain.native === "POL") totalPol += r.nativeAmt;

      if (r.usdtAmt > 0) {
        items.push({
          label: `${r.chain.label} USDT`,
          amount: r.usdtAmt,
          symbol: "USDT",
          priceKey: "usd",
        });
        totalStable += r.usdtAmt;
      }
      if (r.usdcAmt > 0) {
        items.push({
          label: `${r.chain.label} USDC`,
          amount: r.usdcAmt,
          symbol: "USDC",
          priceKey: "usd",
        });
        totalStable += r.usdcAmt;
      }
    }

    return {
      status: "live",
      okCount: okList.length,
      totalChains: EVM_BALANCE_CHAINS.length,
      items,
      totalEth,
      totalBnb,
      totalPol,
      totalStable,
    };
  }

  async function fetchSolBalance() {
    const addr = DONATION_MAP.sol.address;
    const rpcs = [
      "https://solana-rpc.publicnode.com",
      "https://solana.publicnode.com",
    ];
    const payload = {
      jsonrpc: "2.0",
      id: 1,
      method: "getMultipleAccounts",
      params: [[addr, SOL_ATA.usdt, SOL_ATA.usdc], { encoding: "jsonParsed" }],
    };
    let lastErr = null;
    for (const rpc of rpcs) {
      try {
        const res = await fetchJsonWithTimeout(
          rpc,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          },
          9000
        );
        if (!res || res.error || !res.result || !Array.isArray(res.result.value)) {
          throw new Error("RPC error");
        }
        const [solAcc, usdtAcc, usdcAcc] = res.result.value;
        const sol = solAcc && Number.isFinite(solAcc.lamports) ? solAcc.lamports / 1e9 : 0;
        const parseSpl = (acc) => {
          const info = acc && acc.data && acc.data.parsed && acc.data.parsed.info;
          const ta = info && info.tokenAmount;
          return ta ? Number(ta.uiAmountString || ta.uiAmount || 0) : 0;
        };
        const usdt = parseSpl(usdtAcc);
        const usdc = parseSpl(usdcAcc);
        return {
          status: "live",
          sol,
          usdt,
          usdc,
        };
      } catch (err) {
        lastErr = err;
      }
    }
    return { status: "error", error: lastErr ? lastErr.message : "RPC unavailable" };
  }

  function computeChainUsd(chainId) {
    const prices = donationBalanceState.prices;
    const st = donationBalanceState.chains[chainId];
    if (!st || st.status !== "live") return null;

    if (chainId === "btc") {
      if (st.btc === 0) return 0;
      return prices && prices.btc ? st.btc * prices.btc : null;
    }
    if (chainId === "evm") {
      const hasNative = st.totalEth > 0 || st.totalBnb > 0 || st.totalPol > 0;
      if (!hasNative) return st.totalStable;
      if (!prices) return null;
      return (
        st.totalEth * (prices.eth || 0) +
        st.totalBnb * (prices.bnb || 0) +
        st.totalPol * (prices.pol || 0) +
        st.totalStable
      );
    }
    if (chainId === "sol") {
      const stable = (st.usdt || 0) + (st.usdc || 0);
      if (st.sol === 0) return stable;
      if (!prices || !prices.sol) return null;
      return st.sol * prices.sol + stable;
    }
    return null;
  }

  function renderChainBalanceView(chainId) {
    const st = donationBalanceState.chains[chainId];
    if (!st || st.status === "loading") {
      return {
        dotClass: "",
        usdText: "...",
        usdPositive: false,
        mainClass: "is-loading",
        mainText: "Fetching on-chain...",
        metaHtml: `<span>Querying public RPC</span>`,
        modalText: "Fetching on-chain...",
      };
    }

    if (st.status === "error") {
      return {
        dotClass: "err",
        usdText: "—",
        usdPositive: false,
        mainClass: "is-err",
        mainText: "RPC unavailable",
        metaHtml: `<button type="button" class="bal-retry-btn" data-retry-balance="${chainId}">Retry</button>`,
        modalText: "RPC unavailable",
      };
    }

    const usd = computeChainUsd(chainId);
    const usdText = usd !== null ? fmtUsd(usd) : "—";
    const usdPositive = usd !== null && usd > 0;

    if (chainId === "btc") {
      const mainText = `${fmtTokenAmt(st.btc, 6)} BTC`;
      const txLabel = `${st.txCount} tx`;
      return {
        dotClass: "live",
        usdText,
        usdPositive,
        mainClass: "",
        mainText,
        metaHtml: `<span>${esc(st.source)} · ${txLabel}</span>`,
        modalText: usd !== null ? `${mainText} (${usdText})` : mainText,
      };
    }

    if (chainId === "evm") {
      if (st.items.length === 0) {
        const mainText = "0 ETH · 0 BNB · 0 USDT/USDC";
        return {
          dotClass: "live",
          usdText,
          usdPositive: false,
          mainClass: "",
          mainText,
          metaHtml: `<span>${st.okCount}/${st.totalChains} EVM chains synced</span>`,
          modalText: `0 (${usdText}) · ${st.okCount}/${st.totalChains} chains`,
        };
      }
      const parts = [];
      if (st.totalEth > 0) parts.push(`${fmtTokenAmt(st.totalEth, 4)} ETH`);
      if (st.totalBnb > 0) parts.push(`${fmtTokenAmt(st.totalBnb, 4)} BNB`);
      if (st.totalPol > 0) parts.push(`${fmtTokenAmt(st.totalPol, 2)} POL`);
      if (st.totalStable > 0) parts.push(`${fmtTokenAmt(st.totalStable, 2)} USD₮/C`);
      const mainText = parts.join(" · ");
      const chips = st.items
        .map((it) => `<span class="bal-chip">${esc(it.label)}: ${esc(fmtTokenAmt(it.amount, it.priceKey === "usd" ? 2 : 4))}</span>`)
        .join("");
      return {
        dotClass: "live",
        usdText,
        usdPositive,
        mainClass: "",
        mainText,
        metaHtml: chips,
        modalText: usd !== null ? `${mainText} (${usdText})` : mainText,
      };
    }

    // sol
    const parts = [];
    const chips = [];
    if (st.sol > 0) {
      parts.push(`${fmtTokenAmt(st.sol, 4)} SOL`);
      chips.push(`<span class="bal-chip">SOL: ${esc(fmtTokenAmt(st.sol, 4))}</span>`);
    }
    if (st.usdt > 0) {
      parts.push(`${fmtTokenAmt(st.usdt, 2)} USDT`);
      chips.push(`<span class="bal-chip">USDT: ${esc(fmtTokenAmt(st.usdt, 2))}</span>`);
    }
    if (st.usdc > 0) {
      parts.push(`${fmtTokenAmt(st.usdc, 2)} USDC`);
      chips.push(`<span class="bal-chip">USDC: ${esc(fmtTokenAmt(st.usdc, 2))}</span>`);
    }
    const mainText = parts.length > 0 ? parts.join(" · ") : "0 SOL · 0 USDT/USDC";
    return {
      dotClass: "live",
      usdText,
      usdPositive,
      mainClass: "",
      mainText,
      metaHtml: chips.length > 0 ? chips.join("") : `<span>SOL + USDT/USDC synced</span>`,
      modalText: usd !== null ? `${mainText} (${usdText})` : mainText,
    };
  }

  function updateDonationBalanceUI() {
    let anyLoading = false;
    let liveCount = 0;
    let usdKnown = true;
    let totalUsd = 0;

    for (const d of DONATIONS) {
      const box = document.getElementById(`donate-bal-${d.id}`);
      const st = donationBalanceState.chains[d.id];
      if (st && st.status === "loading") anyLoading = true;
      if (st && st.status === "live") {
        liveCount += 1;
        const u = computeChainUsd(d.id);
        if (u === null) usdKnown = false;
        else totalUsd += u;
      }

      if (!box) continue;
      const view = renderChainBalanceView(d.id);
      box.innerHTML = `
        <div class="donate-bal-top">
          <span class="donate-bal-label"><span class="bal-dot ${view.dotClass}"></span>On-Chain Balance</span>
          <span class="donate-bal-usd ${view.usdPositive ? "positive" : ""}">${esc(view.usdText)}</span>
        </div>
        <div class="donate-bal-main ${view.mainClass}">${esc(view.mainText)}</div>
        <div class="donate-bal-meta">${view.metaHtml}</div>
      `;
      const retryBtn = box.querySelector("[data-retry-balance]");
      if (retryBtn) {
        retryBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          refreshSingleDonationBalance(d.id);
        });
      }
    }

    const totalChip = document.getElementById("donate-total-usd");
    if (totalChip) {
      if (anyLoading) {
        totalChip.textContent = "On-Chain · Syncing...";
        totalChip.classList.remove("is-live");
      } else if (liveCount > 0 && usdKnown) {
        const suffix = liveCount < DONATIONS.length ? ` (${liveCount}/${DONATIONS.length})` : "";
        totalChip.textContent = `On-Chain · ${fmtUsd(totalUsd)}${suffix}`;
        totalChip.classList.add("is-live");
      } else if (liveCount > 0) {
        totalChip.textContent = `On-Chain · ${liveCount}/${DONATIONS.length} Live`;
        totalChip.classList.add("is-live");
      } else {
        totalChip.textContent = "On-Chain · Offline";
        totalChip.classList.remove("is-live");
      }
    }

    const refreshBtn = document.getElementById("donate-refresh");
    if (refreshBtn) {
      refreshBtn.classList.toggle("loading", donationBalanceState.loading);
      refreshBtn.disabled = donationBalanceState.loading;
    }

    const modal = document.getElementById("donate-modal");
    if (modal && !modal.classList.contains("hidden")) {
      renderModalBalance();
    }
  }

  function renderModalBalance() {
    const el = document.getElementById("donate-modal-balance");
    if (!el) return;
    const item = DONATION_MAP[activeDonateId] || DONATIONS[0];
    const view = renderChainBalanceView(item.id);
    el.innerHTML = `
      <span class="donate-modal-balance-val">
        <span class="bal-dot ${view.dotClass}"></span>
        <span>${esc(view.modalText)}</span>
      </span>
      <a href="${esc(item.explorerUrl)}" target="_blank" rel="noopener">${esc(item.explorerName)} ↗</a>
    `;
  }

  async function refreshSingleDonationBalance(chainId) {
    donationBalanceState.chains[chainId] = { status: "loading" };
    updateDonationBalanceUI();
    if (!donationBalanceState.prices) {
      donationBalanceState.prices = await fetchSpotPrices();
    }
    if (chainId === "btc") donationBalanceState.chains.btc = await fetchBtcBalance();
    else if (chainId === "evm") donationBalanceState.chains.evm = await fetchEvmBalance();
    else if (chainId === "sol") donationBalanceState.chains.sol = await fetchSolBalance();
    updateDonationBalanceUI();
  }

  async function refreshDonationBalances() {
    if (donationBalanceState.loading) return;
    donationBalanceState.loading = true;
    donationBalanceState.chains.btc = { status: "loading" };
    donationBalanceState.chains.evm = { status: "loading" };
    donationBalanceState.chains.sol = { status: "loading" };
    updateDonationBalanceUI();

    const priceTask = fetchSpotPrices().then((p) => {
      if (p) donationBalanceState.prices = p;
      updateDonationBalanceUI();
    });

    const btcTask = fetchBtcBalance().then((r) => {
      donationBalanceState.chains.btc = r;
      updateDonationBalanceUI();
    });

    const evmTask = fetchEvmBalance().then((r) => {
      donationBalanceState.chains.evm = r;
      updateDonationBalanceUI();
    });

    const solTask = fetchSolBalance().then((r) => {
      donationBalanceState.chains.sol = r;
      updateDonationBalanceUI();
    });

    await Promise.allSettled([priceTask, btcTask, evmTask, solTask]);
    donationBalanceState.loading = false;
    updateDonationBalanceUI();
  }

  async function copyText(text, btn, defaultLabel) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error("fallback");
      }
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    if (!btn) return;
    btn.classList.add("copied");
    btn.textContent = "Copied ✓";
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove("copied");
      btn.textContent = defaultLabel;
    }, 1800);
  }

  function tokenPillsHtml(item) {
    const pills = item.tokens
      .map((t) => `<span class="token-pill">${coinIcon(t.id)}<span>${esc(t.label)}</span></span>`)
      .join("");
    const extra = item.extraTag
      ? `<span class="token-pill token-pill-more">${esc(item.extraTag)}</span>`
      : "";
    return pills + extra;
  }

  function qrSvgHtml(item) {
    const vb = item.qr.vb;
    return `<svg viewBox="0 0 ${vb} ${vb}" shape-rendering="crispEdges" role="img" aria-label="${esc(item.title)} QR code"><rect width="${vb}" height="${vb}" fill="#ffffff"/><path fill="#111111" d="${item.qr.d}"/></svg>`;
  }

  function renderDonationCards() {
    const grid = document.getElementById("donation-grid");
    if (!grid) return;
    grid.innerHTML = DONATIONS.map((item) => `
      <article class="donate-card chain-${item.id}" data-donate-card="${item.id}">
        <div class="donate-card-head">
          <div class="donate-card-brand">
            <span class="donate-main-ico">${coinIcon(item.mainIcon)}</span>
            <div>
              <div class="donate-card-title">${esc(item.title)}</div>
              <div class="donate-card-sub">${esc(item.sub)}</div>
            </div>
          </div>
          <span class="pill pill-neutral">${esc(item.tab)}</span>
        </div>
        <div class="token-strip">${tokenPillsHtml(item)}</div>
        <div class="donate-balance-box" id="donate-bal-${item.id}"></div>
        <div class="donate-addr-box">${esc(item.address)}</div>
        <div class="donate-card-actions">
          <button type="button" class="donate-btn" data-copy-chain="${item.id}">Copy</button>
          <a class="donate-btn donate-btn-scan" href="${esc(item.explorerUrl)}" target="_blank" rel="noopener" data-scan-link="${item.id}">${esc(item.explorerName)} ↗</a>
          <button type="button" class="donate-btn donate-btn-qr" data-open-donate="${item.id}">QR Code</button>
        </div>
      </article>
    `).join("");

    grid.querySelectorAll("[data-copy-chain]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const item = DONATION_MAP[btn.getAttribute("data-copy-chain")];
        if (item) copyText(item.address, btn, "Copy");
      });
    });

    grid.querySelectorAll("[data-scan-link]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.stopPropagation();
      });
    });

    grid.querySelectorAll("[data-open-donate]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openDonateModal(btn.getAttribute("data-open-donate"));
      });
    });

    grid.querySelectorAll("[data-donate-card]").forEach((card) => {
      card.addEventListener("click", () => {
        openDonateModal(card.getAttribute("data-donate-card"));
      });
    });
  }

  function renderDonateModal() {
    const item = DONATION_MAP[activeDonateId] || DONATIONS[0];
    document.getElementById("donate-modal-title").textContent = `Donate · ${item.title}`;
    document.getElementById("donate-modal-sub").textContent = item.sub;

    const tabs = document.getElementById("donate-tabs");
    tabs.innerHTML = DONATIONS.map((d) => `
      <button
        type="button"
        role="tab"
        aria-selected="${d.id === item.id ? "true" : "false"}"
        class="donate-tab tab-${d.id} ${d.id === item.id ? "active" : ""}"
        data-tab-chain="${d.id}"
      >
        ${coinIcon(d.mainIcon)}
        <span>${esc(d.tab)}</span>
      </button>
    `).join("");

    tabs.querySelectorAll("[data-tab-chain]").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeDonateId = tab.getAttribute("data-tab-chain");
        renderDonateModal();
      });
    });

    document.getElementById("donate-qr-box").innerHTML = qrSvgHtml(item);
    document.getElementById("donate-modal-tokens").innerHTML = tokenPillsHtml(item);
    document.getElementById("donate-modal-note").textContent = item.note;
    renderModalBalance();
    document.getElementById("donate-modal-addr").textContent = item.address;

    const copyBtn = document.getElementById("donate-modal-copy");
    copyBtn.classList.remove("copied");
    copyBtn.textContent = "Copy Address";
  }

  function openDonateModal(chainId) {
    activeDonateId = DONATION_MAP[chainId] ? chainId : "btc";
    renderDonateModal();
    document.getElementById("donate-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeDonateModal() {
    document.getElementById("donate-modal").classList.add("hidden");
    document.body.style.overflow = "";
  }

  function wireDonation() {
    renderDonationCards();
    refreshDonationBalances();

    const refreshBtn = document.getElementById("donate-refresh");
    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => {
        refreshDonationBalances();
      });
    }

    document.querySelectorAll(".donate-qr-trigger[data-open-donate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openDonateModal(btn.getAttribute("data-open-donate"));
      });
    });

    const backdrop = document.getElementById("donate-modal");
    document.getElementById("donate-modal-close").addEventListener("click", closeDonateModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeDonateModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !backdrop.classList.contains("hidden")) {
        closeDonateModal();
      }
    });

    document.getElementById("donate-modal-copy").addEventListener("click", (e) => {
      const item = DONATION_MAP[activeDonateId] || DONATIONS[0];
      copyText(item.address, e.currentTarget, "Copy Address");
    });
    document.getElementById("donate-modal-addr").addEventListener("click", () => {
      const item = DONATION_MAP[activeDonateId] || DONATIONS[0];
      copyText(item.address, document.getElementById("donate-modal-copy"), "Copy Address");
    });
  }

  function renderDonors(data) {
    const list = document.getElementById("donors-list");
    const countEl = document.getElementById("donors-count");
    if (!list) return;
    const donors = (data && (data.donors || data.sponsors)) || [];
    if (countEl) countEl.textContent = `${donors.length}`;

    if (donors.length === 0) {
      list.innerHTML = `<div class="donor-empty">No donors listed yet.</div>`;
      return;
    }

    list.innerHTML = donors
      .map((d) => {
        const ico = d.icon
          ? `<span class="donor-ico"><img src="${esc(d.icon)}" alt="${esc(d.name)}" loading="lazy" decoding="async" /></span>`
          : `<span class="donor-ico donor-ico-fallback" aria-hidden="true">${esc(String(d.name || "?").slice(0, 2).toUpperCase())}</span>`;
        const dateEl = d.date ? `<span class="donor-date">${esc(d.date)}</span>` : "";
        const inner = `
          ${ico}
          <span class="donor-name">${esc(d.name)}</span>
          ${dateEl}
        `;
        return d.url
          ? `<a class="donor-chip" href="${esc(d.url)}" target="_blank" rel="noopener">${inner}</a>`
          : `<div class="donor-chip">${inner}</div>`;
      })
      .join("");
  }

  async function init() {
    wireControls();
    wireDonation();
    renderDonors(null);
    try {
      const resp = await fetch("./data.json", { cache: "no-store" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      state.data = await resp.json();
      populateProjectSelect(state.data);
      const hadUrlFilter = applyUrlParams(state.data);
      renderKPIs(state.data);
      renderSeverityBars(state.data);
      renderStatusGrid(state.data);
      renderTopProjects(state.data);
      renderProjects(state.data);
      renderQuickFilterBars(state.data);
      renderFindings();
      renderDonors(state.data);
      if (hadUrlFilter && !window.location.hash) {
        const sec = document.getElementById("findings");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      }
    } catch (err) {
      document.getElementById("last-updated").textContent = `Load error (${err.message})`;
    }
  }

  init();
})();

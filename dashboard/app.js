const state = { jobs: [], companies: [], query: "", status: "", minScore: 0 };

const els = {
  grid: document.querySelector("#jobGrid"),
  companyGrid: document.querySelector("#companyGrid"),
  total: document.querySelector("#totalJobs"),
  totalCompanies: document.querySelector("#totalCompanies"),
  shortlisted: document.querySelector("#shortlistedJobs"),
  approvals: document.querySelector("#approvalJobs"),
  submitted: document.querySelector("#submittedJobs"),
  search: document.querySelector("#searchInput"),
  status: document.querySelector("#statusFilter"),
  score: document.querySelector("#scoreFilter"),
  csv: document.querySelector("#csvInput"),
  refresh: document.querySelector("#refreshButton"),
};

function parseCsv(text) {
  const rows = [];
  let row = [];
  let value = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];
    if (char === '"' && quoted && next === '"') {
      value += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      row.push(value);
      value = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(value);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      value = "";
    } else {
      value += char;
    }
  }

  if (value || row.length) {
    row.push(value);
    rows.push(row);
  }

  const headers = rows.shift() || [];
  return rows.map((cells) => Object.fromEntries(headers.map((header, index) => [header, cells[index] || ""])));
}

function scoreClass(score) {
  if (score >= 85) return "good";
  if (score >= 70) return "warn";
  return "risky";
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function haystack(row, keys) {
  return keys.map((key) => row[key]).join(" ").toLowerCase();
}

function filteredJobs() {
  const query = state.query.toLowerCase();
  return state.jobs.filter((job) => {
    const score = Number(job.fit_score || 0);
    return (!query || haystack(job, ["company", "role", "location", "status", "notes", "tags", "job_description"]).includes(query)) &&
      (!state.status || job.status === state.status) && score >= state.minScore;
  });
}

function filteredCompanies() {
  const query = state.query.toLowerCase();
  return state.companies.filter((company) => {
    const score = Number(company.fit_score || 0);
    return (!query || haystack(company, ["company", "priority_track", "location", "status", "why_relevant", "notes", "tags"]).includes(query)) &&
      (!state.status || company.status === state.status) && score >= state.minScore;
  });
}

function updateMetrics() {
  els.total.textContent = state.jobs.length;
  els.totalCompanies.textContent = state.companies.length;
  els.shortlisted.textContent = state.jobs.filter((job) => job.status === "shortlisted").length;
  els.approvals.textContent = state.jobs.filter((job) => ["approval_requested", "approved_to_apply"].includes(job.status)).length;
  els.submitted.textContent = state.jobs.filter((job) => job.status === "submitted").length;
}

function updateStatusFilter() {
  const current = els.status.value;
  const statuses = [...new Set([...state.jobs.map((job) => job.status), ...state.companies.map((company) => company.status)].filter(Boolean))].sort();
  els.status.innerHTML = '<option value="">All statuses</option>';
  for (const status of statuses) {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status.replaceAll("_", " ");
    els.status.appendChild(option);
  }
  els.status.value = current;
}

function renderJob(job) {
  const score = Number(job.fit_score || 0);
  const tags = String(job.tags || "").split(";").map((tag) => tag.trim()).filter(Boolean).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
  const jobLink = job.job_url ? `<a href="${escapeHtml(job.job_url)}" target="_blank" rel="noreferrer">Job post</a>` : "No link";
  return `<article class="job-card"><div><h2>${escapeHtml(job.role)} at ${escapeHtml(job.company)}</h2><p class="meta">${escapeHtml(job.location)} · ${escapeHtml(job.work_model)} · ${jobLink}</p><span class="status">${escapeHtml(String(job.status || "").replaceAll("_", " "))}</span><p class="next"><strong>Next:</strong> ${escapeHtml(job.next_action)}</p><p class="notes">${escapeHtml(job.notes || job.job_description)}</p><div class="tags">${tags}</div></div><div class="score ${scoreClass(score)}"><strong>${score}</strong><span>fit score</span></div></article>`;
}

function renderCompany(company) {
  const score = Number(company.fit_score || 0);
  const tags = String(company.tags || "").split(";").map((tag) => tag.trim()).filter(Boolean).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
  const careerLink = company.career_url ? `<a href="${escapeHtml(company.career_url)}" target="_blank" rel="noreferrer">Careers</a>` : "No careers link";
  return `<article class="job-card"><div><h2>${escapeHtml(company.company)}</h2><p class="meta">${escapeHtml(company.priority_track)} · ${escapeHtml(company.location)} · ${careerLink}</p><span class="status">${escapeHtml(String(company.status || "").replaceAll("_", " "))}</span><p class="next"><strong>Next:</strong> ${escapeHtml(company.next_action)}</p><p class="notes">${escapeHtml(company.why_relevant || company.notes)}</p><div class="tags">${tags}</div></div><div class="score ${scoreClass(score)}"><strong>${score}</strong><span>fit score</span></div></article>`;
}

function render() {
  updateMetrics();
  updateStatusFilter();
  const jobs = filteredJobs().sort((a, b) => Number(b.fit_score || 0) - Number(a.fit_score || 0));
  const companies = filteredCompanies().sort((a, b) => Number(b.fit_score || 0) - Number(a.fit_score || 0));
  els.grid.innerHTML = jobs.length ? jobs.map(renderJob).join("") : '<div class="empty">No roles match the current filters.</div>';
  els.companyGrid.innerHTML = companies.length ? companies.map(renderCompany).join("") : '<div class="empty">No company targets match the current filters.</div>';
}

async function loadJson() {
  const [jobsResponse, companiesResponse] = await Promise.all([
    fetch("./jobs.json", { cache: "no-store" }),
    fetch("./companies.json", { cache: "no-store" }),
  ]);
  if (!jobsResponse.ok) throw new Error("dashboard job export not found");
  state.jobs = await jobsResponse.json();
  state.companies = companiesResponse.ok ? await companiesResponse.json() : [];
  render();
}

async function loadCsvFile(file) {
  const text = await file.text();
  state.jobs = parseCsv(text);
  render();
}

els.search.addEventListener("input", (event) => { state.query = event.target.value; render(); });
els.status.addEventListener("change", (event) => { state.status = event.target.value; render(); });
els.score.addEventListener("change", (event) => { state.minScore = Number(event.target.value); render(); });
els.csv.addEventListener("change", (event) => { const [file] = event.target.files; if (file) loadCsvFile(file); });
els.refresh.addEventListener("click", () => { loadJson().catch(() => render()); });

loadJson().catch(() => render());

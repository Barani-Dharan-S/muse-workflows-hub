"use strict";
/* Muse Workflows Hub — add future builds to DEFAULT_PROJECTS and redeploy.
   Links added in the UI are stored per-browser in localStorage. */
const GH = "https://github.com/Barani-Dharan-S";
const DEFAULT_PROJECTS = [
  { name: "Java Job Alert — Semi-Auto Apply", icon: "🎯", category: "Job Search",
    description: "Fetches Bengaluru Java jobs (Hirist, Naukri, Instahyre, Weekday), scores them, applies the experience ≤8-start and ₹14 LPA+ rules, and sends an approval queue to Telegram/email. Nothing applies without approval.",
    status: "● Workflow every 30 min · private repo",
    links: { repo: GH + "/java-job-alert", actions: GH + "/java-job-alert/actions" } },
  { name: "Resume Tailor", icon: "📄", category: "Job Search",
    description: "Paste a JD for a fit score, keyword gaps, risk flags, tailored bullets, cover note and interview topics. Spring Boot/microservices count as production; Kafka is learning. Syncs profile from Unified Memory.",
    status: "● Live on GitHub Pages",
    links: { live: "https://barani-dharan-s.github.io/resume-tailor/", repo: GH + "/resume-tailor", actions: GH + "/resume-tailor/actions" } },
  { name: "Unified Memory", icon: "🧠", category: "AI / Memory",
    description: "One private memory store every AI agent can read/write via API, CLI or MCP. Persistent Neon Postgres on Render; API key required (kept in Render Environment, never here).",
    status: "● Live · persistent Postgres · 16 memories seeded",
    links: { live: "https://unified-memory.onrender.com/", health: "https://unified-memory.onrender.com/health", repo: GH + "/unified-memory", actions: GH + "/unified-memory/actions" } },
  { name: "Job-Hunt HQ", icon: "💼", category: "Job Search",
    description: "Personal job-hunt dashboard UI with optional owner-protected Firebase cloud sync.",
    status: "● Live on GitHub Pages",
    links: { live: "https://barani-dharan-s.github.io/Job-Hunt-HQ/", repo: GH + "/Job-Hunt-HQ", actions: GH + "/Job-Hunt-HQ/actions" } },
  { name: "Expense HQ", icon: "💰", category: "Money",
    description: "Personal expense dashboard UI with optional owner-protected Firebase cloud sync. Weekly reports and the ₹5,000/month grocery plan run from expense Gmail monitoring.",
    status: "● Live on GitHub Pages",
    links: { live: "https://barani-dharan-s.github.io/Expense-HQ/", repo: GH + "/Expense-HQ", actions: GH + "/Expense-HQ/actions" } },
  { name: "Backend Engineering Lab", icon: "🧪", category: "Study",
    description: "60 interactive Java, Spring Boot, database and microservices production scenarios for interview-depth practice.",
    status: "● Live on GitHub Pages",
    links: { live: "https://barani-dharan-s.github.io/Backend-Engineering-Lab/", repo: GH + "/Backend-Engineering-Lab", actions: GH + "/Backend-Engineering-Lab/actions" } },
  { name: "Backend Interview Hub", icon: "🎤", category: "Study",
    description: "React/Vite interview-preparation platform — prepare smarter, answer with confidence. Check repo version before modifying.",
    status: "● Live on GitHub Pages",
    links: { live: "https://barani-dharan-s.github.io/Backend-Interview-Hub/", repo: GH + "/Backend-Interview-Hub", actions: GH + "/Backend-Interview-Hub/actions" } },
  { name: "Portfolio", icon: "🌐", category: "Portfolio",
    description: "Modern portfolio website built with React, Vite and Tailwind CSS.",
    status: "● Live on GitHub Pages",
    links: { live: "https://barani-dharan-s.github.io/my-portfolio/", repo: GH + "/my-portfolio", actions: GH + "/my-portfolio/actions" } },
  { name: "GitHub Profile", icon: "🐙", category: "Portfolio",
    description: "Profile README — Java Backend Developer, TCS BaNCS enterprise banking, Spring Boot stack and featured projects.",
    status: "● Live profile",
    links: { live: GH, repo: GH + "/Barani-Dharan-S" } },
  { name: "Muse Workflows Hub", icon: "🗂️", category: "AI / Memory",
    description: "This hub — one URL for all GitHub workflows, repos and live apps. Future builds get added here.",
    status: "● Live on GitHub Pages",
    links: { live: "https://barani-dharan-s.github.io/muse-workflows-hub/", repo: GH + "/muse-workflows-hub", actions: GH + "/muse-workflows-hub/actions" } },
  { name: "QuizApp Monolithic", icon: "❓", category: "Study",
    description: "Quiz application — list of quizzes with score validation (Java backend).",
    status: "Repo only · backend, no live UI yet",
    links: { repo: GH + "/QuizApp-Monolithic", actions: GH + "/QuizApp-Monolithic/actions" } },
  { name: "Project Pinterest", icon: "📌", category: "Portfolio",
    description: "AI-powered Pinterest automation platform with Spring Boot backend and Vite React frontend.",
    status: "Repo only · full-stack, needs backend hosting for live",
    links: { repo: GH + "/project-pinterest", actions: GH + "/project-pinterest/actions" } },
  { name: "E-Commerce Website", icon: "🛒", category: "Portfolio",
    description: "E-commerce website built from scratch using pure React.",
    status: "Repo only",
    links: { repo: GH + "/E--Commerce-website", actions: GH + "/E--Commerce-website/actions" } },
];

const STORAGE_KEY = "muse_workflows_hub_custom_links_v1";
const LINK_LABELS = { live: "🚀 Live app", health: "❤️ Health", repo: "📦 Repo", actions: "⚙️ Actions", custom: "🔗 Open" };
let activeCategory = "All";

const $ = (id) => document.getElementById(id);
const escapeHtml = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function loadCustom() {
  try { const v = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); return Array.isArray(v) ? v : []; }
  catch { return []; }
}
function saveCustom(items) { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }
function allProjects() { return [...DEFAULT_PROJECTS, ...loadCustom()]; }

function renderStats(projects) {
  const links = projects.reduce((n, p) => n + Object.keys(p.links || {}).length, 0);
  const live = projects.filter((p) => p.links && p.links.live).length;
  const actions = projects.filter((p) => p.links && p.links.actions).length;
  $("stats").innerHTML = [
    [projects.length, "projects"], [links, "quick links"], [live, "live apps"], [actions, "with Actions"],
  ].map(([n, label]) => `<div class="stat"><b>${n}</b><span>${label}</span></div>`).join("");
}

function renderChips(projects) {
  const cats = ["All", ...new Set(projects.map((p) => p.category || "Other"))];
  if (!cats.includes(activeCategory)) activeCategory = "All";
  $("categoryChips").innerHTML = cats.map((c) =>
    `<button type="button" class="chip${c === activeCategory ? " active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join("");
  document.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => {
    activeCategory = chip.dataset.cat; render();
  }));
}

function matches(p, query, type) {
  if (activeCategory !== "All" && p.category !== activeCategory) return false;
  if (type === "custom" && !p.custom) return false;
  if (["live", "actions", "repo"].includes(type) && !(p.links && p.links[type])) return false;
  if (!query) return true;
  const hay = [p.name, p.category, p.description, p.status, ...Object.values(p.links || {})].join(" ").toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => hay.includes(word));
}

function cardHtml(p) {
  const order = ["live", "health", "repo", "actions", "custom"];
  const links = order.filter((k) => p.links && p.links[k]).map((k) =>
    `<a class="${k === "live" ? "primary" : ""}" href="${escapeHtml(p.links[k])}" target="_blank" rel="noopener">${LINK_LABELS[k]}</a>`).join("");
  return `<article class="card">
    <div class="card-top"><span class="icon">${escapeHtml(p.icon || "🔗")}</span><span class="badge">${escapeHtml(p.category || "Other")}</span></div>
    <h3>${escapeHtml(p.name)}</h3>
    <p>${escapeHtml(p.description || "")}</p>
    ${p.status ? `<div class="status">${escapeHtml(p.status)}</div>` : ""}
    <div class="links">${links}</div>
    ${p.custom ? `<button class="delete" type="button" data-delete="${escapeHtml(p.id)}">Remove my link</button>` : ""}
  </article>`;
}

function render() {
  const projects = allProjects();
  renderStats(projects);
  renderChips(projects);
  const visible = projects.filter((p) => matches(p, $("search").value.trim(), $("typeFilter").value));
  $("grid").innerHTML = visible.map(cardHtml).join("");
  $("empty").hidden = visible.length > 0;
  $("resultCount").textContent = `Showing ${visible.length} of ${projects.length} projects`;
  document.querySelectorAll("[data-delete]").forEach((btn) => btn.addEventListener("click", () => {
    saveCustom(loadCustom().filter((p) => p.id !== btn.dataset.delete)); render();
  }));
}

$("search").addEventListener("input", render);
$("typeFilter").addEventListener("change", render);
$("clearFilters").addEventListener("click", () => { $("search").value = ""; $("typeFilter").value = "all"; activeCategory = "All"; render(); });
$("toggleAdd").addEventListener("click", () => { $("addPanel").hidden = !$("addPanel").hidden; });

$("addForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const url = String(data.get("url") || "").trim();
  if (!/^https?:\/\//i.test(url)) { alert("Please enter a full http(s) URL."); return; }
  const items = loadCustom();
  items.push({
    id: "custom-" + Date.now(), custom: true, icon: "🔗",
    name: String(data.get("name")).trim(), category: String(data.get("category")),
    description: String(data.get("description") || "").trim(), status: "Added by me (this browser)",
    links: { custom: url },
  });
  saveCustom(items); e.target.reset(); $("addPanel").hidden = true; render();
});

$("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(loadCustom(), null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "muse-workflows-my-links.json"; a.click();
  URL.revokeObjectURL(a.href);
});

$("importFile").addEventListener("change", async (e) => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const items = JSON.parse(await file.text());
    if (!Array.isArray(items)) throw new Error("not an array");
    const clean = items.filter((p) => p && p.name && p.links && Object.values(p.links).some((u) => /^https?:\/\//i.test(u)))
      .map((p) => ({ ...p, id: p.id || "custom-" + Math.random().toString(36).slice(2), custom: true }));
    saveCustom([...loadCustom(), ...clean]); render();
    alert(`Imported ${clean.length} link(s).`);
  } catch { alert("That file is not a valid hub export."); }
  e.target.value = "";
});

render();

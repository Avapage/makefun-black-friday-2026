// DealVerdict — list + detail views, search, filters, sort, countdown.
// Static only: reads deals from data.js, never fetches anything.
import { deals, CATEGORIES, STORES, pctOff, saved, verdict, fmt, CHECKED_AT } from "./data.js";

const view = document.getElementById("view");
const countEl = document.getElementById("count");
const qEl = document.getElementById("q");
const catsEl = document.getElementById("cats");
const storeEl = document.getElementById("store");
const mindiscEl = document.getElementById("mindisc");
const sortEl = document.getElementById("sort");
const onlyRealEl = document.getElementById("onlyreal");

const state = { q: "", cat: "All", store: "All stores", min: 0, sort: "pct", onlyReal: false };

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function tileClass(cat) {
  return "tile tile-" + cat.toLowerCase().replace(/[^a-z]/g, "");
}

function initials(title) {
  const first = title.split(/\s+/).find((w) => /[A-Za-z0-9]/.test(w[0])) || "D";
  return first.replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase();
}

function card(d) {
  const v = verdict(d);
  return `<a class="card" href="#/deal/${d.id}">
    <div class="meta"><span>${esc(d.category)}</span><span>${esc(d.store)}</span></div>
    <div class="${tileClass(d.category)}" aria-hidden="true">${initials(d.title)}</div>
    <h3>${esc(d.title)}</h3>
    <div class="prices"><span class="price">${fmt(d.price)}</span><span class="was">${fmt(d.was)}</span></div>
    <div class="save">Save ${fmt(saved(d))} · ${pctOff(d)}% off</div>
    <span class="pill ${v.cls}">${v.label}</span>
    <div class="checked">Checked ${d.checked.slice(0, 10)} ${d.checked.slice(11, 16)} UTC</div>
  </a>`;
}

function filtered() {
  let list = deals.filter((d) => {
    if (state.cat !== "All" && d.category !== state.cat) return false;
    if (state.store !== "All stores" && d.store !== state.store) return false;
    if (pctOff(d) < state.min) return false;
    if (state.onlyReal && pctOff(d) < 30) return false;
    if (state.q) {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(state.q.toLowerCase())) return false;
    }
    return true;
  });
  const by = {
    pct: (a, b) => pctOff(b) - pctOff(a),
    saved: (a, b) => saved(b) - saved(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
    az: (a, b) => a.title.localeCompare(b.title),
  };
  return list.sort(by[state.sort] || by.pct);
}

function renderList() {
  const list = filtered();
  countEl.textContent = list.length === deals.length
    ? `${deals.length} deals on the board — all prices checked 28 Nov 2026.`
    : `${list.length} of ${deals.length} deals match your filters.`;
  view.innerHTML = list.length
    ? `<div class="grid">${list.map(card).join("")}</div>`
    : `<div class="empty"><strong>No deals match.</strong><br>Loosen a filter or clear the search and the board fills back up.</div>`;
}

function renderDetail(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) { renderList(); return; }
  const v = verdict(d);
  const similar = deals.filter((x) => x.category === d.category && x.id !== d.id).sort((a, b) => pctOff(b) - pctOff(a)).slice(0, 3);
  countEl.textContent = "";
  view.innerHTML = `
    <a class="back" href="#/">&larr; Back to all deals</a>
    <div class="detail">
      <div>
        <div class="meta" style="color:var(--muted);font-size:12px;text-transform:uppercase;letter-spacing:.06em">${esc(d.category)} · ${esc(d.store)}</div>
        <h2>${esc(d.title)}</h2>
        <div class="${tileClass(d.category)}" aria-hidden="true">${initials(d.title)}</div>
        <div class="verdict-box" style="margin-top:14px">
          <span class="pill ${v.cls}">${v.label}</span>
          <p>${esc(v.blurb)} The verdict is the discount against the listed usual price — see “How a deal earns its verdict” below.</p>
        </div>
        ${d.note ? `<p class="note">${esc(d.note)}</p>` : ""}
        <table class="facts">
          <tr><td>Sale price</td><td><strong>${fmt(d.price)}</strong></td></tr>
          <tr><td>Usual price</td><td>${fmt(d.was)}</td></tr>
          <tr><td>You save</td><td>${fmt(saved(d))} (${pctOff(d)}% off)</td></tr>
          <tr><td>Store</td><td>${esc(d.store)}</td></tr>
          <tr><td>Checked</td><td>${d.checked.slice(0, 10)} at ${d.checked.slice(11, 16)} UTC</td></tr>
          <tr><td>Source</td><td>${esc(d.source)}</td></tr>
        </table>
      </div>
      <div>
        <a class="cta" href="${esc(d.url)}" target="_blank" rel="noopener">View at ${esc(d.store)} ↗</a>
        <p style="color:var(--muted);font-size:13px">Opens the store's own search for this product. Prices move and stock runs out — confirm at checkout.</p>
      </div>
    </div>
    ${similar.length ? `<div class="similar"><h3>More in ${esc(d.category)}</h3><div class="grid">${similar.map(card).join("")}</div></div>` : ""}`;
  window.scrollTo(0, 0);
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDetail(m[1]);
  else renderList();
}

function renderStats() {
  const totalSaved = deals.reduce((s, d) => s + saved(d), 0);
  const avg = Math.round(deals.reduce((s, d) => s + pctOff(d), 0) / deals.length);
  const deep = deals.filter((d) => pctOff(d) >= 50).length;
  document.getElementById("stats").innerHTML = `
    <div class="stat"><b>${deals.length}</b><span>deals checked</span></div>
    <div class="stat"><b>${avg}%</b><span>average discount</span></div>
    <div class="stat"><b>${fmt(Math.round(totalSaved))}</b><span>total savings if you bought one of each</span></div>
    <div class="stat"><b>${deep}</b><span>deep cuts (50%+ off)</span></div>`;
}

function renderChips() {
  catsEl.innerHTML = ["All", ...CATEGORIES].map((c) =>
    `<button class="chip" data-cat="${esc(c)}" aria-pressed="${state.cat === c}">${esc(c)}</button>`).join("");
  catsEl.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => {
    state.cat = b.dataset.cat;
    renderChips();
    renderList();
  }));
  storeEl.innerHTML = ["All stores", ...STORES].map((s) => `<option>${esc(s)}</option>`).join("");
}

// Cyber Monday ends Monday 30 Nov 2026, 23:59:59 UTC.
const CYBER_END = Date.parse("2026-12-01T00:00:00Z");
function tick() {
  const ms = Math.max(0, CYBER_END - Date.now());
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  document.getElementById("cd-time").textContent = `${h}h ${String(m).padStart(2, "0")}m ${String(s).padStart(2, "0")}s`;
}

qEl.addEventListener("input", () => { state.q = qEl.value.trim(); renderList(); });
storeEl.addEventListener("change", () => { state.store = storeEl.value; renderList(); });
mindiscEl.addEventListener("change", () => { state.min = Number(mindiscEl.value); renderList(); });
sortEl.addEventListener("change", () => { state.sort = sortEl.value; renderList(); });
onlyRealEl.addEventListener("change", () => { state.onlyReal = onlyRealEl.checked; renderList(); });
window.addEventListener("hashchange", route);

renderStats();
renderChips();
route();
tick();
setInterval(tick, 1000);

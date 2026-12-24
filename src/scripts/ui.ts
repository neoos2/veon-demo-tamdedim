// Small client script: mobile menu, header compaction, catalogue filter. Content works without it.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// --- mobile menu
const btn = document.querySelector<HTMLButtonElement>("[data-menu-btn]");
const nav = document.querySelector<HTMLElement>("[data-nav]");
const desktop = window.matchMedia("(min-width: 64em)");
function setMenu(open: boolean) {
  if (!btn || !nav) return;
  btn.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("is-open", open);
  document.body.style.overflow = open ? "hidden" : "";
}
btn?.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
nav?.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && btn?.getAttribute("aria-expanded") === "true") { setMenu(false); btn.focus(); } });
desktop.addEventListener("change", () => setMenu(false));
// closed menu must not be reachable by keyboard on mobile
function syncInert() { if (nav) nav.toggleAttribute("inert", !desktop.matches && !nav.classList.contains("is-open")); }
syncInert();
new MutationObserver(syncInert).observe(nav ?? document.body, { attributes: true, attributeFilter: ["class"] });
desktop.addEventListener("change", syncInert);

// --- header compaction (transform only, desktop)
const header = document.querySelector<HTMLElement>("[data-header]");
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { header?.classList.toggle("is-compact", window.scrollY > 24); ticking = false; });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// --- catalogue filter
const registry = document.querySelector<HTMLElement>("[data-registry]");
const chips = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-filter]"));
const rows = Array.from(document.querySelectorAll<HTMLElement>("[data-row]"));
const groups = Array.from(document.querySelectorAll<HTMLElement>("[data-group]"));
const empty = document.querySelector<HTMLElement>("[data-empty]");
const count = document.querySelector<HTMLElement>("[data-count]");
const state: Record<string, string> = { city: "all", type: "all" };

function apply() {
  let shown = 0;
  for (const r of rows) {
    const ok = (state.city === "all" || r.dataset.city === state.city) && (state.type === "all" || r.dataset.type === state.type);
    r.hidden = !ok;
    if (ok) shown++;
  }
  for (const g of groups) g.hidden = !g.querySelector("[data-row]:not([hidden])");
  if (empty) empty.hidden = shown > 0;
  if (count) count.textContent = `Адрес: ${shown}`;
}
function setFilter(kind: string, value: string, animate = true) {
  state[kind] = value;
  chips.filter((c) => c.dataset.filter === kind).forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.value === value)));
  if (!registry || reduce || !animate) { apply(); return; }
  registry.classList.add("is-switching");
  window.setTimeout(() => { apply(); registry.classList.remove("is-switching"); }, 150);
}
chips.forEach((c) => c.addEventListener("click", () => setFilter(c.dataset.filter!, c.dataset.value!)));

// year index and anchors to a row: reveal the target if a filter hid it
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", () => {
    const id = a.getAttribute("href")?.slice(1);
    const target = id ? document.getElementById(id) : null;
    if (target && target.hidden) { setFilter("city", "all", false); setFilter("type", "all", false); target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
  });
});

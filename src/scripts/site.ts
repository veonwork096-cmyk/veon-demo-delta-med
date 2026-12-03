// Progressive enhancement: everything works as plain links without JS (#zapys, #footer-nav).
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => root.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(s));

/* ---------- 1. Call chooser (dropdown / bottom sheet) ---------- */
const panel = $("#call-panel");
const backdrop = $(".call-backdrop");
const callToggles = $$<HTMLAnchorElement>("[data-call-toggle]");
let lastTrigger: HTMLElement | null = null;

function setExpanded(list: HTMLElement[], open: boolean) {
  list.forEach((t) => t.setAttribute("aria-expanded", String(open)));
}
function openCall(trigger: HTMLElement) {
  if (!panel) return;
  closeMenu();
  lastTrigger = trigger;
  panel.hidden = false;
  if (backdrop) backdrop.hidden = false;
  requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add("is-open")));
  setExpanded(callToggles, true);
  $<HTMLAnchorElement>("a", panel)?.focus({ preventScroll: true });
}
function closeCall(returnFocus = true) {
  if (!panel || panel.hidden) return;
  panel.classList.remove("is-open");
  setExpanded(callToggles, false);
  if (backdrop) backdrop.hidden = true;
  const done = () => { if (!panel.classList.contains("is-open")) panel.hidden = true; };
  if (reduce) done(); else window.setTimeout(done, 320);
  if (returnFocus) lastTrigger?.focus({ preventScroll: true });
}
callToggles.forEach((t) => {
  t.setAttribute("role", "button");
  t.setAttribute("aria-expanded", "false");
  t.addEventListener("click", (e) => {
    e.preventDefault();
    if (panel && !panel.hidden && panel.classList.contains("is-open")) closeCall(); else openCall(t);
  });
});
$$("[data-call-close]").forEach((b) => b.addEventListener("click", () => closeCall()));
function isPhoneLayout() { return window.matchMedia("(max-width: 1023px)").matches; }
// Desktop dropdown closes when keyboard focus leaves it.
panel?.addEventListener("focusout", (e) => {
  const next = e.relatedTarget as Node | null;
  if (isPhoneLayout() || !next) return;
  if (!panel.contains(next) && !callToggles.some((t) => t.contains(next))) closeCall(false);
});
document.addEventListener("click", (e) => {
  if (!panel || panel.hidden) return;
  const t = e.target as Node;
  if (panel.contains(t) || callToggles.some((x) => x.contains(t))) return;
  closeCall(false);
});

/* ---------- Mobile menu ---------- */
const menu = $("#mobile-menu");
const menuToggle = $<HTMLAnchorElement>("[data-menu-toggle]");
function closeMenu(returnFocus = false) {
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Меню");
  document.body.style.overflow = "";
  if (returnFocus) menuToggle?.focus();
}
if (menu && menuToggle) {
  menuToggle.setAttribute("role", "button");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.addEventListener("click", (e) => {
    e.preventDefault();
    if (menu.hidden) {
      closeCall(false);
      menu.hidden = false;
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Закрити меню");
      document.body.style.overflow = "hidden";
      $<HTMLAnchorElement>("a", menu)?.focus();
    } else closeMenu();
  });
  $$("[data-menu-link]", menu).forEach((a) => a.addEventListener("click", () => closeMenu()));
  window.matchMedia("(min-width: 1024px)").addEventListener("change", () => closeMenu());
}
/* Focus stays inside the open mobile menu / bottom sheet (both are modal on phones). */
const focusables = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])')).filter((el) => el.getClientRects().length > 0);
function trapTab(e: KeyboardEvent, scope: HTMLElement[]) {
  const list = scope.flatMap((r) => (r.matches("a[href], button") ? [r] : focusables(r)));
  if (!list.length) return;
  const first = list[0], last = list[list.length - 1];
  const active = document.activeElement as HTMLElement | null;
  const inside = !!active && list.includes(active);
  if (e.shiftKey && (active === first || !inside)) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (active === last || !inside)) { e.preventDefault(); first.focus(); }
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    if (menu && !menu.hidden && menuToggle) trapTab(e, [menuToggle, menu]);
    else if (panel && !panel.hidden && isPhoneLayout()) trapTab(e, [panel]);
    return;
  }
  if (e.key !== "Escape") return;
  if (panel && !panel.hidden) closeCall();
  else if (menu && !menu.hidden) closeMenu(true);
});

/* ---------- Active nav item ---------- */
const navLinks = $$<HTMLAnchorElement>("[data-nav-link]");
const navTargets = navLinks.map((a) => $(a.hash)).filter((x): x is HTMLElement => !!x);
// Scroll spy by position (not observer events), so the state is always recomputed from where the page is now.
if (navTargets.length) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const line = window.innerHeight * 0.4;
    let current: HTMLElement | null = null;
    for (const t of navTargets) if (t.getBoundingClientRect().top <= line) current = t;
    const heroEl = $("#top");
    if (heroEl && heroEl.getBoundingClientRect().bottom > line) current = null;
    navLinks.forEach((a) => {
      if (current && a.hash === `#${current.id}`) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  window.addEventListener("pageshow", update);
  update();
}

/* ---------- 2. Mobile bottom bar after the first screen ---------- */
const bar = $(".bottom-bar");
const hero = $("#top");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([en]) => {
    bar.classList.toggle("is-shown", !en.isIntersecting);
  }, { threshold: 0 }).observe($(".hero__doors") ?? hero);
} else bar?.classList.add("is-shown");

/* ---------- 4a. Directions filter ---------- */
const filter = $<HTMLInputElement>("#dir-filter");
if (filter) {
  const items = $$("[data-dir]");
  const empty = $("#dir-empty");
  const status = $("#dir-status");
  const norm = (s: string) => s.toLocaleLowerCase("uk").replace(/[’'ʼ]/g, "").trim();
  filter.addEventListener("input", () => {
    const q = norm(filter.value);
    let n = 0;
    items.forEach((li) => {
      const hit = !q || norm(li.dataset.dir ?? "").includes(q);
      li.hidden = !hit;
      if (hit) n++;
    });
    if (empty) empty.hidden = n > 0;
    if (status) status.textContent = q ? `Знайдено напрямків: ${n}` : "";
  });
}

/* ---------- 4b. Check-up matrix hint ---------- */
const matrix = $("#checkup-matrix");
const hint = $("#checkup-hint");
if (matrix && hint) {
  matrix.addEventListener("change", (e) => {
    const input = e.target as HTMLInputElement;
    if (input.name !== "checkup") return;
    hint.classList.remove("is-in");
    const apply = () => {
      hint.textContent = `Напишіть: «${input.value}»`;
      hint.classList.add("is-in");
      const r = hint.getBoundingClientRect();
      const barH = window.matchMedia("(max-width: 767px)").matches ? 80 : 0;
      if (r.bottom > window.innerHeight - barH) hint.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    };
    if (reduce) apply(); else window.setTimeout(apply, 120);
  });
}

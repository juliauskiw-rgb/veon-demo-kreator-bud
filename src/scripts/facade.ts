// City and floor picker, phone call bar, one-time "settling" of finished buildings.
const $$ = <T extends HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
const facades = $$("[data-facade]");
const cityButtons = $$<HTMLButtonElement>("button[data-city]");
const live = document.querySelector<HTMLElement>("[data-live]");
const headerCall = document.querySelector<HTMLAnchorElement>(".header__call");
const bar = document.querySelector<HTMLAnchorElement>("[data-callbar]");

function replay(el: HTMLElement, cls: string) {
  if (reduce.matches) return;
  el.classList.remove("is-opening", "is-building", "is-first");
  void el.offsetWidth;
  el.classList.add(cls);
}

function updateBar(floor: HTMLElement) {
  const { name = "", price = "", tel = "", call = "" } = floor.dataset;
  // The header call button follows the chosen estate, so Ternopil and Lviv buyers do not reach the Kyiv office.
  if (headerCall) { headerCall.href = `tel:${tel}`; headerCall.setAttribute("aria-label", call); }
  if (!bar) return;
  bar.href = `tel:${tel}`;
  bar.querySelector("[data-bar-name]")!.textContent = name;
  bar.querySelector("[data-bar-price]")!.textContent = price;
  bar.setAttribute("aria-label", `${call}, ${price}`);
}

function openFloor(floor: HTMLElement, animate = true) {
  const facade = floor.closest<HTMLElement>("[data-facade]")!;
  for (const f of $$(".floor", facade)) {
    const on = f === floor;
    f.classList.toggle("is-open", on);
    f.classList.remove("is-opening");
    f.querySelector("button")!.setAttribute("aria-expanded", String(on));
  }
  if (animate) { facade.classList.remove("is-building", "is-first"); replay(floor, "is-opening"); }
  updateBar(floor);
}

function showCity(id: string, animate = true) {
  for (const b of cityButtons) b.setAttribute("aria-pressed", String(b.dataset.city === id));
  for (const f of facades) f.classList.toggle("is-active", f.dataset.facade === id);
  const facade = facades.find((f) => f.dataset.facade === id)!;
  if (animate) replay(facade, "is-building");
  updateBar(facade.querySelector<HTMLElement>(".floor.is-open")!);
  if (live && animate) live.textContent = `${facade.querySelector("h2")!.textContent}: ${$$(".floor", facade).length}`;
}

for (const facade of facades) {
  for (const floor of $$(".floor", facade)) {
    const button = floor.querySelector("button")!;
    button.setAttribute("aria-expanded", String(floor.classList.contains("is-open")));
    button.addEventListener("click", () => { if (!floor.classList.contains("is-open")) openFloor(floor); });
  }
  // Arrow keys walk between floors, like an accordion.
  facade.addEventListener("keydown", (e) => {
    const list = $$<HTMLButtonElement>(".floor__button", facade);
    const i = list.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const next = e.key === "ArrowDown" ? i + 1 : e.key === "ArrowUp" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : -1;
    if (next < 0 || next >= list.length) return;
    e.preventDefault();
    list[next].focus();
  });
}
for (const b of cityButtons) b.addEventListener("click", () => showCity(b.dataset.city!));
for (const a of $$<HTMLAnchorElement>("[data-goto]")) {
  a.addEventListener("click", () => {
    const [city, id] = a.dataset.goto!.split("/");
    showCity(city, false);
    openFloor(document.getElementById(`zhk-${id}`)!);
  });
}

const menu = document.querySelector<HTMLDetailsElement>(".menu");
if (menu) {
  menu.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) menu.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")!.focus(); } });
  document.addEventListener("click", (e) => { if (!menu.contains(e.target as Node)) menu.open = false; });
}

if ("IntersectionObserver" in window) {
  const seen = new Map<Element, boolean>();
  const zones = [document.getElementById("vybir")!, document.getElementById("kontakty")!];
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) seen.set(e.target, e.isIntersecting);
    bar?.classList.toggle("is-shown", !zones.some((z) => seen.get(z)));
  });
  zones.forEach((z) => io.observe(z));

  const rows = $$(".state__row");
  const settle = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("is-settled"); settle.unobserve(e.target); }
  }, { rootMargin: "0px 0px -12% 0px" });
  rows.forEach((r) => { r.classList.add("will-settle"); settle.observe(r); });
}

/** App principal — Huerto FCA */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  if (typeof mountLayout === "function" && page) {
    mountLayout(page);
  }

  initIcons();
  initMobileNav();
  initHeaderScroll();
  initReveal();
  initSearch();
  initFilters();
  initVolunteerForm();
});

function initIcons() {
  if (window.lucide) lucide.createIcons();
}

function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMobile");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    nav.setAttribute("aria-hidden", String(!open));
  });

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      nav.setAttribute("aria-hidden", "true");
    });
  });
}

function initHeaderScroll() {
  const header = document.getElementById("siteHeader");
  if (!header) return;
  const hasHeroNav = document.body.classList.contains("has-hero-nav");
  const onScroll = () => {
    const scrolled = window.scrollY > 24;
    header.classList.toggle("is-scrolled", scrolled);
    if (hasHeroNav) {
      header.classList.toggle("is-over-hero", !scrolled);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

function initSearch() {
  const input = document.getElementById("plantSearch");
  const grid = document.getElementById("plantsGrid");
  if (!input || !grid) return;

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    grid.querySelectorAll(".plant-card").forEach((card) => {
      const text = (card.dataset.search || "").toLowerCase();
      card.style.display = !q || text.includes(q) ? "" : "none";
    });
    const visible = [...grid.querySelectorAll(".plant-card")].filter(
      (c) => c.style.display !== "none"
    );
    const empty = document.getElementById("plantsEmpty");
    if (empty) empty.hidden = visible.length > 0;
  });
}

function initFilters() {
  const bar = document.getElementById("filterBar");
  const grid = document.getElementById("workshopsGrid");
  if (!bar || !grid) return;

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (!btn) return;
    bar.querySelectorAll("[data-filter]").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    const filter = btn.dataset.filter;
    grid.querySelectorAll(".video-card").forEach((card) => {
      const cat = card.dataset.category;
      card.style.display = filter === "Todos" || cat === filter ? "" : "none";
    });
  });
}

function initVolunteerForm() {
  const form = document.getElementById("volunteerForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const toast = document.getElementById("formToast");
    if (toast) {
      toast.hidden = false;
      toast.classList.add("is-visible");
      form.reset();
      setTimeout(() => toast.classList.remove("is-visible"), 4000);
    }
  });
}

function mountPlantsGrid(containerId) {
  const el = document.getElementById(containerId);
  if (!el || typeof HUERTO_DATA === "undefined") return;
  el.innerHTML = HUERTO_DATA.plants.map(renderPlantCard).join("");
  initIcons();
  initReveal();
}

function mountWorkshopsGrid(containerId, limit) {
  const el = document.getElementById(containerId);
  if (!el) return;
  const items = limit ? HUERTO_DATA.workshops.slice(0, limit) : HUERTO_DATA.workshops;
  el.innerHTML = items.map((w) => renderWorkshopCard(w)).join("");
  initIcons();
  initReveal();
}

function mountEventsGrid(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = HUERTO_DATA.events.map(renderEventCard).join("");
  initIcons();
  initReveal();
}

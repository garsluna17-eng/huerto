/** Componentes compartidos — Huerto FCA */
const NAV_ITEMS = [
  { href: "index.html", label: "Inicio", id: "inicio" },
  { href: "especies.html", label: "Especies", id: "especies" },
  { href: "talleres.html", label: "Talleres", id: "talleres" },
  { href: "jornadas.html", label: "Jornadas", id: "jornadas" },
  { href: "voluntariado.html", label: "Voluntariado", id: "voluntariado" },
];

function renderHeader(activeId) {
  const links = NAV_ITEMS.map(
    (item) =>
      `<a href="${item.href}" class="nav-link${item.id === activeId ? " nav-link--active" : ""}">${item.label}</a>`
  ).join("");

  return `
    <header class="site-header" id="siteHeader">
      <div class="header-inner">
        <a href="index.html" class="logo">
          <span class="logo-mark"><i data-lucide="leaf"></i></span>
          <span class="logo-name">Huerto FCA</span>
        </a>
        <nav class="nav-desktop" aria-label="Principal">${links}</nav>
        <button class="menu-toggle" id="menuToggle" aria-label="Menú" aria-expanded="false">
          <i data-lucide="menu"></i>
        </button>
      </div>
      <nav class="nav-mobile" id="navMobile" aria-hidden="true">${links}</nav>
    </header>`;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <span class="logo-mark logo-mark--sm"><i data-lucide="leaf"></i></span>
          <span>Huerto FCA — UABC</span>
        </div>
        <p class="footer-meta">
          Facultad de Contaduría y Administración · Universidad Autónoma de Baja California
        </p>
      </div>
      <div class="footer-bottom">
        <p>Sistema de Identificación Botánica y Vinculación Digital © ${new Date().getFullYear()}</p>
      </div>
    </footer>`;
}

function renderStats() {
  return HUERTO_DATA.stats
    .map(
      (s) => `
      <div class="stat-item reveal">
        <span class="stat-value">${s.value}</span>
        <span class="stat-label">${s.label}</span>
      </div>`
    )
    .join("");
}

function renderPlantCard(plant) {
  return `
    <article class="plant-card reveal" data-search="${plant.common} ${plant.scientific} ${plant.family} ${plant.category}">
      <a href="especies.html#${plant.id}" class="plant-card-link">
        <div class="plant-card-img">
          <img src="${plant.image}" alt="${plant.common}" loading="lazy" />
          <span class="plant-card-badge">${plant.category}</span>
        </div>
        <div class="plant-card-body">
          <h3>${plant.common}</h3>
          <p class="plant-scientific"><em>${plant.scientific}</em></p>
          <p class="plant-meta">${plant.family} · ${plant.care}</p>
        </div>
      </a>
    </article>`;
}

function renderWorkshopCard(w, variant = "default") {
  const cls = variant === "hero" ? "video-card video-card--tall" : "video-card";
  return `
    <article class="${cls} reveal" data-category="${w.category}">
      <div class="video-card-media">
        <img src="${w.image}" alt="" loading="lazy" />
        <span class="video-card-cat">${w.category}</span>
        <span class="video-card-time">${w.duration}</span>
        <button type="button" class="video-card-play" aria-label="Reproducir">
          <i data-lucide="play"></i>
        </button>
        <div class="video-card-gradient"></div>
      </div>
      <div class="video-card-content">
        <h3>${w.title}</h3>
        <p>${w.desc}</p>
      </div>
    </article>`;
}

function renderEventCard(event) {
  const pct = Math.round((event.registered / event.spots) * 100);
  const fewSpots = event.spots - event.registered <= 5;
  return `
    <article class="event-card reveal">
      <div class="event-card-date">
        <span class="event-type">${event.type}</span>
        <time>${event.dateLabel}</time>
      </div>
      <div class="event-card-body">
        <h3>${event.title}</h3>
        <p>${event.description}</p>
        <p class="event-location"><i data-lucide="map-pin"></i> ${event.location}</p>
        <div class="event-spots">
          <div class="event-progress"><span style="width:${pct}%"></span></div>
          <span>${event.registered}/${event.spots} lugares${fewSpots ? " · ¡Quedan pocos!" : ""}</span>
        </div>
        <a href="voluntariado.html" class="btn btn-sm btn-primary">Inscribirme</a>
      </div>
    </article>`;
}

function mountLayout(activeId) {
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");
  if (headerEl) headerEl.outerHTML = renderHeader(activeId);
  if (footerEl) footerEl.outerHTML = renderFooter();
}

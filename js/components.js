/** Componentes compartidos — Huerto FCA */
const LOGO_UABC_FCA = "assets/inscripcion/logo-uabc-fca.png";

function renderInstLogo(variant = "default") {
  return `
    <div class="inst-logo-wrap inst-logo-wrap--${variant}">
      <img src="${LOGO_UABC_FCA}" alt="Universidad Autónoma de Baja California y Facultad de Contaduría y Administración" class="inst-logo-combo" width="220" height="64" />
    </div>`;
}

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
      <div class="container footer-logos-wrap">
        ${renderInstLogo("footer")}
      </div>
      <div class="container footer-grid">
        <div class="footer-brand">
          <span class="logo-mark logo-mark--sm"><i data-lucide="leaf"></i></span>
          <span>Huerto FCA — UABC</span>
        </div>
        <p class="footer-meta">
          Facultad de Contaduría y Administración · Campus Tijuana
        </p>
      </div>
      <div class="footer-bottom">
        <p>Sistema de Identificación Botánica y Vinculación Digital © ${new Date().getFullYear()}</p>
      </div>
    </footer>`;
}

function renderPageHero(pageKey, innerHtml) {
  const img = HUERTO_DATA.pageHeroes[pageKey] || HUERTO_DATA.pageHeroes.especies;
  const narrow = pageKey === "especies" || pageKey === "jornadas" ? " container--narrow" : "";
  return `
    <section class="page-hero">
      <div class="page-hero__bg">
        <img src="${img}" alt="" />
        <div class="page-hero__overlay"></div>
      </div>
      <div class="container${narrow}">
        ${innerHtml}
      </div>
    </section>`;
}

function renderPlantCard(plant) {
  const fallback = "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=600&q=80";
  const searchText = [plant.common, plant.scientific, plant.family, plant.category, plant.description]
    .concat(plant.benefits || [])
    .join(" ");
  const harvestChip = plant.harvest
    ? `<span class="plant-chip">⏳ ${plant.harvest}</span>`
    : "";
  return `
    <article class="plant-card reveal" data-plant-id="${plant.id}" data-filter="${plant.filterGroup}" data-search="${searchText}">
      <button type="button" class="plant-card-btn" aria-label="Ver ficha de ${plant.common}">
        <div class="plant-card-img">
          <img src="${plant.image}" alt="${plant.common}" loading="lazy" onerror="this.src='${fallback}'" />
          <span class="plant-card-badge">${plant.category}</span>
        </div>
        <div class="plant-card-body">
          <h3>${plant.common}</h3>
          <p class="plant-scientific"><em>${plant.scientific}</em></p>
          <div class="plant-chips">
            <span class="plant-chip">💧 ${plant.water}</span>
            <span class="plant-chip">☀️ ${plant.light}</span>
            ${harvestChip}
          </div>
        </div>
      </button>
    </article>`;
}

function renderPlantDetail(plant) {
  const harvestStat = plant.harvest
    ? `<div class="plant-stat">
        <span class="plant-stat-icon" aria-hidden="true">⏳</span>
        <span class="plant-stat-label">Cosecha</span>
        <strong>${plant.harvest}</strong>
      </div>`
    : "";
  const familyLine =
    plant.family && plant.family !== "—"
      ? `<p class="plant-detail-family">Familia: ${plant.family}</p>`
      : "";
  const benefitsList = (plant.benefits || [])
    .map((b) => `<li>${b}</li>`)
    .join("");

  return `
    <article class="plant-detail">
      <div class="plant-detail-hero">
        <img src="${plant.image}" alt="${plant.common}" />
        <div class="plant-detail-hero-overlay"></div>
        <div class="plant-detail-hero-text">
          <span class="plant-detail-badge">${plant.category}</span>
          <h2 id="plantModalTitle">${plant.common}</h2>
          <p class="plant-detail-scientific"><em>${plant.scientific}</em></p>
          ${familyLine}
        </div>
      </div>
      <div class="plant-detail-body">
        <div class="plant-stats">
          <div class="plant-stat">
            <span class="plant-stat-icon" aria-hidden="true">💧</span>
            <span class="plant-stat-label">Riego</span>
            <strong>${plant.water}</strong>
          </div>
          <div class="plant-stat">
            <span class="plant-stat-icon" aria-hidden="true">☀️</span>
            <span class="plant-stat-label">Luz</span>
            <strong>${plant.light}</strong>
          </div>
          <div class="plant-stat">
            <span class="plant-stat-icon" aria-hidden="true">🌱</span>
            <span class="plant-stat-label">Tipo</span>
            <strong>${plant.category}</strong>
          </div>
          ${harvestStat}
        </div>
        <section class="plant-detail-section">
          <h3>Descripción</h3>
          <p>${plant.description}</p>
        </section>
        <section class="plant-detail-section">
          <h3>Beneficios / Usos</h3>
          <ul class="plant-benefits">${benefitsList}</ul>
        </section>
        <section class="plant-detail-section plant-detail-section--grow">
          <h3>${plant.growLabel || "Cómo cultivarlo"}</h3>
          <p>${plant.growTips}</p>
        </section>
      </div>
    </article>`;
}

function renderStudentSignupModal() {
  const data = HUERTO_DATA.studentSignup;
  if (!data) return "";

  const steps = data.steps
    .map(
      (s) => `
      <li class="signup-step">
        <div class="signup-step-num" aria-hidden="true">${s.step}</div>
        <div class="signup-step-card">
          <div class="signup-step-media">
            <img src="${s.image}" alt="${s.alt}" loading="lazy" />
          </div>
          <p class="signup-step-text">${s.text}</p>
        </div>
      </li>`
    )
    .join("");

  return `
    <div class="signup-modal-inner">
      <header class="signup-modal-header">
        <div class="signup-modal-logos">
          <img src="${LOGO_UABC_FCA}" alt="Universidad Autónoma de Baja California y Facultad de Contaduría y Administración" class="signup-logo-combo" />
        </div>
        <p class="signup-modal-eyebrow">Universidad Autónoma de Baja California</p>
        <h2 id="studentSignupTitle">Inscripción al Huerto</h2>
        <p class="signup-modal-sub">Facultad de Contaduría y Administración · Campus Tijuana</p>
      </header>
      <div class="signup-modal-body">
        <p class="signup-modal-intro">
          Sigue estos cuatro pasos en el portal institucional para registrarte en el programa de servicio social del Huerto FCA.
        </p>
        <ol class="signup-steps">${steps}</ol>
        <div class="signup-modal-footer">
          <a href="${data.portalUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Ir a siii.uabc.mx <i data-lucide="external-link"></i>
          </a>
          <p class="signup-modal-note">
            Busca el programa <strong>HUERTOS URBANOS</strong> en la Unidad Receptora FCA.
          </p>
        </div>
      </div>
    </div>`;
}

function renderWorkshopCard(w, variant = "default") {
  const cls = variant === "hero" ? "video-card video-card--tall" : "video-card";
  const thumb = w.image
    ? w.image
    : w.youtubeId
      ? `https://img.youtube.com/vi/${w.youtubeId}/hqdefault.jpg`
      : "";
  const badge = w.isShort
    ? '<span class="video-card-time">Short</span>'
    : '<span class="video-card-time"><i data-lucide="youtube"></i> YouTube</span>';
  return `
    <article class="${cls} reveal" data-category="${w.category}">
      <a href="${w.url}" class="video-card-link" target="_blank" rel="noopener noreferrer" aria-label="Ver en YouTube: ${w.title}">
        <div class="video-card-media">
          <img src="${thumb}" alt="" loading="lazy" />
          <span class="video-card-cat">${w.category}</span>
          ${badge}
          <span class="video-card-play" aria-hidden="true">
            <i data-lucide="play"></i>
          </span>
          <div class="video-card-gradient"></div>
        </div>
        <div class="video-card-content">
          <h3>${w.title}</h3>
          <p>${w.desc}</p>
        </div>
      </a>
    </article>`;
}

function renderEventCard(event) {
  const pct = Math.round((event.registered / event.spots) * 100);
  const fewSpots = event.spots - event.registered <= 5;
  const dateNote = event.dateNote || "Fecha por confirmar";
  return `
    <article class="event-card reveal">
      <div class="event-card-date">
        <span class="event-type">${event.type}</span>
        <span class="event-date-note">${dateNote}</span>
        <span class="event-time"><i data-lucide="clock"></i> ${event.timeLabel}</span>
      </div>
      <div class="event-card-body">
        <h3>${event.title}</h3>
        <p>${event.description}</p>
        <p class="event-location"><i data-lucide="map-pin"></i> ${event.location}</p>
        <p class="event-date-hint">Consulta fechas actualizadas en <a href="voluntariado.html">Voluntariado</a>.</p>
        <div class="event-spots">
          <div class="event-progress"><span style="width:${pct}%"></span></div>
          <span>${event.registered}/${event.spots} lugares${fewSpots ? " · ¡Quedan pocos!" : ""}</span>
        </div>
        <a href="voluntariado.html" class="btn btn-sm btn-primary">Inscribirme</a>
      </div>
    </article>`;
}

function mountHeroLogos() {
  const heroInner = document.querySelector(".hero-inner");
  if (heroInner && !heroInner.querySelector(".inst-logo-wrap")) {
    heroInner.insertAdjacentHTML("afterbegin", renderInstLogo("hero"));
  }
}

function mountLayout(activeId) {
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");
  if (headerEl) headerEl.outerHTML = renderHeader(activeId);
  if (footerEl) footerEl.outerHTML = renderFooter();
  mountHeroLogos();
}

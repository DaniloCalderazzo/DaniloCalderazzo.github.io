(function () {
  const config = window.GAMECRAFT_CONFIG || {};
  const games = window.GAMECRAFT_GAMES || [];

  const UI_I18N = {
    es: {
      pageTitle: "GameCraft — Juegos minimalistas. Sin publicidad. Hechos con IA.",
      metaDesc:
        "Estudio independiente de videojuegos minimalistas, sin publicidad y creados con inteligencia artificial. Explorá el catálogo *Craft, incluido SudokuCraft.",
      "nav.principles": "Principios",
      "nav.catalog": "Catálogo",
      "nav.about": "Sobre nosotros",
      "nav.donate": "Donar",
      "nav.donations": "Donaciones",
      "nav.socials": "Redes",
      "nav.faq": "FAQ",
      "nav.support": "Apoyar",
      "hero.eyebrow": "Estudio Independiente",
      "hero.title": "Juegos puros.<br />Cero <span>publicidad</span>.",
      "hero.lead":
        "Diseñamos videojuegos minimalistas, rápidos y pensados para respetar tu tiempo. Construidos con flujos asistidos por IA e inspirados en la filosofía abierta de <strong>ArtCraft</strong>.",
      "hero.badgeAI": "HECHO CON IA",
      "hero.badgeAds": "0 ANUNCIOS",
      "hero.badgeTrackers": "SIN TRACKERS",
      "hero.badgeOffline": "OFFLINE OK",
      "hero.ctaCatalog": "Explorar catálogo",
      "hero.ctaSupport": "Apoyar el estudio",
      "pillars.kicker": "01 / Manifiesto",
      "pillars.title": "Por qué existe GameCraft",
      "pillars.subtitle":
        "Los juegos casuales se llenaron de banners, esperas artificiales y permisos innecesarios. Volvemos a lo esencial.",
      "pillars.p1.index": "01 · SIN ANUNCIOS",
      "pillars.p1.title": "Cero interrupciones",
      "pillars.p1.desc":
        "Nada de pop-ups entre partidas, nada de videos obligatorios para continuar, nada de trackers ocultos.",
      "pillars.p2.index": "02 · MINIMALISMO",
      "pillars.p2.title": "Diseño que respira",
      "pillars.p2.desc":
        "Interfaces oscuras de alto contraste, reglas claras desde el primer segundo y sesiones pensadas para descansar la mente.",
      "pillars.p3.index": "03 · HECHO CON IA",
      "pillars.p3.title": "Transparencia creativa",
      "pillars.p3.desc":
        "Combinamos criterio humano de diseño con herramientas de IA para iterar más rápido y mantener cada juego liviano y gratuito.",
      "catalog.kicker": "02 / Catálogo",
      "catalog.title": "La familia *Craft",
      "catalog.filterAll": "Todos",
      "catalog.filterAvailable": "Disponible",
      "catalog.filterProgress": "En desarrollo",
      "catalog.filterSoon": "Próximamente",
      "catalog.viewDetails": "Ver ficha",
      "spotlight.kicker": "03 / Lanzamiento Destacado",
      "spotlight.title": "Conocé SudokuCraft",
      "spotlight.subtitle":
        "Nuestro primer título bajo el sistema modular *Craft: clásico, silencioso y pensado para jugar en modo oscuro sin distracciones.",
      "spotlight.badgeStatus": "Disponible",
      "spotlight.badgeAI": "HECHO CON IA",
      "spotlight.badgeAds": "0 ANUNCIOS",
      "spotlight.desc":
        "Una app de sudoku minimalista que elimina menús saturados y publicidad invasiva. Solo vos, la grilla, notas de lápiz fluidas y un acento ámbar cómodo para sesiones largas.",
      "spotlight.f1": "Tableros 9×9 y múltiples dificultades",
      "spotlight.f2": "Modo oscuro nativo de alto contraste",
      "spotlight.f3": "Notas de lápiz y resaltado inteligente",
      "spotlight.f4": "100% offline, sin cuentas ni trackers",
      "spotlight.ctaDetails": "Ver ficha completa",
      "spotlight.ctaSupport": "Apoyar el desarrollo",
      "about.kicker": "04 / Sobre Nosotros",
      "about.title": "Un taller indie con filosofía abierta",
      "about.subtitle":
        "Inspirados en la propuesta de ArtCraft, construimos software recreativo honesto, modular y libre de ruido comercial.",
      "about.p1":
        "<strong>GameCraft</strong> nació con una idea simple: ¿qué pasaría si un estudio de videojuegos usara inteligencia artificial no para saturar tiendas de clones con publicidad, sino para hacer <strong>mejores juegos minimalistas, gratis y sin anuncios</strong>?",
      "about.p2":
        "Al igual que ArtCraft replantea las herramientas creativas sin suscripciones asfixiantes, nosotros aplicamos el mismo criterio a cada juego de la familia <strong>*Craft</strong>: identidad visual coherente, foco total en la mecánica y respeto absoluto por el jugador.",
      "about.p3":
        "La IA nos acelera en prototipado, código y pruebas; las decisiones de estética, ritmo, accesibilidad y propósito siempre pasan por criterio humano.",
      "about.statAds": "ANUNCIOS",
      "about.statGames": "TÍTULOS *CRAFT",
      "about.statTrackers": "SIN TRACKERS",
      "donate.eyebrow": "Donaciones voluntarias",
      "donate.copy": "Copiar",
      "donate.copied": "Alias copiado",
      "socials.kicker": "05 / Comunidad",
      "socials.title": "Seguinos en redes",
      "socials.subtitle":
        "Compartimos prototipos, el proceso de desarrollo con IA y cada nuevo lanzamiento sin anuncios.",
      "faq.kicker": "06 / Preguntas Frecuentes",
      "faq.title": "Dudas rápidas",
      "faq.q1": "¿De verdad los juegos no tienen publicidad?",
      "faq.a1":
        "Sí. Ningún juego de GameCraft incluye banners, anuncios intersticiales ni videos recompensados. El proyecto se sostiene mediante donaciones voluntarias de quienes lo disfrutan.",
      "faq.q2": "¿Cómo usan inteligencia artificial en el desarrollo?",
      "faq.a2":
        "Usamos IA como asistente de programación, prototipado de niveles, validación de reglas y exploración de ideas. Cada título se diseña, pule y prueba buscando una experiencia limpia y coherente.",
      "faq.q3": "¿Funcionan sin conexión a internet?",
      "faq.a3":
        "La mayoría de los juegos de la familia *Craft (empezando por SudokuCraft) están pensados para funcionar 100% offline y guardar tu progreso localmente en tu dispositivo.",
      "faq.q4": "¿Puedo sugerir un nuevo juego o aportar al estudio?",
      "faq.a4Prefix":
        "Claro. Podés apoyar con una donación en cualquiera de los botones de arriba o escribirnos a ",
      "faq.a4Suffix": " con tu idea para el próximo *Craft.",
      "footer.brandGuide": "Guía de marca",
      "footer.meta": "Sin trackers · Inspirado en ArtCraft",
      "modal.controlsPrefix": "CONTROLES",
      "modal.supportFallback": "Apoyar desarrollo",
      "snake.title": "VIBORITA <span>·</span> MINI",
      "snake.idleTitle": "La Viborita",
      "snake.idleSub": "Flechas / WASD o botones",
      "snake.play": "Jugar",
      "snake.hint": "↑ ↓ ← → · WASD · ESPACIO para pausa",
      "snake.pause": "Pausa",
      "snake.pauseSub": "Espacio o botón para seguir",
      "snake.continue": "Continuar",
      "snake.over": "Fin",
      "snake.overSub": "Tocá para volver a jugar",
      "snake.retry": "Reintentar",
      "snake.pts": "pts"
    },
    en: {
      pageTitle: "GameCraft — Minimalist games. Zero ads. Crafted with AI.",
      metaDesc:
        "Independent studio creating minimalist, ad-free video games crafted with AI. Explore the *Craft catalog, including SudokuCraft.",
      "nav.principles": "Principles",
      "nav.catalog": "Catalog",
      "nav.about": "About",
      "nav.donate": "Donate",
      "nav.donations": "Donations",
      "nav.socials": "Socials",
      "nav.faq": "FAQ",
      "nav.support": "Support",
      "hero.eyebrow": "Independent Studio",
      "hero.title": "Pure games.<br />Zero <span>ads</span>.",
      "hero.lead":
        "We design minimalist, fast video games built to respect your time. Created with AI-assisted workflows and inspired by the open philosophy of <strong>ArtCraft</strong>.",
      "hero.badgeAI": "MADE WITH AI",
      "hero.badgeAds": "ZERO ADS",
      "hero.badgeTrackers": "NO TRACKERS",
      "hero.badgeOffline": "OFFLINE OK",
      "hero.ctaCatalog": "Explore catalog",
      "hero.ctaSupport": "Support the studio",
      "pillars.kicker": "01 / Manifesto",
      "pillars.title": "Why GameCraft exists",
      "pillars.subtitle":
        "Casual games got buried in banners, artificial timers, and unnecessary permissions. We're going back to basics.",
      "pillars.p1.index": "01 · ZERO ADS",
      "pillars.p1.title": "No interruptions",
      "pillars.p1.desc":
        "No pop-ups between rounds, no forced videos to keep playing, and no hidden trackers.",
      "pillars.p2.index": "02 · MINIMALISM",
      "pillars.p2.title": "Design that breathes",
      "pillars.p2.desc":
        "High-contrast dark interfaces, clear rules from the first second, and sessions built to rest your mind.",
      "pillars.p3.index": "03 · MADE WITH AI",
      "pillars.p3.title": "Creative transparency",
      "pillars.p3.desc":
        "We pair human design judgment with AI tools to iterate faster and keep every game lightweight and free.",
      "catalog.kicker": "02 / Catalog",
      "catalog.title": "The *Craft family",
      "catalog.filterAll": "All",
      "catalog.filterAvailable": "Available",
      "catalog.filterProgress": "In progress",
      "catalog.filterSoon": "Coming soon",
      "catalog.viewDetails": "Details",
      "spotlight.kicker": "03 / Featured Release",
      "spotlight.title": "Meet SudokuCraft",
      "spotlight.subtitle":
        "Our first title in the modular *Craft system: classic, quiet, and designed dark-mode first with zero distractions.",
      "spotlight.badgeStatus": "Available",
      "spotlight.badgeAI": "MADE WITH AI",
      "spotlight.badgeAds": "ZERO ADS",
      "spotlight.desc":
        "A minimalist Sudoku app that removes cluttered menus and intrusive ads. Just you, the grid, smooth pencil notes, and a calm amber accent built for long sessions.",
      "spotlight.f1": "9×9 boards with multiple difficulties",
      "spotlight.f2": "High-contrast native dark mode",
      "spotlight.f3": "Smart pencil notes and highlighting",
      "spotlight.f4": "100% offline, no accounts or trackers",
      "spotlight.ctaDetails": "View full sheet",
      "spotlight.ctaSupport": "Support development",
      "about.kicker": "04 / About Us",
      "about.title": "An indie workshop with an open mindset",
      "about.subtitle":
        "Inspired by ArtCraft, we build honest, modular recreational software free of commercial clutter.",
      "about.p1":
        "<strong>GameCraft</strong> started with a simple question: what if a game studio used AI not to flood app stores with ad-filled clones, but to build <strong>better minimalist games, free and ad-free</strong>?",
      "about.p2":
        "Just as ArtCraft rethinks creative tools without draining subscriptions, we apply the same discipline to every game in the <strong>*Craft</strong> family: cohesive visuals, pure mechanics, and respect for the player.",
      "about.p3":
        "AI speeds up prototyping, code, and testing—while aesthetics, pacing, accessibility, and purpose always come from human judgment.",
      "about.statAds": "ADS",
      "about.statGames": "*CRAFT TITLES",
      "about.statTrackers": "NO TRACKERS",
      "donate.eyebrow": "Voluntary donations",
      "donate.copy": "Copy",
      "donate.copied": "Alias copied",
      "socials.kicker": "05 / Community",
      "socials.title": "Follow us",
      "socials.subtitle":
        "We share prototypes, AI-assisted dev updates, and every new ad-free release.",
      "faq.kicker": "06 / FAQ",
      "faq.title": "Quick answers",
      "faq.q1": "Are the games really ad-free?",
      "faq.a1":
        "Yes. No GameCraft title includes banners, interstitials, or rewarded video ads. The project is sustained through voluntary donations from players.",
      "faq.q2": "How do you use AI during development?",
      "faq.a2":
        "We use AI as an assistant for coding, level prototyping, rule validation, and exploring ideas. Every title is designed, refined, and tested for a clean, cohesive experience.",
      "faq.q3": "Do they work offline?",
      "faq.a3":
        "Most games in the *Craft family (starting with SudokuCraft) are built to work 100% offline and save your progress locally on your device.",
      "faq.q4": "Can I suggest a new game or contribute?",
      "faq.a4Prefix":
        "Of course. You can support the studio using either donation button above, or email us at ",
      "faq.a4Suffix": " with your idea for the next *Craft title.",
      "footer.brandGuide": "Brand guide",
      "footer.meta": "No trackers · Inspired by ArtCraft",
      "modal.controlsPrefix": "CONTROLS",
      "modal.supportFallback": "Support development",
      "snake.title": "SNAKE <span>·</span> MINI",
      "snake.idleTitle": "Snake",
      "snake.idleSub": "Arrows / WASD or buttons",
      "snake.play": "Play",
      "snake.hint": "↑ ↓ ← → · WASD · SPACE to pause",
      "snake.pause": "Paused",
      "snake.pauseSub": "Space or button to resume",
      "snake.continue": "Resume",
      "snake.over": "Game Over",
      "snake.overSub": "Tap to play again",
      "snake.retry": "Retry",
      "snake.pts": "pts"
    }
  };

  function pick(val, lang) {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      return val[lang] ?? val.es ?? val.en ?? "";
    }
    return val ?? "";
  }

  let currentLang = "es";
  try {
    const saved = localStorage.getItem("gamecraft-lang");
    if (saved === "es" || saved === "en") currentLang = saved;
  } catch {}

  let currentFilter = "todos";
  let activeGameId = null;

  const root = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
  const navLogo = document.getElementById("navLogo");
  const footerLogo = document.getElementById("footerLogo");
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const catalogGrid = document.getElementById("catalogGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const toastEl = document.getElementById("toast");

  const modalBackdrop = document.getElementById("gameModal");
  const closeModalBtn = document.getElementById("closeModal");
  const modalIcon = document.getElementById("modalIcon");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalBadges = document.getElementById("modalBadges");
  const modalDesc = document.getElementById("modalDesc");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalControls = document.getElementById("modalControls");
  const modalNote = document.getElementById("modalNote");
  const modalCta = document.getElementById("modalCta");

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2000);
  }

  /* ---------- Tema Dark / Light ---------- */
  let drawSnakeRef = null;
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeToggle.textContent = theme.toUpperCase();
    const logoSrc =
      theme === "dark"
        ? "logos/gamecraft-isotipo-dark.svg"
        : "logos/gamecraft-isotipo-light.svg";
    [navLogo, footerLogo].forEach((img) => {
      if (img) img.src = logoSrc;
    });
    try {
      localStorage.setItem("gamecraft-theme", theme);
    } catch {}
    if (drawSnakeRef) drawSnakeRef();
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("gamecraft-theme") || "dark";
  } catch {}
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  /* ---------- Menú móvil ---------- */
  menuToggle.addEventListener("click", () => {
    const open = mobileDrawer.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "×" : "☰";
  });
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileDrawer.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });

  /* ---------- Render de Catálogo ---------- */
  function renderCatalog(filter) {
    currentFilter = filter;
    const dict = UI_I18N[currentLang];
    const list =
      filter === "todos" ? games : games.filter((g) => g.status === filter);

    catalogGrid.innerHTML = list
      .map((game) => {
        const badges = pick(game.badges, currentLang) || [];
        return `
          <article class="game-card ${game.featured ? "featured" : ""}">
            <div class="game-card-top">
              <div class="game-identity">
                <img src="${game.icon}" alt="Icon ${game.name}" loading="lazy" />
                <div>
                  <div class="game-name">${game.prefix}<span>${game.suffix}</span></div>
                  <div class="game-genre">${pick(game.genre, currentLang)}</div>
                </div>
              </div>
              <span class="badge status-${game.status}">${pick(game.statusLabel, currentLang)}</span>
            </div>
            <p class="game-desc">${pick(game.shortDesc, currentLang)}</p>
            <div class="badge-row">
              ${badges
                .slice(0, 2)
                .map(
                  (b) =>
                    `<span class="badge ${b.includes("IA") || b.includes("AI") ? "accent" : ""}">${b}</span>`
                )
                .join("")}
            </div>
            <div class="game-footer">
              <span class="game-meta">${pick(game.version, currentLang)} · ${game.session}</span>
              <button class="btn btn-secondary btn-sm" type="button" data-game-id="${game.id}">${dict["catalog.viewDetails"]}</button>
            </div>
          </article>
        `;
      })
      .join("");

    catalogGrid.querySelectorAll("[data-game-id]").forEach((btn) => {
      btn.addEventListener("click", () => openModal(btn.dataset.gameId));
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalog(btn.dataset.filter);
    });
  });

  /* ---------- Modal de juego ---------- */
  function openModal(id) {
    const game = games.find((g) => g.id === id);
    if (!game) return;
    activeGameId = id;
    const dict = UI_I18N[currentLang];

    modalIcon.src = game.icon;
    modalIcon.alt = `Icon ${game.name}`;
    modalTitle.innerHTML = `${game.prefix}<span>${game.suffix}</span>`;
    modalMeta.textContent = `${pick(game.genre, currentLang)} · ${pick(game.version, currentLang)} · ${game.session}`;
    const badges = pick(game.badges, currentLang) || [];
    modalBadges.innerHTML = [
      `<span class="badge status-${game.status}">${pick(game.statusLabel, currentLang)}</span>`,
      ...badges.map(
        (b) =>
          `<span class="badge ${b.includes("IA") || b.includes("AI") ? "accent" : ""}">${b}</span>`
      )
    ].join("");
    modalDesc.textContent = pick(game.fullDesc, currentLang);
    modalFeatures.innerHTML = (pick(game.features, currentLang) || [])
      .map((f) => `<li>${f}</li>`)
      .join("");
    modalControls.textContent = `${dict["modal.controlsPrefix"]}: ${pick(game.controls, currentLang)}`;
    modalNote.textContent = pick(game.note, currentLang);

    if (game.ctaUrl) {
      modalCta.href = game.ctaUrl;
      modalCta.textContent = pick(game.ctaLabel, currentLang);
    } else {
      modalCta.href = "#donar";
      modalCta.textContent = dict["modal.supportFallback"];
    }

    modalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    activeGameId = null;
    modalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
  }

  closeModalBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  modalCta.addEventListener("click", () => closeModal());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("open")) {
      closeModal();
    }
  });

  const openSudokuBtn = document.getElementById("openSudokuModal");
  if (openSudokuBtn) {
    openSudokuBtn.addEventListener("click", () => openModal("sudokucraft"));
  }

  /* ---------- Donaciones ---------- */
  function renderDonations() {
    if (!config.donations) return;
    const d = config.donations;
    document.getElementById("donateHeadline").textContent = pick(d.headline, currentLang);
    document.getElementById("donateDesc").textContent = pick(d.story || d.description, currentLang);
    document.getElementById("aliasLabel").textContent = pick(d.aliasLabel, currentLang);
    document.getElementById("aliasValue").textContent = d.aliasValue;

    const btnWrap = document.getElementById("donateButtons");
    btnWrap.innerHTML = d.platforms
      .map(
        (p) => `
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="donate-btn ${p.primary ? "primary" : ""}">
            <strong>${pick(p.label, currentLang)}</strong>
            <small>${pick(p.subtitle, currentLang)}</small>
          </a>
        `
      )
      .join("");
  }

  document.getElementById("copyAliasBtn").addEventListener("click", async () => {
    const alias = config.donations?.aliasValue || "";
    try {
      await navigator.clipboard.writeText(alias);
    } catch {}
    showToast(`${UI_I18N[currentLang]["donate.copied"]}: ${alias}`);
  });

  /* ---------- Redes sociales ---------- */
  const socialIcons = {
    instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
    tiktok: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4v10.5a3.5 3.5 0 1 1-3-3.46"/><path d="M14 4c.4 2.4 2 4.2 5 4.5"/></svg>`,
    youtube: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.5L15 12L10 14.5Z" fill="currentColor" stroke="none"/></svg>`
  };

  function renderSocials() {
    const socialsGrid = document.getElementById("socialsGrid");
    if (!socialsGrid || !Array.isArray(config.socials)) return;
    socialsGrid.innerHTML = config.socials
      .map(
        (s) => `
          <a class="social-card" href="${s.url}" target="_blank" rel="noopener noreferrer">
            <div class="social-head">
              <div class="social-icon">${socialIcons[s.id] || ""}</div>
              <span class="social-arrow">↗</span>
            </div>
            <div>
              <div class="social-name">${s.name}</div>
              <div class="social-handle">${s.handle}</div>
            </div>
            <p class="social-desc">${pick(s.description, currentLang)}</p>
          </a>
        `
      )
      .join("");
  }

  /* ---------- FAQ acordeón ---------- */
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.parentElement;
      item.classList.toggle("open");
    });
  });

  /* ---------- Minijuego La Viborita (Snake) ---------- */
  let snakeOverlayState = "idle"; // idle | paused | over
  let snakeScoreValue = 0;

  function updateSnakeTexts() {
    const dict = UI_I18N[currentLang];
    const titleEl = document.getElementById("snakeTitle");
    const hintEl = document.getElementById("snakeHint");
    const oTitle = document.getElementById("snakeOverlayTitle");
    const oSub = document.getElementById("snakeOverlaySub");
    const sBtn = document.getElementById("snakeStartBtn");
    if (titleEl) titleEl.innerHTML = dict["snake.title"];
    if (hintEl) hintEl.textContent = dict["snake.hint"];
    if (!oTitle || !oSub || !sBtn) return;

    if (snakeOverlayState === "idle") {
      oTitle.textContent = dict["snake.idleTitle"];
      oSub.textContent = dict["snake.idleSub"];
      sBtn.textContent = dict["snake.play"];
    } else if (snakeOverlayState === "paused") {
      oTitle.textContent = dict["snake.pause"];
      oSub.textContent = dict["snake.pauseSub"];
      sBtn.textContent = dict["snake.continue"];
    } else if (snakeOverlayState === "over") {
      oTitle.textContent = `${dict["snake.over"]} · ${snakeScoreValue} ${dict["snake.pts"]}`;
      oSub.textContent = dict["snake.overSub"];
      sBtn.textContent = dict["snake.retry"];
    }
  }

  const canvas = document.getElementById("snakeCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const overlay = document.getElementById("snakeOverlay");
    const startBtn = document.getElementById("snakeStartBtn");
    const scoreEl = document.getElementById("snakeScore");
    const bestEl = document.getElementById("snakeBest");

    const GRID = 16;
    const CELL = canvas.width / GRID;
    const SPEED_MS = 125;

    let snake = [];
    let dir = { x: 1, y: 0 };
    let nextDir = { x: 1, y: 0 };
    let food = { x: 11, y: 8 };
    let best = 0;
    let running = false;
    let paused = false;
    let timer = null;

    try {
      best = parseInt(localStorage.getItem("gamecraft-snake-best") || "0", 10) || 0;
    } catch {}
    bestEl.textContent = best;

    function colors() {
      const s = getComputedStyle(root);
      return {
        bg: s.getPropertyValue("--gc-bg").trim() || "#0E1014",
        grid: s.getPropertyValue("--gc-border").trim() || "#262A33",
        body: s.getPropertyValue("--gc-fg").trim() || "#F4F4F5",
        accent: s.getPropertyValue("--gc-accent").trim() || "#F59E0B"
      };
    }

    function placeFood() {
      let candidate;
      do {
        candidate = {
          x: Math.floor(Math.random() * GRID),
          y: Math.floor(Math.random() * GRID)
        };
      } while (snake.some((seg) => seg.x === candidate.x && seg.y === candidate.y));
      food = candidate;
    }

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
      ctx.fill();
    }

    function draw() {
      const c = colors();
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = c.grid;
      for (let gx = 0; gx < GRID; gx++) {
        for (let gy = 0; gy < GRID; gy++) {
          ctx.fillRect(gx * CELL + CELL / 2 - 0.8, gy * CELL + CELL / 2 - 0.8, 1.6, 1.6);
        }
      }

      ctx.fillStyle = c.accent;
      roundRect(food.x * CELL + 3, food.y * CELL + 3, CELL - 6, CELL - 6, 4);

      snake.forEach((seg, idx) => {
        ctx.fillStyle = idx === 0 ? c.accent : c.body;
        ctx.globalAlpha = idx === 0 ? 1 : Math.max(0.45, 1 - idx * 0.03);
        roundRect(seg.x * CELL + 2, seg.y * CELL + 2, CELL - 4, CELL - 4, 4);
      });
      ctx.globalAlpha = 1;
    }

    drawSnakeRef = draw;

    function resetState() {
      snake = [
        { x: 6, y: 8 },
        { x: 5, y: 8 },
        { x: 4, y: 8 }
      ];
      dir = { x: 1, y: 0 };
      nextDir = { x: 1, y: 0 };
      snakeScoreValue = 0;
      scoreEl.textContent = "0";
      placeFood();
      draw();
    }

    function gameOver() {
      running = false;
      paused = false;
      clearInterval(timer);
      timer = null;
      snakeOverlayState = "over";
      updateSnakeTexts();
      overlay.classList.remove("hidden");
    }

    function tick() {
      if (!running || paused) return;
      dir = nextDir;
      const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
      const hitWall = head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID;
      const hitSelf = snake.some((seg) => seg.x === head.x && seg.y === head.y);
      if (hitWall || hitSelf) {
        gameOver();
        return;
      }

      snake.unshift(head);

      if (head.x === food.x && head.y === food.y) {
        snakeScoreValue += 1;
        scoreEl.textContent = String(snakeScoreValue);
        if (snakeScoreValue > best) {
          best = snakeScoreValue;
          bestEl.textContent = String(best);
          try {
            localStorage.setItem("gamecraft-snake-best", String(best));
          } catch {}
        }
        placeFood();
      } else {
        snake.pop();
      }

      draw();
    }

    function startGame() {
      clearInterval(timer);
      resetState();
      running = true;
      paused = false;
      overlay.classList.add("hidden");
      timer = setInterval(tick, SPEED_MS);
    }

    function togglePause() {
      if (!running) return;
      paused = !paused;
      if (paused) {
        snakeOverlayState = "paused";
        updateSnakeTexts();
        overlay.classList.remove("hidden");
      } else {
        overlay.classList.add("hidden");
      }
    }

    function setDirection(name) {
      const map = {
        up: { x: 0, y: -1 },
        down: { x: 0, y: 1 },
        left: { x: -1, y: 0 },
        right: { x: 1, y: 0 }
      };
      const target = map[name];
      if (!target) return;
      if (target.x === -dir.x && target.y === -dir.y) return;
      nextDir = target;
      if (!running && !paused) startGame();
    }

    startBtn.addEventListener("click", () => {
      if (running && paused) togglePause();
      else startGame();
    });

    document.querySelectorAll(".dpad-btn").forEach((btn) => {
      btn.addEventListener("click", () => setDirection(btn.dataset.dir));
    });

    document.addEventListener("keydown", (e) => {
      if (modalBackdrop.classList.contains("open")) return;
      const key = e.key.toLowerCase();
      const map = {
        arrowup: "up",
        w: "up",
        arrowdown: "down",
        s: "down",
        arrowleft: "left",
        a: "left",
        arrowright: "right",
        d: "right"
      };
      if (map[key]) {
        if (running || key.startsWith("arrow")) e.preventDefault();
        if (running && !paused) setDirection(map[key]);
      } else if (e.code === "Space" && running) {
        e.preventDefault();
        togglePause();
      }
    });

    resetState();
  }

  /* ---------- Aplicar Idioma (ES / EN) ---------- */
  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "es";
    const dict = UI_I18N[currentLang];

    root.setAttribute("lang", currentLang);
    document.title = dict.pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.metaDesc);

    langToggle.textContent = currentLang === "es" ? "EN" : "ES";
    langToggle.title =
      currentLang === "es" ? "Switch to English" : "Cambiar a Español";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    const email = config.studio?.email || "hola@gamecraft.studio";
    const faqA4 = document.getElementById("faqA4");
    if (faqA4) {
      faqA4.innerHTML = `${dict["faq.a4Prefix"]}<code id="faqEmail" style="font-family:var(--gc-font-mono); color:var(--gc-accent);">${email}</code>${dict["faq.a4Suffix"]}`;
    }

    const footerMeta = document.getElementById("footerMeta");
    if (footerMeta) {
      const year = config.studio?.year || 2026;
      const name = config.studio?.name || "GameCraft";
      footerMeta.textContent = `© ${year} ${name} · ${dict["footer.meta"]}`;
    }

    renderCatalog(currentFilter);
    renderDonations();
    renderSocials();
    updateSnakeTexts();
    if (activeGameId && modalBackdrop.classList.contains("open")) {
      openModal(activeGameId);
    }

    try {
      localStorage.setItem("gamecraft-lang", currentLang);
    } catch {}
  }

  langToggle.addEventListener("click", () => {
    const next = currentLang === "es" ? "en" : "es";
    applyLanguage(next);
    showToast(next === "en" ? "Language: English" : "Idioma: Español");
  });

  applyLanguage(currentLang);
})();


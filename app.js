(function () {
  const config = window.FOXOGAMES_CONFIG || {};
  const games = window.FOXOGAMES_GAMES || [];

  const UI_I18N = {
    es: {
      pageTitle: "FoxoGames — Juegos minimalistas. Sin publicidad. Hechos con IA.",
      metaDesc:
        "Estudio independiente de videojuegos minimalistas, sin publicidad y creados con inteligencia artificial. Jugá Running Fox, Sudoku y más en FoxoGames.",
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
      "pillars.title": "Por qué existe FoxoGames",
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
      "manifesto.kicker": "Nuestra causa",
      "manifesto.title": "Derribemos los muros de pago",
      "manifesto.desc":
        "La industria de juegos para móviles está llena de muros de pago que nosotros queremos derribar. Para eso precisamos tu ayuda, ya sea compartiendo nuestro proyecto, donando o simplemente jugando.",
      "manifesto.share": "Compartir",
      "manifesto.donate": "Donar",
      "manifesto.play": "Jugar",
      "manifesto.shared": "Enlace copiado para compartir",
      "catalog.kicker": "02 / Catálogo",
      "catalog.title": "Juegos de FoxoGames",
      "catalog.filterAll": "Todos",
      "catalog.filterAvailable": "Disponible",
      "catalog.filterProgress": "En desarrollo",
      "catalog.filterSoon": "Próximamente",
      "catalog.viewDetails": "Ver ficha",
      "spotlight.kicker": "03 / Lanzamiento Destacado",
      "spotlight.title": "Conocé Sudoku — FoxoGames",
      "spotlight.subtitle":
        "Nuestro primer título publicado: clásico, silencioso y pensado para jugar en modo oscuro sin distracciones.",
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
        "Inspirados en la propuesta de ArtCraft, construimos software recreativo honesto, minimalista y libre de ruido comercial.",
      "about.p1":
        "<strong>FoxoGames</strong> nació con una idea simple: ¿qué pasaría si un estudio de videojuegos usara inteligencia artificial no para saturar tiendas de clones con publicidad, sino para hacer <strong>mejores juegos minimalistas, gratis y sin anuncios</strong>?",
      "about.p2":
        "Nuestro zorrito acompaña cada experiencia como hilo conductor: calma, enfoque y respeto absoluto por el jugador, sin suscripciones ni interrupciones.",
      "about.p3":
        "La IA nos acelera en prototipado, código y pruebas; las decisiones de estética, ritmo, accesibilidad y propósito siempre pasan por criterio humano.",
      "about.statAds": "ANUNCIOS",
      "about.statGames": "JUEGOS",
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
      "faq.q1": "¿En serio no tienen ni un solo anuncio?",
      "faq.a1":
        "¡En serio! Ni banners, ni videos de 30 segundos para seguir jugando, ni trucos escondidos. Queremos que abras un juego para despejarte, no para cerrar ventanitas.",
      "faq.q2": "¿Y cómo hacen para usar IA sin perder el toque humano?",
      "faq.a2":
        "La IA es nuestra compañera de taller: nos da una mano enorme con código, pruebas y prototipos para que una sola persona pueda sacar adelante todo esto. Pero el diseño, el ritmo y el cariño detrás de cada detalle siguen siendo bien humanos.",
      "faq.q3": "¿Los puedo jugar en el bondi o sin Wi-Fi?",
      "faq.a3":
        "Totalmente. La idea es que funcionen 100% offline y guarden tu progreso en tu propio celular, sin pedirte cuentas, correos ni permisos raros.",
      "faq.q4": "¿Cómo puedo dar una mano o tirar ideas?",
      "faq.a4Prefix":
        "¡De mil maneras! Jugando ya sumás muchísimo, compartiendo la página con alguien que odie los anuncios también, y si querés dar una mano extra podés donar arriba o escribirme a ",
      "faq.a4Suffix": " con la idea que te gustaría ver hecha realidad.",
      "footer.meta": "Sin trackers · Inspirado en ArtCraft",
      "modal.controlsPrefix": "CONTROLES",
      "modal.supportFallback": "Apoyar desarrollo",
      "runner.title": "RUNNING FOX <span>·</span> MINI",
      "runner.idleTitle": "Running Fox",
      "runner.idleSub": "Saltá troncos · Agachate bajo ramas",
      "runner.play": "Jugar",
      "runner.retry": "Reintentar",
      "runner.over": "Fin",
      "runner.overSub": "Tocá para volver a correr",
      "runner.jumpBtn": "▲ Saltar",
      "runner.duckBtn": "▼ Agacharse",
      "runner.hint": "↑ / W / ESPACIO: saltar · ↓ / S: agacharse",
      "runner.pts": "pts"
    },
    en: {
      pageTitle: "FoxoGames — Minimalist games. Zero ads. Crafted with AI.",
      metaDesc:
        "Independent studio creating minimalist, ad-free video games crafted with AI. Play Running Fox, Sudoku, and more at FoxoGames.",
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
      "pillars.title": "Why FoxoGames exists",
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
      "manifesto.kicker": "Our mission",
      "manifesto.title": "Let's break down paywalls",
      "manifesto.desc":
        "The mobile gaming industry is full of paywalls that we want to tear down. We need your help to do it—whether by sharing our project, donating, or simply playing.",
      "manifesto.share": "Share",
      "manifesto.donate": "Donate",
      "manifesto.play": "Play",
      "manifesto.shared": "Link copied to share",
      "catalog.kicker": "02 / Catalog",
      "catalog.title": "FoxoGames catalog",
      "catalog.filterAll": "All",
      "catalog.filterAvailable": "Available",
      "catalog.filterProgress": "In progress",
      "catalog.filterSoon": "Coming soon",
      "catalog.viewDetails": "Details",
      "spotlight.kicker": "03 / Featured Release",
      "spotlight.title": "Meet Sudoku — FoxoGames",
      "spotlight.subtitle":
        "Our first published title: classic, quiet, and designed dark-mode first with zero distractions.",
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
        "Inspired by ArtCraft, we build honest, minimalist recreational software free of commercial clutter.",
      "about.p1":
        "<strong>FoxoGames</strong> started with a simple question: what if a game studio used AI not to flood app stores with ad-filled clones, but to build <strong>better minimalist games, free and ad-free</strong>?",
      "about.p2":
        "Our little fox ties every experience together: calm, focus, and respect for the player, with zero subscriptions or interruptions.",
      "about.p3":
        "AI speeds up prototyping, code, and testing—while aesthetics, pacing, accessibility, and purpose always come from human judgment.",
      "about.statAds": "ADS",
      "about.statGames": "GAMES",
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
      "faq.q1": "Are there really zero ads at all?",
      "faq.a1":
        "Really! No banners, no 30-second videos just to keep playing, no sneaky tricks. You should open a game to unwind, not to hunt for the tiny X button.",
      "faq.q2": "How do you use AI without losing the human touch?",
      "faq.a2":
        "AI is our workshop buddy: it helps a ton with coding, testing, and prototyping so one person can bring all of this to life. But the feel, design, pacing, and care behind every detail stay purely human.",
      "faq.q3": "Can I play on the bus or without Wi-Fi?",
      "faq.a3":
        "Absolutely. Everything is built to work 100% offline and save your progress right on your phone—no accounts, no emails, no weird permissions.",
      "faq.q4": "How can I help out or pitch an idea?",
      "faq.a4Prefix":
        "Lots of ways! Simply playing helps more than you think, sharing the site with someone who hates ads helps too, and if you'd like to chip in you can donate above or email me at ",
      "faq.a4Suffix": " with the game idea you'd love to see next.",
      "footer.meta": "No trackers · Inspired by ArtCraft",
      "modal.controlsPrefix": "CONTROLS",
      "modal.supportFallback": "Support development",
      "runner.title": "RUNNING FOX <span>·</span> MINI",
      "runner.idleTitle": "Running Fox",
      "runner.idleSub": "Jump logs · Duck under branches",
      "runner.play": "Play",
      "runner.retry": "Retry",
      "runner.over": "Game Over",
      "runner.overSub": "Tap to run again",
      "runner.jumpBtn": "▲ Jump",
      "runner.duckBtn": "▼ Duck",
      "runner.hint": "↑ / W / SPACE: jump · ↓ / S: duck",
      "runner.pts": "pts"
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
    const saved = localStorage.getItem("foxogames-lang");
    if (saved === "es" || saved === "en") currentLang = saved;
  } catch {}

  let currentFilter = "todos";
  let activeGameId = null;

  const root = document.documentElement;
  const langToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");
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
  let drawRunnerRef = null;
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeToggle.textContent = theme.toUpperCase();
    try {
      localStorage.setItem("foxogames-theme", theme);
    } catch {}
    if (drawRunnerRef) drawRunnerRef();
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("foxogames-theme") || "dark";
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
                <img src="${game.icon}" alt="Icon ${pick(game.name, currentLang)}" loading="lazy" />
                <div>
                  <div class="game-name">${pick(game.name, currentLang)}</div>
                  <div class="game-genre">${pick(game.genre, currentLang)} · FoxoGames</div>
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
    modalIcon.alt = `Icon ${pick(game.name, currentLang)}`;
    modalTitle.innerHTML = `${pick(game.name, currentLang)} <span>— FoxoGames</span>`;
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
    openSudokuBtn.addEventListener("click", () => openModal("sudoku"));
  }

  /* ---------- Donaciones ---------- */
  function renderDonations() {
    if (!config.donations) return;
    const d = config.donations;
    document.getElementById("donateHeadline").textContent = pick(d.headline, currentLang);
    document.getElementById("donateDesc").textContent = pick(d.story || d.description, currentLang);
    document.getElementById("aliasLabel").textContent = pick(d.aliasLabel, currentLang);
    document.getElementById("aliasValue").textContent = d.aliasValue;

    document.getElementById("donateButtons").innerHTML = d.platforms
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

  const shareProjectBtn = document.getElementById("shareProjectBtn");
  if (shareProjectBtn) {
    shareProjectBtn.addEventListener("click", async () => {
      const shareUrl = "https://foxogames.pages.dev/";
      const shareTitle = "FoxoGames";
      const shareText = UI_I18N[currentLang]["manifesto.desc"];
      if (navigator.share) {
        try {
          await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
          return;
        } catch {}
      }
      try {
        await navigator.clipboard.writeText(shareUrl);
      } catch {}
      showToast(`${UI_I18N[currentLang]["manifesto.shared"]}: ${shareUrl}`);
    });
  }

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
      trigger.parentElement.classList.toggle("open");
    });
  });

  /* ---------- Minijuego RUNNING FOX (Saltar y Agacharse) ---------- */
  let runnerOverlayState = "idle"; // idle | over
  let runnerScoreValue = 0;

  function updateRunnerTexts() {
    const dict = UI_I18N[currentLang];
    const titleEl = document.getElementById("runnerTitle");
    const hintEl = document.getElementById("runnerHint");
    const jumpBtn = document.getElementById("jumpBtn");
    const duckBtn = document.getElementById("duckBtn");
    const oTitle = document.getElementById("runnerOverlayTitle");
    const oSub = document.getElementById("runnerOverlaySub");
    const sBtn = document.getElementById("runnerStartBtn");

    if (titleEl) titleEl.innerHTML = dict["runner.title"];
    if (hintEl) hintEl.textContent = dict["runner.hint"];
    if (jumpBtn) jumpBtn.textContent = dict["runner.jumpBtn"];
    if (duckBtn) duckBtn.textContent = dict["runner.duckBtn"];
    if (!oTitle || !oSub || !sBtn) return;

    if (runnerOverlayState === "idle") {
      oTitle.textContent = dict["runner.idleTitle"];
      oSub.textContent = dict["runner.idleSub"];
      sBtn.textContent = dict["runner.play"];
    } else {
      oTitle.textContent = `${dict["runner.over"]} · ${runnerScoreValue} ${dict["runner.pts"]}`;
      oSub.textContent = dict["runner.overSub"];
      sBtn.textContent = dict["runner.retry"];
    }
  }

  const canvas = document.getElementById("runnerCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const overlay = document.getElementById("runnerOverlay");
    const startBtn = document.getElementById("runnerStartBtn");
    const jumpBtn = document.getElementById("jumpBtn");
    const duckBtn = document.getElementById("duckBtn");
    const scoreEl = document.getElementById("runnerScore");
    const bestEl = document.getElementById("runnerBest");

    const W = canvas.width;
    const H = canvas.height;
    const GROUND_Y = 186;
    const GRAVITY = 1500;
    const JUMP_VEL = -540;

    const fox = {
      x: 78,
      y: GROUND_Y,
      vy: 0,
      onGround: true,
      ducking: false
    };

    let obstacles = [];
    let speed = 230;
    let spawnTimer = 1.1;
    let scoreFloat = 0;
    let best = 0;
    let running = false;
    let lastTime = 0;
    let animTick = 0;

    try {
      best = parseInt(localStorage.getItem("foxogames-runner-best") || "0", 10) || 0;
    } catch {}
    bestEl.textContent = best;

    function getColors() {
      const s = getComputedStyle(root);
      return {
        bg: s.getPropertyValue("--gc-bg").trim() || "#0E1014",
        line: s.getPropertyValue("--gc-border-strong").trim() || "#363C49",
        dim: s.getPropertyValue("--gc-border").trim() || "#262A33",
        fg: s.getPropertyValue("--gc-fg").trim() || "#F4F4F5",
        accent: s.getPropertyValue("--gc-accent").trim() || "#F59E0B",
        dark: "#1C1917"
      };
    }

    function getFoxBox() {
      if (fox.ducking && fox.onGround) {
        return { x: fox.x - 16, y: fox.y - 22, w: 42, h: 22 };
      }
      return { x: fox.x - 12, y: fox.y - 38, w: 34, h: 38 };
    }

    function drawFox(c) {
      const x = fox.x;
      const y = fox.y;
      const stride = Math.sin(animTick * 16);

      ctx.save();
      ctx.translate(x, y);

      if (fox.ducking && fox.onGround) {
        // Cola rasante
        ctx.fillStyle = c.accent;
        ctx.beginPath();
        ctx.moveTo(-14, -12);
        ctx.lineTo(-42, -16);
        ctx.lineTo(-34, -4);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = c.fg;
        ctx.beginPath();
        ctx.moveTo(-42, -16);
        ctx.lineTo(-50, -14);
        ctx.lineTo(-39, -9);
        ctx.closePath();
        ctx.fill();

        // Cuerpo agachado
        ctx.fillStyle = c.accent;
        ctx.fillRect(-16, -20, 38, 15);
        // Cabeza baja mirando adelante
        ctx.beginPath();
        ctx.moveTo(16, -22);
        ctx.lineTo(36, -12);
        ctx.lineTo(18, -5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = c.fg;
        ctx.beginPath();
        ctx.moveTo(22, -11);
        ctx.lineTo(36, -12);
        ctx.lineTo(20, -4);
        ctx.closePath();
        ctx.fill();
        // Oreja pegada hacia atrás
        ctx.fillStyle = "#D97706";
        ctx.beginPath();
        ctx.moveTo(14, -20);
        ctx.lineTo(4, -26);
        ctx.lineTo(16, -14);
        ctx.closePath();
        ctx.fill();
        // Nariz
        ctx.fillStyle = c.dark;
        ctx.fillRect(34, -14, 4, 4);
        // Patas rápidas
        ctx.fillRect(-10 + stride * 3, -6, 6, 6);
        ctx.fillRect(10 - stride * 3, -6, 6, 6);
      } else {
        // Cola ondeante
        const tailWave = fox.onGround ? Math.sin(animTick * 10) * 4 : -6;
        ctx.fillStyle = c.accent;
        ctx.beginPath();
        ctx.moveTo(-12, -20);
        ctx.lineTo(-38, -28 + tailWave);
        ctx.lineTo(-32, -14 + tailWave * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = c.fg;
        ctx.beginPath();
        ctx.moveTo(-38, -28 + tailWave);
        ctx.lineTo(-47, -26 + tailWave);
        ctx.lineTo(-36, -20 + tailWave * 0.7);
        ctx.closePath();
        ctx.fill();

        // Patas animadas
        ctx.fillStyle = c.dark;
        const l1 = fox.onGround ? stride * 5 : 4;
        const l2 = fox.onGround ? -stride * 5 : -4;
        ctx.fillRect(-8 + l1, -15, 5, 15);
        ctx.fillRect(6 + l2, -15, 5, 15);

        // Torso
        ctx.fillStyle = c.accent;
        ctx.beginPath();
        ctx.moveTo(-14, -14);
        ctx.lineTo(14, -14);
        ctx.lineTo(18, -28);
        ctx.lineTo(-10, -28);
        ctx.closePath();
        ctx.fill();

        // Pecho blanco
        ctx.fillStyle = c.fg;
        ctx.beginPath();
        ctx.moveTo(8, -14);
        ctx.lineTo(18, -28);
        ctx.lineTo(20, -18);
        ctx.closePath();
        ctx.fill();

        // Cabeza minimalista + oreja
        ctx.fillStyle = c.accent;
        ctx.beginPath();
        ctx.moveTo(6, -26);
        ctx.lineTo(14, -40);
        ctx.lineTo(30, -28);
        ctx.lineTo(14, -22);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = c.fg;
        ctx.beginPath();
        ctx.moveTo(14, -28);
        ctx.lineTo(30, -28);
        ctx.lineTo(16, -21);
        ctx.closePath();
        ctx.fill();
        // Oreja
        ctx.fillStyle = "#D97706";
        ctx.beginPath();
        ctx.moveTo(8, -32);
        ctx.lineTo(10, -47);
        ctx.lineTo(18, -34);
        ctx.closePath();
        ctx.fill();
        // Nariz y ojo
        ctx.fillStyle = c.dark;
        ctx.fillRect(28, -30, 4, 4);
        ctx.fillRect(16, -33, 2.5, 2.5);
      }

      ctx.restore();
    }

    function drawObstacle(o, c) {
      if (o.type === "low") {
        // Tronco / roca baja para SALTAR
        ctx.fillStyle = c.fg;
        ctx.fillRect(o.x, o.y, o.w, o.h);
        ctx.fillStyle = c.accent;
        ctx.fillRect(o.x, o.y, o.w, 5);
      } else {
        // Rama / obstáculo alto para AGACHARSE
        ctx.fillStyle = c.fg;
        ctx.fillRect(o.x, o.y, o.w, o.h);
        ctx.fillStyle = c.accent;
        ctx.fillRect(o.x, o.y + o.h - 5, o.w, 5);
        // Soporte sutil hasta arriba
        ctx.fillStyle = c.dim;
        ctx.fillRect(o.x + o.w / 2 - 2, 0, 4, o.y);
      }
    }

    function draw() {
      const c = getColors();
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, W, H);

      // Suelo minimalista con marcas de movimiento
      ctx.strokeStyle = c.line;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, GROUND_Y);
      ctx.lineTo(W, GROUND_Y);
      ctx.stroke();

      ctx.fillStyle = c.dim;
      const offset = (animTick * speed * 0.5) % 36;
      for (let gx = -offset; gx < W; gx += 36) {
        ctx.fillRect(gx, GROUND_Y + 10, 14, 2);
      }

      obstacles.forEach((o) => drawObstacle(o, c));
      drawFox(c);
    }

    drawRunnerRef = draw;

    function spawnObstacle() {
      const isHigh = Math.random() < 0.42 && runnerScoreValue >= 2;
      if (isHigh) {
        // Obstáculo aéreo: el zorrito parado (38px) choca, agachado (22px) pasa libre!
        obstacles.push({
          type: "high",
          x: W + 20,
          y: GROUND_Y - 56,
          w: 36,
          h: 26,
          passed: false
        });
      } else {
        const h = 24 + Math.floor(Math.random() * 14);
        obstacles.push({
          type: "low",
          x: W + 20,
          y: GROUND_Y - h,
          w: 22,
          h,
          passed: false
        });
      }
    }

    function hit(a, b) {
      return (
        a.x < b.x + b.w - 4 &&
        a.x + a.w > b.x + 4 &&
        a.y < b.y + b.h - 3 &&
        a.y + a.h > b.y + 3
      );
    }

    function resetGame() {
      fox.y = GROUND_Y;
      fox.vy = 0;
      fox.onGround = true;
      fox.ducking = false;
      obstacles = [];
      speed = 230;
      spawnTimer = 1.0;
      scoreFloat = 0;
      runnerScoreValue = 0;
      scoreEl.textContent = "0";
      draw();
    }

    function gameOver() {
      running = false;
      runnerOverlayState = "over";
      updateRunnerTexts();
      overlay.classList.remove("hidden");
    }

    function startGame() {
      resetGame();
      running = true;
      overlay.classList.add("hidden");
      lastTime = performance.now();
      requestAnimationFrame(loop);
    }

    function doJump() {
      if (!running) {
        startGame();
        return;
      }
      if (fox.onGround) {
        fox.vy = JUMP_VEL;
        fox.onGround = false;
        fox.ducking = false;
      }
    }

    function setDuck(active) {
      fox.ducking = active;
      duckBtn.classList.toggle("pressed", active);
      if (active && !fox.onGround) {
        fox.vy = Math.max(fox.vy, 360); // caída rápida al agacharse en el aire
      }
    }

    function loop(now) {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      animTick += dt;

      // Física del salto
      if (!fox.onGround) {
        fox.vy += GRAVITY * dt;
        fox.y += fox.vy * dt;
        if (fox.y >= GROUND_Y) {
          fox.y = GROUND_Y;
          fox.vy = 0;
          fox.onGround = true;
        }
      }

      // Obstáculos y velocidad progresiva
      speed = Math.min(400, 230 + runnerScoreValue * 4.5);
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnObstacle();
        spawnTimer = Math.max(0.82, 1.55 - runnerScoreValue * 0.02) + Math.random() * 0.4;
      }

      const fBox = getFoxBox();
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.x -= speed * dt;
        if (!o.passed && o.x + o.w < fox.x - 10) {
          o.passed = true;
          runnerScoreValue += 1;
          scoreEl.textContent = String(runnerScoreValue);
          if (runnerScoreValue > best) {
            best = runnerScoreValue;
            bestEl.textContent = String(best);
            try {
              localStorage.setItem("foxogames-runner-best", String(best));
            } catch {}
          }
        }
        if (hit(fBox, o)) {
          draw();
          gameOver();
          return;
        }
        if (o.x + o.w < -20) obstacles.splice(i, 1);
      }

      draw();
      requestAnimationFrame(loop);
    }

    startBtn.addEventListener("click", startGame);

    jumpBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      jumpBtn.classList.add("pressed");
      doJump();
    });
    jumpBtn.addEventListener("pointerup", () => jumpBtn.classList.remove("pressed"));
    jumpBtn.addEventListener("pointerleave", () => jumpBtn.classList.remove("pressed"));

    duckBtn.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (!running) startGame();
      setDuck(true);
    });
    duckBtn.addEventListener("pointerup", () => setDuck(false));
    duckBtn.addEventListener("pointerleave", () => setDuck(false));
    duckBtn.addEventListener("pointercancel", () => setDuck(false));

    document.addEventListener("keydown", (e) => {
      if (modalBackdrop.classList.contains("open")) return;
      const k = e.key.toLowerCase();
      if (k === "arrowup" || k === "w" || e.code === "Space") {
        if (running || k === "arrowup") e.preventDefault();
        if (running) doJump();
      } else if (k === "arrowdown" || k === "s") {
        if (running) {
          e.preventDefault();
          setDuck(true);
        }
      }
    });
    document.addEventListener("keyup", (e) => {
      const k = e.key.toLowerCase();
      if (k === "arrowdown" || k === "s") setDuck(false);
    });

    resetGame();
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

    const email = config.studio?.email || "hola@foxogames.studio";
    const faqA4 = document.getElementById("faqA4");
    if (faqA4) {
      faqA4.innerHTML = `${dict["faq.a4Prefix"]}<code id="faqEmail" style="font-family:var(--gc-font-mono); color:var(--gc-accent);">${email}</code>${dict["faq.a4Suffix"]}`;
    }

    const footerMeta = document.getElementById("footerMeta");
    if (footerMeta) {
      const year = config.studio?.year || 2026;
      const name = config.studio?.name || "FoxoGames";
      footerMeta.textContent = `© ${year} ${name} · ${dict["footer.meta"]}`;
    }

    renderCatalog(currentFilter);
    renderDonations();
    renderSocials();
    updateRunnerTexts();
    if (activeGameId && modalBackdrop.classList.contains("open")) {
      openModal(activeGameId);
    }

    try {
      localStorage.setItem("foxogames-lang", currentLang);
    } catch {}
  }

  langToggle.addEventListener("click", () => {
    const next = currentLang === "es" ? "en" : "es";
    applyLanguage(next);
    showToast(next === "en" ? "Language: English" : "Idioma: Español");
  });

  applyLanguage(currentLang);
})();


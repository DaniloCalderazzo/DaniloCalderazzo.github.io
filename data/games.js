/**
 * Catálogo de juegos de FoxoGames (sin sufijos, ES / EN).
 * Cambia "status" entre "disponible" | "desarrollo" | "proximamente".
 */
window.FOXOGAMES_GAMES = [
  {
    id: "sudoku",
    name: "Sudoku",
    fullTitle: "Sudoku — FoxoGames",
    genre: { es: "Lógica · Sudoku", en: "Logic · Sudoku" },
    status: "disponible",
    statusLabel: { es: "Disponible", en: "Available" },
    version: { es: "v1.0", en: "v1.0" },
    session: "5–20 min",
    icon: "family-icons/sudokucraft.svg",
    appIcon: "family-icons/sudokucraft-app-icon.svg",
    featured: true,
    shortDesc: {
      es: "Sudoku minimalista en modo oscuro nativo. Sin banners, sin interrupciones y con pistas pensadas para ayudarte a aprender.",
      en: "Minimalist Sudoku built dark-mode first. No banners, no interruptions, and thoughtful hints designed to help you learn."
    },
    fullDesc: {
      es: "Sudoku — FoxoGames elimina todo el ruido visual de las apps tradicionales. Ofrece un tablero limpio de alto contraste, notas de lápiz fluidas, modo oscuro desde el inicio y cero publicidad. Ideal para partidas tranquilas online u offline.",
      en: "Sudoku — FoxoGames removes all the visual clutter of traditional Sudoku apps. It features a clean high-contrast board, smooth pencil notes, native dark mode, and zero ads. Ideal for calm sessions online or offline."
    },
    features: {
      es: [
        "Tableros 9×9 con múltiples niveles de dificultad",
        "Notas de lápiz inteligentes y resaltado sutil de fila/columna",
        "Modo oscuro nativo con acento ámbar descansado para la vista",
        "Funciona 100% offline, sin cuentas ni rastreadores"
      ],
      en: [
        "9×9 boards with multiple difficulty levels",
        "Smart pencil notes and subtle row/column highlighting",
        "Native dark mode with an eye-friendly amber accent",
        "Works 100% offline, with no accounts or trackers"
      ]
    },
    controls: {
      es: "Toque o clic en celda · Teclado 1–9 · N para notas",
      en: "Tap or click a cell · Keys 1–9 · N for notes"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA", "OFFLINE OK"],
      en: ["ZERO ADS", "MADE WITH AI", "OFFLINE OK"]
    },
    ctaLabel: { es: "Jugar / Descargar", en: "Play / Download" },
    ctaUrl: "#sudoku-destacado",
    note: {
      es: "Enlace de descarga/store configurable desde web/data/games.js.",
      en: "Download/store link can be configured in web/data/games.js."
    }
  },
  {
    id: "running-fox",
    name: "Running Fox",
    fullTitle: "Running Fox — FoxoGames",
    genre: { es: "Runner minimalista", en: "Minimal runner" },
    status: "disponible",
    statusLabel: { es: "Mini demo", en: "Mini demo" },
    version: { es: "v0.8", en: "v0.8" },
    session: "1–5 min",
    icon: "logos/foxogames-emblema.svg",
    featured: false,
    shortDesc: {
      es: "Corré con nuestro zorrito saltando troncos y agachándote bajo ramas. Probalo ahora mismo arriba en la portada.",
      en: "Run with our little fox, jumping logs and ducking under branches. Try it right now in the hero above."
    },
    fullDesc: {
      es: "Running Fox — FoxoGames es nuestro runner minimalista protagonizado por la mascota del estudio. Controles instantáneos de dos acciones (saltar y agacharse), velocidad progresiva suave y cero anuncios entre intentos.",
      en: "Running Fox — FoxoGames is our minimalist runner starring the studio mascot. Instant two-action controls (jump and duck), smooth progressive speed, and zero ads between runs."
    },
    features: {
      es: [
        "Saltar y agacharse con respuesta inmediata en móvil y teclado",
        "Protagonizado por el zorrito oficial de FoxoGames",
        "Récord local guardado sin necesidad de cuenta",
        "Ya jugable en versión mini en el Hero de esta web"
      ],
      en: [
        "Instant jump and duck controls on mobile and keyboard",
        "Starring the official FoxoGames fox mascot",
        "Local high score saved without an account",
        "Playable right now as a mini demo in the hero section"
      ]
    },
    controls: {
      es: "Saltar: ↑ / W / Espacio · Agacharse: ↓ / S · O botones táctiles",
      en: "Jump: ↑ / W / Space · Duck: ↓ / S · Or touch buttons"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA"],
      en: ["ZERO ADS", "MADE WITH AI"]
    },
    ctaLabel: { es: "Jugar arriba", en: "Play above" },
    ctaUrl: "#inicio",
    note: {
      es: "Versión completa en camino para móvil.",
      en: "Full mobile version on the way."
    }
  },
  {
    id: "puzzle",
    name: "Puzzle",
    fullTitle: "Puzzle — FoxoGames",
    genre: { es: "Rompecabezas modular", en: "Modular puzzle" },
    status: "desarrollo",
    statusLabel: { es: "En desarrollo", en: "In progress" },
    version: { es: "v0.4 alpha", en: "v0.4 alpha" },
    session: "3–10 min",
    icon: "family-icons/puzzlecraft.svg",
    featured: false,
    shortDesc: {
      es: "Encastra piezas geométricas en silencio. Niveles breves generados y curados con asistencia de IA.",
      en: "Snap geometric pieces together in peace. Short levels generated and curated with AI assistance."
    },
    fullDesc: {
      es: "Un rompecabezas espacial de reglas simples y dificultad progresiva. Sin temporizadores invasivos ni penalizaciones por experimentar: pensá, encastrá y resolvé a tu ritmo.",
      en: "A spatial puzzle with simple rules and progressive difficulty. No stressful timers or penalties for experimenting—think, snap, and solve at your own pace."
    },
    features: {
      es: [
        "Niveles cortos ideales para pausas de 5 minutos",
        "Retroalimentación sonora y háptica discreta",
        "Curva de dificultad calibrada para evitar frustración"
      ],
      en: [
        "Short levels ideal for 5-minute breaks",
        "Subtle sound and haptic feedback",
        "Difficulty curve tuned to stay relaxing"
      ]
    },
    controls: {
      es: "Arrastrar y soltar piezas · R o doble toque para rotar",
      en: "Drag and drop pieces · R or double tap to rotate"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA"],
      en: ["ZERO ADS", "MADE WITH AI"]
    },
    ctaLabel: { es: "Ver estado", en: "View status" },
    ctaUrl: "",
    note: {
      es: "Actualmente en prototipo interno.",
      en: "Currently in internal prototype."
    }
  },
  {
    id: "logic",
    name: "Logic",
    fullTitle: "Logic — FoxoGames",
    genre: { es: "Nodos y deducción", en: "Nodes & deduction" },
    status: "desarrollo",
    statusLabel: { es: "En desarrollo", en: "In progress" },
    version: { es: "v0.2 alpha", en: "v0.2 alpha" },
    session: "5–15 min",
    icon: "family-icons/logiccraft.svg",
    featured: false,
    shortDesc: {
      es: "Conectá nodos, cerrá circuitos lógicos y descubrí la solución mínima en cada tablero.",
      en: "Connect nodes, close logic circuits, and find the cleanest solution on each board."
    },
    fullDesc: {
      es: "Inspirado en la claridad de los diagramas técnicos, Logic — FoxoGames transforma la lógica booleana en retos visuales intuitivos sin tutoriales extensos.",
      en: "Inspired by technical diagrams, Logic — FoxoGames turns boolean logic into intuitive visual challenges without lengthy tutorials."
    },
    features: {
      es: [
        "Interfaz inspirada en herramientas de diseño técnico",
        "Soluciones óptimas con puntuación por simplicidad",
        "Sin límite de tiempo ni anuncios entre niveles"
      ],
      en: [
        "Interface inspired by technical design tools",
        "Optimal solutions scored for simplicity",
        "No time limits or ads between levels"
      ]
    },
    controls: {
      es: "Clic o toque en nodos para trazar conexiones",
      en: "Click or tap nodes to draw connections"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA"],
      en: ["ZERO ADS", "MADE WITH AI"]
    },
    ctaLabel: { es: "Ver estado", en: "View status" },
    ctaUrl: "",
    note: {
      es: "Próxima beta abierta planificada.",
      en: "Open beta planned soon."
    }
  },
  {
    id: "arcade",
    name: "Arcade",
    fullTitle: "Arcade — FoxoGames",
    genre: { es: "Arcade minimalista", en: "Minimal arcade" },
    status: "proximamente",
    statusLabel: { es: "Próximamente", en: "Coming soon" },
    version: { es: "concepto", en: "concept" },
    session: "1–5 min",
    icon: "family-icons/arcadecraft.svg",
    featured: false,
    shortDesc: {
      es: "Micro-juegos clásicos reinventados con estética limpia, controles exactos y cero anuncios.",
      en: "Classic micro-games reimagined with clean visuals, crisp controls, and zero ads."
    },
    fullDesc: {
      es: "Una colección de partidas cortas inspiradas en la era dorada del arcade, depuradas al máximo para que el diseño nunca estorbe la jugabilidad.",
      en: "A collection of bite-sized games inspired by the golden age of arcade, stripped down so visuals never get in the way of play."
    },
    features: {
      es: [
        "Controles responsivos para móvil y teclado",
        "Récords locales sin necesidad de iniciar sesión",
        "Estética unificada con bajo consumo de batería"
      ],
      en: [
        "Responsive controls for mobile and keyboard",
        "Local high scores with no sign-in required",
        "Unified aesthetic with low battery usage"
      ]
    },
    controls: {
      es: "Flechas / WASD o botones táctiles",
      en: "Arrow keys / WASD or touch buttons"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA"],
      en: ["ZERO ADS", "MADE WITH AI"]
    },
    ctaLabel: { es: "Próximamente", en: "Coming soon" },
    ctaUrl: "",
    note: {
      es: "En etapa de diseño conceptual.",
      en: "In concept design stage."
    }
  },
  {
    id: "grid",
    name: "Grid",
    fullTitle: "Grid — FoxoGames",
    genre: { es: "Estrategia en grilla", en: "Grid strategy" },
    status: "proximamente",
    statusLabel: { es: "Próximamente", en: "Coming soon" },
    version: { es: "concepto", en: "concept" },
    session: "10–15 min",
    icon: "family-icons/gridcraft.svg",
    featured: false,
    shortDesc: {
      es: "Estrategia por turnos sobre tableros compactos donde cada movimiento cuenta.",
      en: "Turn-based strategy on compact boards where every single move matters."
    },
    fullDesc: {
      es: "Decisiones tácticas puras en tableros de lectura inmediata. Sin microtransacciones, sin energía diaria y con partidas que se guardan al instante.",
      en: "Pure tactical decisions on readable boards. No microtransactions, no energy bars, and games that save instantly."
    },
    features: {
      es: [
        "Partidas breves por turnos sin esperas artificiales",
        "IA rival justa y predecible para practicar tácticas",
        "Estética geométrica de alto contraste"
      ],
      en: [
        "Short turn-based matches with no artificial waits",
        "Fair, predictable AI rival to sharpen your tactics",
        "High-contrast geometric aesthetic"
      ]
    },
    controls: {
      es: "Seleccionar pieza y destino con toque o clic",
      en: "Tap or click a piece and its destination"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA"],
      en: ["ZERO ADS", "MADE WITH AI"]
    },
    ctaLabel: { es: "Próximamente", en: "Coming soon" },
    ctaUrl: "",
    note: {
      es: "En etapa de diseño conceptual.",
      en: "In concept design stage."
    }
  },
  {
    id: "rhythm",
    name: "Rhythm",
    fullTitle: "Rhythm — FoxoGames",
    genre: { es: "Pulso y ritmo", en: "Pulse & rhythm" },
    status: "proximamente",
    statusLabel: { es: "Próximamente", en: "Coming soon" },
    version: { es: "concepto", en: "concept" },
    session: "2–6 min",
    icon: "family-icons/rhythmcraft.svg",
    featured: false,
    shortDesc: {
      es: "Seguí pulsos visuales y sonoros sutiles en un entorno minimalista libre de estímulos saturados.",
      en: "Follow subtle visual and audio pulses in a calm, minimalist space free of harsh flashing effects."
    },
    fullDesc: {
      es: "Rhythm — FoxoGames busca la calma en la precisión: audio sintético limpio, respuesta táctil exacta y barras visuales que acompañan el compás.",
      en: "Rhythm — FoxoGames finds calm in precision: clean synth audio, crisp tactile response, and minimalist bars moving with the beat."
    },
    features: {
      es: [
        "Sincronización audiovisual limpia y de baja latencia",
        "Paleta cálida pensada para no cansar la vista",
        "Sin efectos estroboscópicos invasivos"
      ],
      en: [
        "Clean, low-latency audio-visual sync",
        "Warm palette designed to prevent eye strain",
        "No harsh strobe effects"
      ]
    },
    controls: {
      es: "Toque o teclas J / K / Espacio al ritmo",
      en: "Tap or press J / K / Space on the beat"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA"],
      en: ["ZERO ADS", "MADE WITH AI"]
    },
    ctaLabel: { es: "Próximamente", en: "Coming soon" },
    ctaUrl: "",
    note: {
      es: "En etapa de diseño conceptual.",
      en: "In concept design stage."
    }
  }
];


/**
 * Catálogo real de juegos de FoxoGames (ES / EN).
 * Cambia "status" entre "disponible" | "desarrollo" | "proximamente".
 */
window.FOXOGAMES_GAMES = [
  {
    id: "sudoku",
    name: { es: "Sudoku", en: "Sudoku" },
    fullTitle: { es: "Sudoku — FoxoGames", en: "Sudoku — FoxoGames" },
    genre: { es: "Lógica · Tablero 9×9", en: "Logic · 9×9 Board" },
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
    ctaLabel: { es: "Ver ficha", en: "View details" },
    ctaUrl: "#sudoku-destacado",
    note: {
      es: "Enlace de descarga/store configurable desde web/data/games.js.",
      en: "Download/store link can be configured in web/data/games.js."
    }
  },
  {
    id: "mahjong",
    name: { es: "Mahjong", en: "Mahjong" },
    fullTitle: { es: "Mahjong — FoxoGames", en: "Mahjong — FoxoGames" },
    genre: { es: "Pares · Clásico relax", en: "Pairs · Classic relax" },
    status: "disponible",
    statusLabel: { es: "Disponible", en: "Available" },
    version: { es: "v1.0", en: "v1.0" },
    session: "5–15 min",
    icon: "family-icons/mahjong.svg",
    featured: false,
    shortDesc: {
      es: "Emparejá fichas libres en tableros elegantes y despejados. Sin apuros, sin banners y a tu propio ritmo.",
      en: "Match open tiles across clean, uncluttered boards. No rush, no banners, at your own pace."
    },
    fullDesc: {
      es: "Mahjong — FoxoGames reinterpreta el clásico solitario de fichas con alto contraste, símbolos claros y una atmósfera oscura tranquila para desconectar sin interrupciones publicitarias.",
      en: "Mahjong — FoxoGames reimagines the classic tile solitaire with crisp contrast, readable symbols, and a calm dark atmosphere with zero ad interruptions."
    },
    features: {
      es: [
        "Fichas nítidas de lectura inmediata en pantalla chica",
        "Partidas sin cronómetro invasivo ni anuncios entre niveles",
        "Guardado local automático y juego 100% offline"
      ],
      en: [
        "Crisp tiles easy to read on mobile screens",
        "No stressful timers or ads between boards",
        "Automatic local saving and 100% offline play"
      ]
    },
    controls: {
      es: "Toque o clic en dos fichas libres idénticas para emparejarlas",
      en: "Tap or click two matching free tiles to clear them"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA"],
      en: ["ZERO ADS", "MADE WITH AI"]
    },
    ctaLabel: { es: "Apoyar desarrollo", en: "Support development" },
    ctaUrl: "#donar",
    note: {
      es: "Enlace de descarga configurable desde web/data/games.js.",
      en: "Download link configurable in web/data/games.js."
    }
  },
  {
    id: "buscaminas",
    name: { es: "Buscaminas", en: "Minesweeper" },
    fullTitle: { es: "Buscaminas — FoxoGames", en: "Minesweeper — FoxoGames" },
    genre: { es: "Deducción · Clásico", en: "Deduction · Classic" },
    status: "disponible",
    statusLabel: { es: "Disponible", en: "Available" },
    version: { es: "v1.0", en: "v1.0" },
    session: "2–10 min",
    icon: "family-icons/buscaminas.svg",
    featured: false,
    shortDesc: {
      es: "El clásico de deducción lógica, depurado al máximo: controles cómodos para celular, modo oscuro y cero anuncios.",
      en: "The classic logic game stripped down to essentials: mobile-friendly controls, dark mode, and zero ads."
    },
    fullDesc: {
      es: "Buscaminas — FoxoGames trae de vuelta el placer de despejar un tablero con pura lógica. Incluye banderas rápidas, primera jugada segura y una estética minimalista que no cansa la vista.",
      en: "Minesweeper — FoxoGames brings back the satisfaction of clearing a board with pure logic. Includes quick flags, safe first tap, and an eye-friendly minimal aesthetic."
    },
    features: {
      es: [
        "Primera jugada siempre segura para no perder por azar",
        "Modo bandera pensado para jugar cómodo con una mano",
        "Tiempos récord guardados localmente sin cuenta"
      ],
      en: [
        "Safe first move so you never lose to pure luck",
        "Quick-flag toggle designed for one-handed mobile play",
        "Best times saved locally without an account"
      ]
    },
    controls: {
      es: "Toque para despejar · Mantener o modo bandera para marcar mina",
      en: "Tap to reveal · Hold or flag mode to mark a mine"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA"],
      en: ["ZERO ADS", "MADE WITH AI"]
    },
    ctaLabel: { es: "Apoyar desarrollo", en: "Support development" },
    ctaUrl: "#donar",
    note: {
      es: "Enlace de descarga configurable desde web/data/games.js.",
      en: "Download link configurable in web/data/games.js."
    }
  },
  {
    id: "flowpipes",
    name: { es: "Flow Pipes", en: "Flow Pipes" },
    fullTitle: { es: "Flow Pipes — FoxoGames", en: "Flow Pipes — FoxoGames" },
    genre: { es: "Puzzles · Conexiones", en: "Puzzles · Connections" },
    status: "disponible",
    statusLabel: { es: "Disponible", en: "Available" },
    version: { es: "v1.0", en: "v1.0" },
    session: "3–10 min",
    icon: "family-icons/flowpipes.svg",
    featured: false,
    shortDesc: {
      es: "Uní cada par de nodos con tuberías sin cruzarlas y llená toda la grilla. Fluido, relajante y sin publicidad.",
      en: "Connect matching nodes with pipes without crossing and fill the board. Smooth, relaxing, and ad-free."
    },
    fullDesc: {
      es: "Flow Pipes — FoxoGames ofrece cientos de tableros minimalistas de dificultad progresiva donde el trazado táctil es inmediato y placentero, sin anuncios entre nivel y nivel.",
      en: "Flow Pipes — FoxoGames offers clean, progressive pipe-connection puzzles with crisp touch controls and zero ads between levels."
    },
    features: {
      es: [
        "Trazado táctil fluido pensado para celular",
        "Colores de alto contraste con foco en claridad",
        "Sin límite de energía ni anuncios al pasar de nivel"
      ],
      en: [
        "Smooth touch drawing built for mobile",
        "High-contrast colors focused on clarity",
        "No energy bars or ads between levels"
      ]
    },
    controls: {
      es: "Deslizá el dedo o mouse desde un nodo hasta su par",
      en: "Drag from one node to its matching pair"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA"],
      en: ["ZERO ADS", "MADE WITH AI"]
    },
    ctaLabel: { es: "Apoyar desarrollo", en: "Support development" },
    ctaUrl: "#donar",
    note: {
      es: "Enlace de descarga configurable desde web/data/games.js.",
      en: "Download link configurable in web/data/games.js."
    }
  },
  {
    id: "blockblast",
    name: { es: "Block Blast", en: "Block Blast" },
    fullTitle: { es: "Block Blast — FoxoGames", en: "Block Blast — FoxoGames" },
    genre: { es: "Bloques · Estrategia", en: "Blocks · Strategy" },
    status: "disponible",
    statusLabel: { es: "Disponible", en: "Available" },
    version: { es: "v1.0", en: "v1.0" },
    session: "3–15 min",
    icon: "family-icons/blockblast.svg",
    featured: false,
    shortDesc: {
      es: "Encastrá bloques, completá filas y columnas y rompélos en cadena — todo en modo oscuro y sin pop-ups.",
      en: "Place blocks, clear rows and columns, and chain combos—all in dark mode with zero pop-ups."
    },
    fullDesc: {
      es: "Block Blast — FoxoGames lleva uno de los géneros más adictivos del celular a un entorno limpio, calmo y sin anuncios forzados ni pantallas saturadas.",
      en: "Block Blast — FoxoGames brings a mobile favorite into a calm, uncluttered dark-mode experience with zero forced ads."
    },
    features: {
      es: [
        "Colocación precisa con vista previa de línea a despejar",
        "Sistema de combos limpio y récord local",
        "Sin videos obligatorios para revivir ni banners"
      ],
      en: [
        "Snappy placement with line-clear preview",
        "Clean combo system and local high score",
        "No forced revive videos or banner ads"
      ]
    },
    controls: {
      es: "Arrastrá cada pieza hacia la grilla para encastrarla",
      en: "Drag each piece onto the grid to fit it"
    },
    badges: {
      es: ["SIN PUBLICIDAD", "HECHO CON IA"],
      en: ["ZERO ADS", "MADE WITH AI"]
    },
    ctaLabel: { es: "Apoyar desarrollo", en: "Support development" },
    ctaUrl: "#donar",
    note: {
      es: "Enlace de descarga configurable desde web/data/games.js.",
      en: "Download link configurable in web/data/games.js."
    }
  },
  {
    id: "running-fox",
    name: { es: "Running Fox", en: "Running Fox" },
    fullTitle: { es: "Running Fox — FoxoGames", en: "Running Fox — FoxoGames" },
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
  }
];


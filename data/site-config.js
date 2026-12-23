/**
 * Configuración editable del sitio oficial de GameCraft (ES / EN).
 * Edita enlaces, correo, redes y datos de donaciones aquí sin tocar el HTML.
 */
window.GAMECRAFT_CONFIG = {
  studio: {
    name: "GameCraft",
    tagline: {
      es: "Juegos minimalistas. Sin publicidad. Hechos con IA.",
      en: "Minimalist games. Zero ads. Crafted with AI."
    },
    taglineShort: {
      es: "Juegos minimalistas · Sin publicidad · IA",
      en: "Minimalist games · Zero ads · AI"
    },
    email: "hola@gamecraft.studio",
    year: 2026
  },
  donations: {
    headline: {
      es: "Apoyá este nuevo camino",
      en: "Support this new chapter"
    },
    story: {
      es: "Fui project manager durante años, viviendo a mil por hora hasta que el cuerpo dijo basta: me diagnosticaron neurosarcoidosis y atravesé 3 derrames cerebrales. Hoy, en plena recuperación, decidí reinventarme y construir GameCraft con ayuda de la IA: juegos minimalistas, tranquilos y sin publicidad. Tu apoyo voluntario me ayuda a sostener el estudio y seguir creando.",
      en: "I worked as a project manager for years, living at full speed until my body forced me to stop: I was diagnosed with neurosarcoidosis and survived 3 strokes. Now, in recovery, I decided to reinvent myself and build GameCraft with the help of AI—calm, minimalist, ad-free games. Your voluntary support helps keep the studio alive and growing."
    },
    aliasLabel: {
      es: "Alias / Cuenta (Uruguay · editable)",
      en: "Alias / Account (Uruguay · editable)"
    },
    aliasValue: "gamecraft.uy",
    platforms: [
      {
        id: "mercadopago",
        label: {
          es: "Mercado Pago (UY)",
          en: "Mercado Pago (UY)"
        },
        subtitle: {
          es: "Aporte directo · UYU",
          en: "Direct support · UYU"
        },
        url: "https://link.mercadopago.com.uy/gamecraft",
        primary: true
      },
      {
        id: "paypal",
        label: {
          es: "PayPal",
          en: "PayPal"
        },
        subtitle: {
          es: "Donación internacional · USD",
          en: "International donation · USD"
        },
        url: "https://paypal.me/gamecraftstudio",
        primary: false
      }
    ]
  },
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "@gamecraft.studio",
      description: {
        es: "Avances visuales, prototipos y el día a día del estudio.",
        en: "Visual previews, prototypes, and day-to-day studio updates."
      },
      url: "https://instagram.com/gamecraft.studio"
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@gamecraft.studio",
      description: {
        es: "Clips cortos de cada juego, retos y desarrollo con IA.",
        en: "Short gameplay clips, challenges, and AI-assisted dev."
      },
      url: "https://tiktok.com/@gamecraft.studio"
    },
    {
      id: "youtube",
      name: "YouTube",
      handle: "@GameCraftStudio",
      description: {
        es: "Devlogs, historia de recuperación y lanzamientos completos.",
        en: "Devlogs, recovery journey, and full game releases."
      },
      url: "https://youtube.com/@GameCraftStudio"
    }
  ]
};

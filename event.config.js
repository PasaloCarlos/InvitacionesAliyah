// event.config.js — Yoma's Sunday birthday roadtrip.
// Currently has the first stop locked in; more stops coming. RSVP stays off
// so the countdown modal still auto-opens on load (call it the "wow" moment).
window.eventConfig = {
  meta: {
    lang: "es",
    pageTitle: "Roadtrip pal cumple de Yoma",
    heroTitle: "Roadtrip de Yoma",
    heroSubtitle: "Pronto agrego mas spots para que vayan viendo :)",
    eyebrow: "Pal cumple de Yoma",
    meetingPoint: "Domingo 24 de mayo · 9:00 AM"
  },

  theme: {
    palette: {
      primary: "#f0c987",
      primaryDeep: "#c98f50",
      accent: "#5ab8d6",
      accentPale: "#cbedf7",
      ink: "#1a1410",
      text: "#1a1410",
      muted: "#3d2f24",
      line: "rgba(26, 20, 16, 0.2)",
      card: "rgba(255, 247, 230, 0.78)"
    },
    background:
      "radial-gradient(circle at 15% 15%, rgba(255,255,255,0.7), transparent 28%), " +
      "radial-gradient(circle at 85% 10%, rgba(90,184,214,0.55), transparent 35%), " +
      "linear-gradient(145deg, #fce8c4, #b8e0f8 62%, #d8f1ff)",
    fonts: {
      googleFontsUrl: "https://fonts.googleapis.com/css2?family=Pacifico&family=Lora:wght@400;500;700&display=swap",
      display: "'Pacifico', cursive",
      body: "'Lora', serif"
    }
  },

  proposal: {
    enabled: true,
    heading: "El plan",
    stops: [
      {
        title: "Playa La Jungla, Guanica",
        description: "Tan pronto salgamos del punto de encuentro nos tiramos directo pa esta playa, tiene un costo de $2 por persona la entrada pero el parking esta easy.",
        mapUrl: "https://maps.app.goo.gl/LEByiphFXfDEHKxL9",
        mapLinkText: "Abrir el pin",
        hoverGif: null
      }
    ]
  },

  music: {
    enabled: true,
    audioSrc: "assets/Jowell%20y%20Randy%20-%20Mi%20Cumplea%C3%B1os%20%28Remix%29%20ft.%20Watussi%2C%20OG%20Black%20Y%20El%20Alfa%20%5BOfficial%20Audio%5D.mp3",
    playButtonLabel: "🎉 Dale Play 🎉",
    pauseButtonLabel: "Pausa",
    gifPlaylist: [
      { src: "assets/wave-1.gif", durationMs: 3000 },
      { src: "assets/wave-2.gif", durationMs: 3000 }
    ]
  },

  rsvp: { enabled: false },

  countdown: {
    enabled: true,
    target: { fixedDate: "2026-05-24T09:00:00" },
    kicker: "Cuenta regresiva",
    title: "Pal cumple de Yoma",
    photo: null,
    calculatingLabel: "Calculando...",
    arrivedLabel: "¡Llegó el día!",
    closeAriaLabel: "Cerrar"
  }
};

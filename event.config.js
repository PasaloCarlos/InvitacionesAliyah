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
    meetingPoint: "Domingo 24 de mayo"
  },

  theme: {
    palette: {
      primary: "#e8c896",
      primaryDeep: "#b8895c",
      accent: "#8ec5d9",
      accentPale: "#e8f3f8",
      ink: "#3d2f24",
      text: "#3d2f24",
      muted: "#7a6856",
      line: "rgba(61, 47, 36, 0.12)",
      card: "rgba(253, 247, 234, 0.88)"
    },
    background:
      "radial-gradient(ellipse at 50% 0%, #fef3dc, transparent 55%), " +
      "radial-gradient(ellipse at 50% 100%, #b9dde9, transparent 60%), " +
      "linear-gradient(180deg, #fbe9c4 0%, #f5deb3 35%, #d9ecf1 70%, #b9dde9 100%)",
    fonts: {
      googleFontsUrl: "https://fonts.googleapis.com/css2?family=Quicksand:wght@400;500;600;700&display=swap",
      display: "'Quicksand', sans-serif",
      body: "'Quicksand', sans-serif"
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
      { src: "assets/dancing-cat-dance.gif", durationMs: 3000 },
      { src: "assets/cat-cat-love.gif", durationMs: 3000 },
      { src: "assets/dance-party.gif", durationMs: 3000 },
      { src: "assets/michi-cat.gif", durationMs: 3000 },
      { src: "assets/pa-ti-bb.gif", durationMs: 3000 },
      { src: "assets/sexy-luigi-luigi.gif", durationMs: 3000 },
      { src: "assets/will-you-be-mine-will-you-be-my-girlfriend.gif", durationMs: 3000 }
    ]
  },

  rsvp: { enabled: false },

  countdown: { enabled: false }
};

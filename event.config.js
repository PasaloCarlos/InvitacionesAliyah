// event.config.js — hype/teaser mode for Yoma's Sunday birthday roadtrip.
// proposal/music/rsvp are off; only the hero and a countdown to the event render.
// When the plan firms up, flip toggles to true and fill in stops / music / RSVP.
window.eventConfig = {
  meta: {
    lang: "es",
    pageTitle: "Pal cumple de Yoma",
    heroTitle: "Próximamente",
    heroSubtitle: "Aqui estara el plan del roadtrip pal cumple de Yoma :)",
    eyebrow: "Pal cumple de Yoma",
    meetingPoint: "Domingo 24 de mayo · 9:00 AM"
  },

  proposal: { enabled: false },
  music:    { enabled: false },
  rsvp:     { enabled: false },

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

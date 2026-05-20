# sunday-birthday-roadtrip

Hype page for Yoma's birthday roadtrip on Sunday 2026-05-24, 9:00 AM.

Right now this is a teaser — only the hero + countdown render.

## Morphing from hype → full invitation

When the plan is ready, edit `event.config.js`:

1. Flip `proposal.enabled` to `true`, fill in `proposal.heading` and the `proposal.stops` array (title, description, mapUrl, mapLinkText, hoverGif per stop).
2. Drop hover GIFs for each stop into `assets/parada1-hover.gif`, `assets/parada2-hover.gif`, etc.
3. Flip `music.enabled` to `true` if there's a roadtrip soundtrack. Drop `assets/song.mp3` and music-stage GIFs; fill in `music.gifPlaylist`.
4. Flip `rsvp.enabled` to `true` and write the heading + button labels.
5. Set `countdown.photo` to `"assets/<some-photo>.jpg"` once you have one.

No other files need editing for content changes — `index.html`, `styles.css`, `script.js` are shared with the canonical template.

## Theming for a beach vibe

Add a `theme` block to `event.config.js`:

```js
theme: {
  palette: {
    primary: "#f0c987",
    primaryDeep: "#c98f50",
    accent: "#5ab8d6",
    accentPale: "#cbedf7"
    // ... see specs/2026-05-19-config-driven-refactor-design.md in thursday-invitation for full list
  },
  background: "linear-gradient(145deg, #fce8c4, #b8e0f8 62%, #d8f1ff)",
  fonts: {
    googleFontsUrl: "https://fonts.googleapis.com/css2?family=Pacifico&family=Lora:wght@400;500;700&display=swap",
    display: "'Pacifico', cursive",
    body: "'Lora', serif"
  }
  // cursor optional
}
```

## Preview locally

```powershell
cd C:/Users/carlosfigueroa/source/repos/sunday-birthday-roadtrip
python -m http.server 8000
```

Then open http://localhost:8000.

## Share

Zip the whole folder, or drop it on Netlify Drop / GitHub Pages / Vercel.

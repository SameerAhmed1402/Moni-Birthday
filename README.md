# Birthday Surprise 🎉

A private, interactive birthday website — Angular 18 (standalone components), TypeScript, SCSS.

## Setup

```bash
npm install
npm start
```

Then open http://localhost:4200.

## Personalize it

Everything you'd want to change lives in **one file**:

```
src/app/core/config/site-config.ts
```

Edit the `SITE_CONFIG` object there — her name, birthday, the timeline entries,
photo URLs/captions, "Open When" messages, the 10 reasons, your song title/artist/MP3,
the "one thing" line, and your final birthday message. No other file needs touching
for content changes.

### Photos
Drop your images in `src/assets/photos/` and reference them as
`assets/photos/your-file.jpg` in the config (or just use any hosted image URL).

### Song
Drop an MP3 in `src/assets/audio/` and set `song.songSrc` to
`assets/audio/your-song.mp3`.

## Project structure

```
src/app/
  core/config/site-config.ts     ← all editable content + TS interfaces
  shared/directives/              ← RevealOnScrollDirective (scroll-triggered fade-ins)
  components/
    nav/                          ← fixed nav, hamburger menu, music toggle
    hero/                         ← full-screen landing ("Hey Birthday Girl")
    story/                        ← vertical relationship timeline
    memories/ + photo-modal/      ← photo gallery + lightbox
    open-when/                    ← "Open When..." envelope cards
    reasons/                      ← "Reasons I Love You" card grid
    song/                         ← "Our Song" player + visualizer
    surprise/                     ← starry-night reveal moment
    final/                        ← final gift-opening + confetti
    particle-field/               ← ambient floating stars/hearts (shared background)
  app.component.ts                ← wires SITE_CONFIG into every section
```

Design tokens (colors, fonts, easing) live as CSS custom properties in
`src/styles.scss` — change the palette there and it updates everywhere.

## Build for production

```bash
npm run build
```

Output goes to `dist/birthday-surprise/`, ready to deploy anywhere static
(Netlify, Vercel, GitHub Pages, etc).

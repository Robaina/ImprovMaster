# ImprovMaster 🎭

A bilingual (**Español / English**), offline-first Progressive Web App that helps an improv theater troupe run shows and rehearsals:

- **Title Generator** — instant scene/show titles, built from grammar-aware templates per language.
- **Scene Builder** — random place, characters, relationship and objective/conflict, with **per-element lock + reroll**.
- **Games Library** — a searchable, filterable catalog of 19 improv games with rules, tips and examples.
- **Alphabet Game helper** — a huge on-stage letter tracker (Spanish 27-letter alphabet with **Ñ**, English 26).

Designed for a phone held at arm's length in a dark venue: dark theme by default, large touch targets, presentation mode with near-fullscreen type, and **everything works with no connection** — all content is bundled with the app.

## Quick start

```bash
npm install
npm run dev        # local dev server
npm run build      # production build (type-checks first) → dist/
npm run preview    # serve the production build locally
npm run lint       # ESLint
npm run icons      # regenerate PWA icons from public/favicon.svg (needs ImageMagick)
```

Requires Node 18+.

## How it's built

| Concern | Choice |
| --- | --- |
| Framework | Vite + React 18 + TypeScript (SPA, no backend) |
| PWA | `vite-plugin-pwa` (Workbox) — precaches the whole app for full offline use, with an in-app update prompt |
| i18n | `react-i18next` + browser language detector — defaults to the browser language, falls back to Spanish, persists in `localStorage` |
| Styling | Tailwind CSS, dark mode via the `class` strategy (dark by default) |
| Routing | React Router |
| State | Small custom hooks over `localStorage` (language, theme, favorites, alphabet settings) — no store library |

**Title generation approach (per spec §5.1):** grammar-aware **per-language templates** (the preferred option). Spanish nouns are tagged with gender/number, adjectives carry their four forms, and helper functions resolve articles (`el/la/un/una`), the mandatory `de + el → del` contraction, and adjective agreement. English templates handle `a/an`. Titles are never translated — each language generates from its own patterns, so they are always grammatical.

## Adding content (no coding skills needed)

All content lives in [src/content/](src/content/). Every entry exists in both languages, side by side. After editing, the app picks changes up automatically on the next build/dev reload.

### Add a word (place, character, relationship, objective)

Open the matching file — [places.ts](src/content/places.ts), [characters.ts](src/content/characters.ts), [relationships.ts](src/content/relationships.ts) or [objectives.ts](src/content/objectives.ts) — and append **one line** inside the array:

```ts
  { en: 'a submarine kitchen', es: 'la cocina de un submarino' },
```

### Add a game

Open [games.ts](src/content/games.ts) and append an object to the `games` array:

```ts
  {
    id: 'my-new-game',                       // unique, URL-safe
    name: { en: 'My New Game', es: 'Mi juego nuevo' },
    tagline: { en: 'One-line hook.', es: 'Gancho de una línea.' },
    categories: ['scene'],                   // keys from gameCategories at the top of the file
    players: { en: '3+', es: '3+' },
    howToPlay: {
      en: 'First paragraph.\n\nSecond paragraph.\n\n- Bullet steps work too.',
      es: 'Primer párrafo.\n\nSegundo párrafo.\n\n- También valen listas.',
    },
    tips: { en: 'Optional.', es: 'Opcional.' },       // optional
    example: { en: 'Optional.', es: 'Opcional.' },    // optional
  },
```

### Add title words or patterns

Open [titles.ts](src/content/titles.ts):

- **English words**: append plain strings to `enNouns` / `enAdjectives` / `enPlaces` / `enVerbs`.
- **Spanish nouns/places**: append `{ text: 'milagro', gender: 'm' }` — the gender tag is what makes articles and adjectives agree.
- **Spanish adjectives**: append all four forms, `{ m: 'eterno', f: 'eterna', mp: 'eternos', fp: 'eternas' }`.
- **New patterns**: append a function to `esTemplates` / `enTemplates` (see the commented examples in the file).

### UI text (menus, buttons, labels)

Interface strings live in [src/locales/en.json](src/locales/en.json) and [src/locales/es.json](src/locales/es.json) — keep both files' keys in sync.

## Deployment

It's a fully static build — any static host works. Build output is `dist/`.

- **Cloudflare Pages / Netlify / Vercel**: connect the repo and set build command `npm run build`, output directory `dist`. SPA fallback: on Netlify add a `_redirects` file with `/* /index.html 200` (Cloudflare Pages and Vercel handle SPA fallback automatically or via one setting).
- **GitHub Pages**: works best on a custom domain or `<user>.github.io` root. For a project page under `/repo-name/`, set `base: '/repo-name/'` in [vite.config.ts](vite.config.ts) before building, and publish `dist/` (e.g. with `actions/deploy-pages`). Add a `404.html` copy of `index.html` for SPA routing.

Serve over **HTTPS** (all the hosts above do) — required for service workers and installability. After the first visit the app works fully offline; when you deploy a new version, users get an in-app "Update" prompt.

## PWA / install

- **Android/Chrome**: menu → *Add to Home screen* (or the install prompt).
- **iOS/Safari**: Share → *Add to Home Screen*. The app runs standalone (no browser chrome).

Icons live in [public/](public/) and are generated from [public/favicon.svg](public/favicon.svg) via `npm run icons` (192, 512, maskable 512 and Apple touch icon).

## Privacy

No tracking, no analytics, no network calls at runtime. Favorites, language and theme are stored only in your browser's `localStorage`.

## License

[MIT](LICENSE)

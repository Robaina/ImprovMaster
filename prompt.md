# Build Prompt: Bilingual Improv Show Facilitator (PWA)

## 1. Objective
Build an installable, mobile-first Progressive Web App that helps a live improv theater group run shows and rehearsals. It provides random generators (titles, places, characters, relationships, objectives/conflicts), a browsable library of improv games with explanations, and interactive game helpers (e.g. an alphabet-game letter tracker). It is fully bilingual — **Spanish and English** — with a language toggle in a hamburger menu. It must work **offline** and be **legible on stage / backstage** (large text, high contrast, dark-friendly).

The app is a hobby/production tool for a specific troupe, but should be clean, extensible, and open-source-friendly.

---

## 2. Tech Stack (assumed — build with this unless you flag a strong reason)
- **Vite + React 18 + TypeScript** — SPA, no SSR/backend needed. (Do **not** use Next.js; there is no server-side logic, no auth, no database. Next would add unnecessary weight. Only reconsider if a CMS/backend is later required.)
- **vite-plugin-pwa** (Workbox under the hood) — installability + full offline support.
- **react-i18next** + **i18next-browser-languagedetector** — internationalization.
- **React Router** (or a minimal route/tab structure) — navigation between features.
- **Tailwind CSS** — mobile-first styling, dark mode via `class` strategy.
- **lucide-react** — icons.
- **Zustand** *(optional, lightweight)* or a small custom hook + `localStorage` — persist language choice, favorites, and history. Keep state minimal; don't over-engineer.

All content (word banks, games) lives in **typed local data files bundled with the app**. No network calls at runtime.

---

## 3. Core Principles (non-negotiable)
1. **Offline-first.** Every feature works with no connection. All data is bundled locally. Installable to home screen on iOS and Android; standalone display mode.
2. **Bilingual (ES / EN).** Every piece of user-facing text and all generated content exists in both languages. Language is switchable at runtime via a **slider/toggle in the hamburger menu**, persists across sessions (`localStorage`), and defaults to the browser language (falling back to Spanish).
3. **Mobile-first & stage-legible.** Designed for a phone held at arm's length in a dark venue. Large touch targets (min 44px), big result text, high contrast, dark theme by default with a light option. Include a **presentation/large mode** for generated results and the alphabet letter (near-fullscreen, huge type).
4. **Extensible content.** A non-developer should be able to add words or games by editing clearly-structured data files. Seed each word bank generously so results don't feel repetitive (~40–60+ entries per category), and make adding more trivial.
5. **Fast & instant.** Generation is client-side and instantaneous. Small bundle. No layout shift.

---

## 4. Global UI / Navigation
- **Home screen**: card grid or tile menu linking to each feature (Title Generator, Scene Builder, Games Library, Game Helpers).
- **Hamburger menu** (top-left or top-right): contains
  - **Language toggle** — a slider/switch styled control that flips between **ES ⇄ EN** (show both labels; animate the switch).
  - **Theme toggle** — dark / light.
  - Links: Home, About/Info, (optional) Favorites/History.
- **Bottom nav or persistent header** for quick access on mobile is welcome but optional.
- Every generator result should offer: **Reroll**, **Copy to clipboard**, and **Favorite/Save** (optional, `localStorage`). Optional light **haptic feedback** (`navigator.vibrate`) on generate for supported devices.

---

## 5. Feature Specifications

### 5.1 Random Title Generator
Generates evocative or absurd **scene/show titles** for when the troupe wants to self-generate a title instead of asking the audience.
- Big **"Generate"** button → displays a single title in large type on a result card.
- **Reroll**, **copy**, **favorite**.
- Avoid repeating the immediately previous result.
- **Localization requirement (important):** titles must be produced from **per-language templates**, not word substitution, because Spanish requires gender/number agreement (article + adjective must agree with the noun). Two acceptable approaches — pick one and document it:
  - **(Preferred)** Author language-specific title **templates** (e.g. EN: `The {adjective} {noun}`, `{noun} of the {place}`; ES: `El/La {sustantivo} {adjetivo}` with the article and adjective inflected to the noun's gender/number). Tag Spanish nouns/adjectives with gender (`m`/`f`) and number so agreement resolves correctly.
  - **(Simpler fallback)** Maintain a curated bank of hand-written title **fragments per language** and combine within grammatically safe patterns only.
- Provide a good variety of templates per language (aim for 6–10 patterns each).

### 5.2 Alphabet Game Helper ("Abecedario" / "Alphabet")
Supports the improv game where consecutive lines of dialogue must each begin with the next letter of the alphabet.
- Displays the **current letter** in huge type (presentation mode).
- **Tap / "Next"** advances to the following letter; **"Back"** goes to the previous; **Reset** restarts.
- **Starting letter**: choose manually or **randomize** the start.
- Wrap-around at the end (Z → A) with a clear visual cue.
- **Localization requirement (important):**
  - **Spanish mode uses the 27-letter alphabet including `Ñ`**: `A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z`.
  - **English mode uses the 26-letter alphabet.**
  - Provide a settings option to **exclude hard/rare letters** (e.g. `K W X Ñ` in Spanish) so the game stays playable — off by default, toggleable.
- Optional: show the whole alphabet strip with the current letter highlighted, above the big letter.

### 5.3 Improv Games Library
A browsable, searchable catalog of common improv games with explanations.
- **List/grid** of games with name and short tagline; **search** and **filter by category/tag** (e.g. warm-up, scene game, narrative, musical, guessing).
- **Detail view** per game: name, category/tags, **player count**, **description / how to play**, **tips**, and optionally an example.
- All game content bilingual.
- Seed with a solid starter set (~15–25 games), e.g.: Freeze Tag, Alphabet, Party Quirks, Sit/Stand/Kneel (Bend), Genre Replay, Emotional Rollercoaster, World's Worst, Dubbing/Overdub, Yes-And warm-up, Blind Line/Words from the Audience, Expert Double-Figures, New Choice, Restaurant, Superheroes, Story Story Die, One-Word Story, Gibberish Interpreter, Status Swap, Space Jump. (Specialist may adjust; keep the data structure open so the troupe adds their own.)
- Optional: a **"how to run the abecedario"** entry that deep-links into the Alphabet Helper (5.2), and games that reference the Scene Builder (5.4).

### 5.4 Scene Builder (Place / Characters / Relationship / Objective-Conflict)
Random generators that seed a scene. Provide **both** individual generators **and** a combined "build a full scene" view.
- **Individual generators** (each its own card/section, each with generate + reroll + copy):
  - **Place / Location** — the setting.
  - **Character(s)** — archetypes or trait-based characters; support generating 1, 2, or N characters.
  - **Relationship** — the relationship between two characters (e.g. estranged siblings, boss & new hire, exes, ghost & haunted person).
  - **Objective / Conflict** — the scene's driver (a goal, a want, or a source of tension).
- **Combined "Scene" view** — one button generates a full setup at once: **place + characters + a relationship + an objective/conflict**, laid out on a single card.
  - **Per-element lock + reroll**: user can **lock** any element (e.g. keep the place) and **reroll the rest**. This is the key UX touch — model it on character/prompt generators where each field has a small lock icon.
  - **Copy all** to clipboard as a formatted block; **favorite** the whole scene.
- Avoid immediate repeats within each category.

---

## 6. Content / Data Model
Store all content in typed data files under `src/content/` (or `src/data/`). Keep languages side-by-side so entries are easy to add and stay in sync.

Suggested shapes (adapt as needed):

```ts
// A bilingual string used across generators
type Bilingual = { en: string; es: string };

// For Spanish grammar-aware generation (titles)
type SpanishWord = { es: string; gender?: 'm' | 'f'; number?: 'sg' | 'pl' };

// Word banks
const places: Bilingual[] = [ /* ~40–60 */ ];
const relationships: Bilingual[] = [ /* ~40–60 */ ];
const objectives: Bilingual[] = [ /* ~40–60 */ ];
const characters: Bilingual[] = [ /* ~40–60 */ ];

// Games
type Game = {
  id: string;
  name: Bilingual;
  tagline: Bilingual;
  categories: string[];       // tag keys, localized via i18n
  players: string;            // e.g. "2+", "3–5", "whole group"
  howToPlay: Bilingual;       // supports line breaks / simple markdown
  tips?: Bilingual;
  example?: Bilingual;
};
const games: Game[] = [ /* 15–25 */ ];

// Title templates authored per language (preferred approach)
// EN: array of pattern functions over EN word banks
// ES: array of pattern functions that resolve article + adjective agreement
```

- Word banks: **~40–60+ entries each** to start; adding more must be a one-line append.
- Games data must be editable by a non-developer following the shape above.

---

## 7. Internationalization Details
- Use **react-i18next**. UI chrome strings live in `locales/en.json` and `locales/es.json`; **generated content** lives in the typed content files (§6) as `Bilingual`.
- **Runtime language switch** re-renders all UI and re-selects the correct language for generated content immediately.
- Persist language in `localStorage`; default to detected browser language, fallback **Spanish**.
- Honor the **Spanish alphabet (incl. Ñ)** and **grammar-aware titles** requirements from §5.1 and §5.2.
- Set `<html lang>` dynamically to match the active language.

---

## 8. PWA Requirements
- `manifest.webmanifest` with app name (localized name acceptable), short name, theme/background colors (dark-friendly), `display: standalone`, orientation, and a **full icon set** (192, 512, maskable, Apple touch icon).
- Service worker via **vite-plugin-pwa** with a precache of the app shell and all bundled content → **full offline functionality**.
- iOS install support (Apple touch icon + meta tags) and Android installability (installable criteria met, add-to-home-screen).
- Provide an **update flow** (prompt or auto-refresh when a new version is available).

---

## 9. UX & Visual Design
- **Dark theme by default** (theaters are dark), with a light option. High contrast; respect `prefers-reduced-motion`.
- **Mobile-first**, responsive up through tablet/desktop.
- Large, tappable **Generate/Reroll** buttons; big result typography.
- **Presentation/large mode** for generated results and the alphabet letter — near-fullscreen, huge type, minimal chrome, ideal for holding up or reading at a distance.
- Smooth but subtle transitions on reroll (crossfade/slide), disabled under reduced-motion.
- Copy-to-clipboard with a confirmation toast; favorites persisted locally.
- Keep the aesthetic clean and playful but not cluttered — this is used under pressure during a show.

Design direction is open to the specialist; prioritize **legibility and speed of use** over decoration.

---

## 10. Non-Functional Requirements
- **Performance**: instant generation, small bundle, no runtime network dependency.
- **Accessibility**: semantic HTML, keyboard navigable, sufficient color contrast, visible focus states, `aria` labels on icon buttons, reduced-motion support.
- **Persistence**: language, theme, favorites/history in `localStorage`. No accounts, no backend.
- **Privacy**: no tracking/analytics by default. If any is added, make it opt-in and privacy-respecting.
- **Code quality**: TypeScript throughout, sensible component structure, ESLint + Prettier configured.
- **License**: MIT (open-source-friendly).

---

## 11. Suggested Project Structure
```
improv-app/
├─ public/                 # icons, manifest assets
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx
│  ├─ i18n.ts              # react-i18next setup
│  ├─ locales/
│  │  ├─ en.json
│  │  └─ es.json
│  ├─ content/             # bilingual data (editable by non-devs)
│  │  ├─ places.ts
│  │  ├─ characters.ts
│  │  ├─ relationships.ts
│  │  ├─ objectives.ts
│  │  ├─ titles.ts         # per-language templates + tagged word banks
│  │  └─ games.ts
│  ├─ lib/
│  │  ├─ random.ts         # pick-without-immediate-repeat helpers
│  │  ├─ alphabet.ts       # EN 26 / ES 27 (incl. Ñ), exclusion option
│  │  └─ storage.ts        # localStorage hooks (language, theme, favorites)
│  ├─ components/          # buttons, result card, presentation mode, menu, toggle
│  └─ features/
│     ├─ TitleGenerator/
│     ├─ AlphabetHelper/
│     ├─ GamesLibrary/
│     └─ SceneBuilder/
├─ vite.config.ts          # + vite-plugin-pwa
├─ tailwind.config.ts
└─ README.md
```

---

## 12. Deliverables
1. Working Vite + React + TS repo, buildable and runnable (`npm install`, `npm run dev`, `npm run build`, `npm run preview`).
2. Installable, offline-capable PWA (manifest + service worker + icons).
3. All four feature areas implemented per §5, bilingual per §7.
4. Editable, well-documented content files per §6.
5. **README** covering: local dev, build, deploy, and — importantly — **how to add new words and games**.
6. **Deployment**: static hosting instructions (Cloudflare Pages, Netlify, Vercel, or GitHub Pages). It's a static build; any static host works.

---

## 13. Nice-to-Haves (stretch, only if time allows)
- **Favorites/History** screen aggregating saved titles and scenes.
- **Timer / countdown** helper for time-limited games.
- **Shareable link or export** of a generated scene (e.g. copy as text — no backend needed).
- **Category filtering** in generators (e.g. only "domestic" places, or only "comedic" objectives) via tags on content entries.
- Additional languages later — the i18n structure should make this straightforward.

---

## 14. Decisions to Confirm Before / During Build
- **Title generator approach**: grammar-aware templates (preferred) vs. curated fragments (simpler). State which you chose.
- **Scope of the games library**: confirm the starter game list and categories with the troupe.
- **Favorites/History**: in scope for v1 or deferred?
- **Icon/branding**: does the troupe have a name/logo/colors to theme the app, or use a neutral default?
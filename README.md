<div align="center">

<img src="public/icon.svg" alt="" width="96" height="96" />

# Baker's Companion

**Bake cakes with confidence: step-by-step guidance, real photos to aim for, timers, scaling and unit conversion, all offline in your kitchen.**

[![CI](https://github.com/Abikunda513/bakers-companion/actions/workflows/ci.yml/badge.svg)](https://github.com/Abikunda513/bakers-companion/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-7a3e1d.svg)](LICENSE)
![PWA](https://img.shields.io/badge/PWA-offline%20ready-5a0fc8)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)

</div>

<p align="center">
  <img src="docs/screenshots/catalog.png" alt="Catalog with featured celebration and ceremony cakes" width="24%" />
  <img src="docs/screenshots/recipe.png" alt="Black Forest gâteau recipe page with goal and quick facts" width="24%" />
  <img src="docs/screenshots/baking-mode.png" alt="Baking Mode step with an 'Aim for' photo next to a 'Snap yours' slot" width="24%" />
  <img src="docs/screenshots/tools.png" alt="Kitchen tools: timers and cups-to-grams converter" width="24%" />
</p>

A mobile-first **Progressive Web App** that guides you, step by step, through baking cakes precisely. It has large kitchen-friendly step cards, real photos of what each stage should look like, a **"Snap yours"** camera button to compare your bake with the reference, multiple timers, ingredient scaling (including **by pan size**), metric ↔ imperial conversion, a pantry checklist that builds your shopping list, and full **offline** support.

Built entirely with free, open-source tools and deployable for free on **Vercel**.

**Contents:** [Features](#features) · [Tech stack](#tech-stack-100-free) · [Getting started](#getting-started) · [Deploying](#deploying-to-vercel-free) · [Project structure](#project-structure) · [Adding a recipe](#adding-a-recipe) · [Photos](#photos) · [Contributing](#contributing) · [Licence](#licence)

---

## Features

| Area | What it does |
| --- | --- |
| **86 recipes in 4 classes** | **Cakes** (37), **biscuits** (12), **breads** (19) and **snacks** (18) are kept apart and opened one at a time. Cakes are split into anniversary & celebration, cupcakes & muffins, chocolate, vanilla & butter, fruit, cheesecakes, and pies & tarts. **Snacks** cover chapati, mandazi, half cakes, kaimati, kabalagala, rolex, sambusa, boulettes, sausages, sausage rolls, meat pies, egg chops, spring rolls, pizza, doughnuts, pancakes, waffles and churros. |
| **Oven, oil or pan** | Each recipe says how it is cooked. Fried recipes give the oil temperature and a hot-oil safety tip; pan recipes need no oven. |
| **Kitchen measures** | Each ingredient uses the unit that fits: **cups** for bigger amounts (flour, sugar, milk), **tablespoons or teaspoons** for small ones (baking powder, salt, vanilla), counts for eggs, and blocks for cream cheese. Odd amounts are precise ("1 tbsp + 1 tsp"), with grams shown small underneath. You can switch to grams or ounces; "All units" (off by default) adds every unit plus spoon pictures. |
| **Step by step to the oven** | Every step lists exactly what to add and how much. The step where it goes **into the oven** is highlighted with its temperature, and Baking Mode counts down ("2 steps until the oven", "In the oven now"). |
| **Ikinyarwanda** | A language switch (English / Ikinyarwanda) for buttons, headings, ingredient names and units (*igikombe*, *ikiyiko kinini*, *ikiyiko gito*). Step instructions stay in English. A native speaker should review the wording in `src/i18n.ts` and `src/data/ingredients.ts`. |
| **Video guides** | A YouTube walkthrough for every recipe, plus technique clips on the steps that need them (creaming, folding, stiff peaks, ribbon stage, kneading, windowpane test, crumb coat, stacking tiers, piping…). 33 recipes also have a **Kinyarwanda video** from Rwandan creators, shown first when the app is in Ikinyarwanda. They are tap-to-play and use the privacy-enhanced player. |
| **Cake catalog** | 12 original recipes across sponge, chiffon, pound, layer, cheesecake, angel food and loaf/snack cakes. Fuzzy search plus type and difficulty filters. |
| **Recipe detail** | Times, oven temperature (with fan/convection value), servings, equipment and the full method. |
| **Real photos & "Look for" cues** | 30 real photos (finished cakes plus technique shots such as creamed butter, a lined pan and a crumb coat) on cards, recipe pages and steps. Every step also has a written "Look for" cue saying what success looks like. |
| **Snap yours to compare** | On any step (and the finished cake) take a photo and see it side by side with the reference. All your photos collect in a "Your bakes" gallery per recipe. They are stored only on the device, in IndexedDB, downscaled to ~1400px. |
| **Baking Mode** | One large step at a time, with the scaled ingredients for that step. One-tap timers, a progress bar, swipe/arrow-key navigation, a mise-en-place checklist, and the screen kept on via the Wake Lock API. Progress is saved so you can resume later. |
| **Multi-timers** | Any number at once. They are stored as absolute end times, so they stay accurate if the tab sleeps or reloads. Alerts are a chime, vibration and a background notification. |
| **Scaling** | Multiply (½×–6×) or **change pan**: an 8″ → 9″ round correctly needs ~1.27× the batter. Eggs round to halves with a "use half a beaten egg" hint. Bake-time advice is shown when you scale. |
| **Units** | Everything is stored in grams. Display in grams, US cups (per-ingredient densities, e.g. "¾ cup + 2 tbsp") or ounces; °C/°F (oven-dial friendly); cm/inches. |
| **Pantry & shopping** | Tick what you have. Missing items merge across recipes, grouped by aisle (yolks + whites → whole eggs, zest + juice → lemons). Check items off and share/copy the list. |
| **Tools** | Cups ↔ grams converter, oven temperature / gas mark / fan converter, pan-size converter, quick timers. |
| **Explore online** | Optional browsing of cake recipes from TheMealDB. Save any of them to IndexedDB to read offline. |
| **PWA** | Installable (custom install button, plus iOS "Add to Home Screen" instructions). Works offline (Workbox precache) and shows an "update available" prompt. |
| **Kitchen UX** | Large touch targets, high contrast, light/dark theme, 3 text sizes, reduced-motion support, keyboard and screen-reader friendly. |

## Tech stack (100% free)

- **[Vite](https://vite.dev) + [React](https://react.dev) + TypeScript**: fast static build, ideal for Vercel
- **[Tailwind CSS v4](https://tailwindcss.com)**: design tokens in `src/index.css`, with shadcn/ui-style primitives in `src/components/ui.tsx`
- **[vite-plugin-pwa](https://vite-pwa-org.netlify.app) / [Workbox](https://developer.chrome.com/docs/workbox)**: manifest, service worker, offline caching
- **[React Router](https://reactrouter.com)**: client-side routing
- **[Zustand](https://github.com/pmndrs/zustand) + [idb-keyval](https://github.com/jakearchibald/idb-keyval)**: app state persisted to IndexedDB
- **[Fuse.js](https://www.fusejs.io)**: fuzzy search · **[Lucide](https://lucide.dev)**: icons
- **[Vitest](https://vitest.dev)**: unit tests for conversions, scaling, shopping logic and recipe-data integrity
- **[TheMealDB](https://www.themealdb.com)**: optional online recipes (free, no signup)

## Getting started

Requires **Node.js 20.19+** (any current LTS).

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm test                     # run unit tests
npm run build                # type-check + production build → dist/
npm run preview              # serve the production build (test the PWA/offline here)
npm run generate-pwa-assets  # regenerate PNG icons from public/icon.svg
```

> The service worker only runs in the production build. To test offline mode, run `npm run build && npm run preview`, open the app once, then turn on "Offline" in DevTools → Network and reload.

## Deploying to Vercel (free)

**Option A: GitHub integration (recommended)**

1. Push this folder to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel detects Vite automatically (`vercel.json` also sets the build command and `dist` output). Click **Deploy**.

Every push to `main` then redeploys automatically, and pull requests get preview URLs.

**Option B: Vercel CLI**

```bash
npm i -g vercel
vercel          # first run links the project; creates a preview deployment
vercel --prod   # production deployment
```

`vercel.json` also:

- rewrites all routes to `index.html` (so deep links like `/cake/genoise` work),
- serves `sw.js` and the manifest with `no-cache` so updates roll out promptly,
- caches hashed `/assets/*` files for a year.

### Netlify (where `vercel.app` is blocked)

Some mobile networks block every `*.vercel.app` address, so phones there never get updates. `netlify.toml` lets the same repository run on Netlify too: open [app.netlify.com/start](https://app.netlify.com/start), import the repository and click **Deploy**.

## Project structure

```
├─ public/                 icon.svg + generated PNG icons, robots.txt
├─ src/
│  ├─ data/
│  │  ├─ recipes.ts        the 12 built-in recipes (grams; step-text unit tokens)
│  │  ├─ ingredients.ts    ingredient densities (g per cup), aisles, counts
│  │  ├─ pans.ts           pan sizes and capacities
│  │  └─ meta.ts           labels for cake types, difficulty, timer kinds
│  ├─ lib/
│  │  ├─ units.ts          g ↔ cups/oz, °C ↔ °F/gas mark, fractions
│  │  ├─ scale.ts          multiplier and pan-size scaling, bake-time advice
│  │  ├─ shopping.ts       merged, scaled shopping list
│  │  ├─ text.ts           renders {{oven:180}} / {{len:20}} tokens in user units
│  │  ├─ alarm.ts          Web Audio chime, vibration, notifications
│  │  ├─ hooks.ts          useWakeLock, useNow, useOnline
│  │  └─ mealdb.ts         TheMealDB client
│  ├─ store/useStore.ts    Zustand store persisted to IndexedDB
│  ├─ components/          UI primitives, Layout, Timers, IngredientList, ScalePicker…
│  ├─ pwa/                 install prompt + update prompt
│  └─ pages/               Catalog, CakeDetail, BakingMode, Shopping, Favorites, Tools, Explore, Settings
├─ vite.config.ts          Vite + Tailwind + PWA (manifest, Workbox caching)
├─ pwa-assets.config.ts    icon generation
└─ vercel.json             SPA rewrites + cache headers
```

## Adding a recipe

Add an object to `RECIPES` in `src/data/recipes.ts`:

- Amounts are **grams** (`{ item: 'flour-ap', g: 250 }`). `item` must exist in `src/data/ingredients.ts`. Add new ingredients there with their grams-per-cup.
- When an ingredient appears twice (e.g. sugar in cake and frosting), give the second one an `id` (`{ id: 'sugar-frosting', item: 'sugar', g: 100 }`).
- Steps can list `uses` (ingredient ids), `timers`, `ovenC` and a `tip`. Write temperatures and sizes as tokens: `{{oven:180}}`, `{{temp:43}}`, `{{len:20}}`.
- Run `npm test`. The data-integrity test catches typos in ingredient keys, step references and tokens.

## Photos

Reference photos live in `public/images/` as WebP in two sizes: `name.webp` (1200×900) and `name-sm.webp` (480×360). The small ones are precached so every recipe has pictures offline. The large ones are cached the first time they're shown, and Baking Mode prefetches a recipe's large photos when you open it.

- `src/data/photos.ts` lists each photo with its author, licence and source page. These details drive the credit line under each photo and the **Settings → Photo credits** list. Keep them accurate if you add photos: CC BY and CC BY-SA require attribution.
- The newer recipes (`recipes-cupcakes.ts`, `recipes-breads-more.ts`, `recipes-breads-world.ts`, `recipes-cookies-more.ts`, `recipes-cakes-more.ts`, `recipes-snacks.ts`) set `photo`, `look` and `video` directly on the recipe and its steps.
- `src/data/visuals.ts` maps photos and "Look for" cues onto recipes and steps (matched by step title). Only attach a photo where it genuinely shows that step.
- Most photos come from [Unsplash](https://unsplash.com) under the [Unsplash License](https://unsplash.com/license) (free to use; photographers are credited anyway). A few technique shots come from [Wikimedia Commons](https://commons.wikimedia.org) under CC0, public domain, CC BY or CC BY-SA. All were cropped to 4:3 and resized. Photos from YouTube, Pinterest or social media are not used: their owners have not licensed them for reuse.

Some steps have no matching openly licensed photo yet: whipped whites at stiff peaks, the genoise ribbon stage, the skewer test, upside-down cooling and the cheesecake water bath. Those steps still show their "Look for" cue and the "Snap yours" panel. Good candidates to add later are your own best bakes.

## Notes & limitations

- **Timers with the screen locked:** a static web app can't guarantee an alarm while the phone is locked. "Keep screen awake" (on by default) prevents locking while you bake. Timers always finish correctly when you return, and you get a notification when the browser allows it.
- **iOS:** iPhones don't offer an automatic install prompt, so the app shows "Share → Add to Home Screen" instructions. Web notifications on iOS only work once the app is installed.
- **Cup conversions** depend on how you fill the cup. Grams are always the most accurate, which is why they are the default.
- **TheMealDB:** the app uses the public test key `1`, which TheMealDB offers for development and education. For a public, production release, check TheMealDB's current API terms; they ask production apps to become supporters for a production key. The built-in recipes need no API at all.

## Contributing

Recipes, photos, fixes and features are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Every push and pull request runs the tests and a production build in GitHub Actions.

## Licence

The code is released under the [MIT Licence](LICENSE). The photographs in `public/images/` keep their own Creative Commons / public-domain licences. Their credits are in `src/data/photos.ts` and in the app under Settings → Photo credits.

## Credits & references

Ideas and patterns were informed by open-source projects including
[Mealie](https://github.com/mealie-recipes/mealie) and [Tandoor Recipes](https://github.com/TandoorRecipes/recipes) (recipe modelling, scaling, shopping lists), the
[schema.org/Recipe](https://schema.org/Recipe) vocabulary, and the
[vite-plugin-pwa](https://github.com/vite-pwa/vite-plugin-pwa) docs. No code was copied from them. Ingredient weights follow widely published baking weight charts. All recipe method text is original to this project.

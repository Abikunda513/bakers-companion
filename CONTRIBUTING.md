# Contributing to Baker's Companion

Thanks for helping make baking easier! Contributions of recipes, photos, fixes and features are all welcome.

## Getting set up

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # unit + data-integrity tests
npm run build    # type-check + production build
```

Requires Node.js 20.19 or newer (`.nvmrc` pins the version CI uses).

## Before opening a pull request

1. `npm test` and `npm run build` both pass. CI runs the same commands on every push and pull request.
2. Keep changes focused: one feature or fix per pull request.
3. Describe what changed and how you checked it, ideally with a screenshot for UI changes.

## Adding or editing a recipe

- Recipes live in `src/data/recipes.ts`. Amounts are always **grams** (`{ item: 'flour-ap', g: 250 }`), and `item` must exist in `src/data/ingredients.ts`.
- Write temperatures and sizes as tokens so they render in the baker's units: `{{oven:180}}`, `{{temp:43}}`, `{{len:20}}`.
- Method text must be **your own words**. Don't paste instructions from books or websites.
- Add "Look for" cues and photos for the steps in `src/data/visuals.ts` (matched by step title).

The data-integrity test catches unknown ingredients, broken step references, bad tokens and missing photos.

## Adding photos

- Only use photos you took yourself or ones with an open licence (CC0, public domain, CC BY, CC BY-SA). Record the author, licence and source in `src/data/photos.ts`.
- Save two WebP files in `public/images/`: `name.webp` at 1200×900 and `name-sm.webp` at 480×360.
- Attach a photo to a step only if it genuinely shows that step.

## Code style

TypeScript strict mode, React function components, Tailwind utility classes with the design tokens in `src/index.css`, 2-space indentation (see `.editorconfig`). Keep components accessible: real buttons and labels, visible focus, alt text on images.

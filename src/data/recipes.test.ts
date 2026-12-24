// Data integrity checks for the built-in recipe set.
import { describe, expect, it } from 'vitest';
import { CAKE_KINDS, cakeKindOf, classOf, searchWords } from './meta';
import { RECIPES, ingredientId } from './recipes';
import { INGREDIENTS } from './ingredients';
import { getPan } from './pans';
import { PHOTOS } from './photos';
import { VISUALS } from './visuals';
import { VIDEOS } from './videos';
import { RW_RECIPE_VIDEOS, STEP_VIDEOS } from './videoGuide';
import { ovenStepIndex } from '../lib/phases';

describe('recipe dataset', () => {
  it('has unique recipe ids', () => {
    const ids = RECIPES.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('puts every recipe in exactly one class, and every cake in one kind', () => {
    const counts = { cakes: 0, biscuits: 0, breads: 0, snacks: 0 };
    for (const r of RECIPES) {
      counts[classOf(r)]++;
      expect(Boolean(cakeKindOf(r)), r.id).toBe(classOf(r) === 'cakes');
    }
    expect(counts).toEqual({ cakes: 37, biscuits: 12, breads: 19, snacks: 18 });
    for (const k of CAKE_KINDS) expect(RECIPES.some((r) => cakeKindOf(r) === k.id), k.id).toBe(true);
  });

  it('search words belong to real recipes', () => {
    for (const [id, word] of [['doughnuts', 'beignet'], ['boulettes', 'bullet'], ['chapati', 'capati']]) {
      expect(searchWords(RECIPES.find((r) => r.id === id)!)).toContain(word);
    }
  });

  it('visual guide refers only to real recipes and step titles', () => {
    for (const [id, v] of Object.entries(VISUALS)) {
      const recipe = RECIPES.find((r) => r.id === id);
      expect(recipe, `visuals for unknown recipe ${id}`).toBeDefined();
      const titles = recipe!.steps.map((s) => s.title);
      for (const title of Object.keys(v.steps)) expect(titles, `${id}: unknown step "${title}"`).toContain(title);
    }
  });

  it('video guide refers only to real recipes, step titles and videos', () => {
    for (const [id, steps] of Object.entries(STEP_VIDEOS)) {
      const recipe = RECIPES.find((r) => r.id === id);
      expect(recipe, `step videos for unknown recipe ${id}`).toBeDefined();
      const titles = recipe!.steps.map((s) => s.title);
      for (const [title, video] of Object.entries(steps)) {
        expect(titles, `${id}: unknown step "${title}"`).toContain(title);
        expect(VIDEOS[video], `${id}: unknown video ${video}`).toBeDefined();
      }
    }
  });

  it('every ingredient has a Kinyarwanda name', () => {
    for (const [key, info] of Object.entries(INGREDIENTS)) expect(info.rw, `${key} has no Kinyarwanda name`).toBeTruthy();
  });

  it('Kinyarwanda videos exist and are marked as Kinyarwanda', () => {
    for (const [recipeId, videoId] of Object.entries(RW_RECIPE_VIDEOS)) {
      expect(RECIPES.some((r) => r.id === recipeId), `unknown recipe ${recipeId}`).toBe(true);
      expect(VIDEOS[videoId]?.lang, `${videoId} missing or not Kinyarwanda`).toBe('rw');
    }
  });

  it('says how each recipe is cooked: a real oven temperature, hot oil, or a pan', () => {
    for (const r of RECIPES) {
      if (!r.cook) expect(r.ovenC, `${r.id} needs an oven temperature`).toBeGreaterThanOrEqual(90);
      else expect(r.ovenC, `${r.id} is not baked`).toBe(0);
      if (r.cook === 'fry') {
        expect(r.oilC, `${r.id} needs an oil temperature`).toBeGreaterThanOrEqual(150);
        expect(r.oilC).toBeLessThanOrEqual(190);
        // Deep-frying must always carry the hot-oil safety tip.
        expect(r.steps.some((s) => /Never use water/.test(s.tip ?? '')), `${r.id} has no oil safety tip`).toBe(true);
      } else expect(r.oilC, r.id).toBeUndefined();
    }
  });

  it('every recipe has a clear main cooking step', () => {
    for (const recipe of RECIPES) {
      const i = ovenStepIndex(recipe);
      expect(i, `${recipe.id} has no bake step`).toBeGreaterThanOrEqual(0);
      expect(recipe.steps[i].timers?.some((t) => t.kind === 'bake')).toBe(true);
    }
    // The cheesecake's main bake is the long one, not the 10-minute crust bake.
    const ny = RECIPES.find((r) => r.id === 'new-york-cheesecake')!;
    expect(ny.steps[ovenStepIndex(ny)].title).toBe('Bake low and slow');
  });

  it('every recipe has a walkthrough video with a valid YouTube id', () => {
    for (const recipe of RECIPES) {
      expect(recipe.video, `${recipe.id} has no video`).toBeDefined();
      expect(VIDEOS[recipe.video!].youtubeId).toMatch(/^[\w-]{11}$/);
    }
  });

  it.each(RECIPES.map((r) => [r.id, r] as const))('%s is internally consistent', (_id, recipe) => {
    expect(getPan(recipe.pan.id), `pan ${recipe.pan.id}`).toBeDefined();
    if (recipe.photo) expect(PHOTOS[recipe.photo], `photo ${recipe.photo}`).toBeDefined();
    for (const step of recipe.steps) {
      if (step.photo) expect(PHOTOS[step.photo], `step photo ${step.photo}`).toBeDefined();
    }
    expect(recipe.steps.length).toBeGreaterThan(2);

    const ids = recipe.groups.flatMap((g) => g.items.map(ingredientId));
    expect(new Set(ids).size, 'ingredient ids must be unique').toBe(ids.length);

    for (const group of recipe.groups) {
      for (const ing of group.items) {
        expect(INGREDIENTS[ing.item], `unknown ingredient ${ing.item}`).toBeDefined();
        expect(ing.g).toBeGreaterThan(0);
      }
    }

    for (const step of recipe.steps) {
      for (const use of step.uses ?? []) {
        expect(ids, `step "${step.title}" uses unknown id ${use}`).toContain(use);
      }
      for (const timer of step.timers ?? []) expect(timer.minutes).toBeGreaterThan(0);
      // Only known tokens are allowed in step text.
      const tokens = step.text.match(/\{\{[^}]*\}\}/g) ?? [];
      for (const tok of tokens) expect(tok).toMatch(/^\{\{(oven|temp|len):\d+(\.\d+)?\}\}$/);
    }
  });
});

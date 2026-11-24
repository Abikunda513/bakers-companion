// Data integrity checks for the built-in recipe set.
import { describe, expect, it } from 'vitest';
import { RECIPES, ingredientId } from './recipes';
import { INGREDIENTS } from './ingredients';
import { getPan } from './pans';
import { PHOTOS } from './photos';
import { VISUALS } from './visuals';
import { VIDEOS } from './videos';
import { STEP_VIDEOS } from './videoGuide';

describe('recipe dataset', () => {
  it('has unique recipe ids', () => {
    const ids = RECIPES.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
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

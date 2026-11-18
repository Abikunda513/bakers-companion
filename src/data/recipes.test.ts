// Data integrity checks for the built-in recipe set.
import { describe, expect, it } from 'vitest';
import { RECIPES, ingredientId } from './recipes';
import { INGREDIENTS } from './ingredients';
import { getPan } from './pans';

describe('recipe dataset', () => {
  it('has unique recipe ids', () => {
    const ids = RECIPES.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(RECIPES.map((r) => [r.id, r] as const))('%s is internally consistent', (_id, recipe) => {
    expect(getPan(recipe.pan.id), `pan ${recipe.pan.id}`).toBeDefined();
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

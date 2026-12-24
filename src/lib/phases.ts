import type { CookMethod, Recipe } from '../types';

type Method = CookMethod | 'oven';

/** Wording for the main cooking step, by cooking method (English; translated in the UI). */
export const COOK_WORDS: Record<Method, { into: string; before: string; after: string; until: string; next: string; now: string; done: string }> = {
  oven: {
    into: 'Into the oven',
    before: 'Before the oven: {n} steps',
    after: 'After the oven',
    until: '{n} steps until the oven',
    next: 'Next: into the oven',
    now: 'In the oven now',
    done: 'Out of the oven',
  },
  fry: {
    into: 'Into the hot oil',
    before: 'Before frying: {n} steps',
    after: 'After frying',
    until: '{n} steps until frying',
    next: 'Next: frying',
    now: 'Frying now',
    done: 'Frying is done',
  },
  pan: {
    into: 'Into the hot pan',
    before: 'Before the pan: {n} steps',
    after: 'After the pan',
    until: '{n} steps until the pan',
    next: 'Next: cook in the pan',
    now: 'In the pan now',
    done: 'Out of the pan',
  },
};

export const cookWords = (recipe: Pick<Recipe, 'cook'>) => COOK_WORDS[recipe.cook ?? 'oven'];

/**
 * Index of the main cooking step (into the oven, oil or pan): the step with the
 * longest "bake" timer (so a short crust bake isn't mistaken for the main
 * bake). -1 if the recipe has no bake step.
 */
export function ovenStepIndex(recipe: Recipe): number {
  let best = -1;
  let bestMinutes = 0;
  recipe.steps.forEach((s, i) => {
    const minutes = (s.timers ?? []).filter((t) => t.kind === 'bake').reduce((a, t) => a + t.minutes, 0);
    if (minutes > bestMinutes) {
      best = i;
      bestMinutes = minutes;
    }
  });
  return best;
}

export type Phase = 'before' | 'oven' | 'after';

export function stepPhase(recipe: Recipe, index: number): Phase {
  const oven = ovenStepIndex(recipe);
  if (oven < 0 || index < oven) return 'before';
  return index === oven ? 'oven' : 'after';
}

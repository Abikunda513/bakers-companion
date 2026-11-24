import type { Recipe } from '../types';

/**
 * Index of the step where the bake goes into the oven: the step with the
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

// Recipe scaling: by a simple multiplier, or by switching pans (the scaling
// bakers actually need: an 8″ → 9″ round needs ~1.27× the batter).

import { getPan } from '../data/pans';
import type { PanRef, Recipe } from '../types';

export type Scale = { mode: 'factor'; factor: number } | { mode: 'pan'; panId: string; count: number };

export const DEFAULT_SCALE: Scale = { mode: 'factor', factor: 1 };

/** Ratio of batter needed going from one pan setup to another. */
export function panFactor(from: PanRef, to: PanRef): number {
  const a = getPan(from.id);
  const b = getPan(to.id);
  if (!a || !b || from.count <= 0 || to.count <= 0 || a.ml <= 0 || b.ml <= 0) return 1;
  return (b.ml * to.count) / (a.ml * from.count);
}

export function resolveFactor(recipe: Recipe, scale: Scale | undefined): number {
  if (!scale) return 1;
  if (scale.mode === 'factor') return scale.factor > 0 ? scale.factor : 1;
  return panFactor(recipe.pan, { id: scale.panId, count: scale.count });
}

/** Scale a gram amount, rounded sensibly (0.1 g below 10 g, else whole grams). */
export function scaleGrams(g: number, factor: number): number {
  const v = g * factor;
  return v < 10 ? Math.round(v * 10) / 10 : Math.round(v);
}

export function scaledServings(servings: number, factor: number): number {
  return Math.max(1, Math.round(servings * factor));
}

export function formatFactor(f: number): string {
  return String(Number(f.toFixed(2)));
}

/** Advice on bake time when the batter or pan changes, or undefined if nothing changed. */
export function bakeTimeNote(recipe: Recipe, scale: Scale | undefined): string | undefined {
  if (!scale) return undefined;
  if (scale.mode === 'factor') {
    if (Math.abs(scale.factor - 1) < 0.01) return undefined;
    return scale.factor > 1
      ? 'More batter needs more or bigger pans. Use pans in proportion, or bake times will run longer than written. Check early and often.'
      : 'Less batter in the same pan makes a thinner cake that bakes faster. Use a smaller pan, or start checking about a third earlier.';
  }
  const samePan = scale.panId === recipe.pan.id;
  if (samePan && scale.count === recipe.pan.count) return undefined;
  if (samePan) return 'Same pans, just more or fewer of them. Bake time stays about the same.';
  const from = getPan(recipe.pan.id);
  const to = getPan(scale.panId);
  if (from && to && from.shape !== to.shape) {
    return 'Different pan shape: batter depth changes, so bake time will too. Start checking 10 minutes early and test with a skewer.';
  }
  return 'Bake times are written for the original pan. Bigger or deeper pans take longer, so test with a skewer from the original time.';
}

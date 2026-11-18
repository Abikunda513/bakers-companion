import { useStore } from '../store/useStore';
import type { Recipe } from '../types';
import { DEFAULT_SCALE, resolveFactor } from './scale';

/** The user's chosen scale for a recipe and the resulting multiplier. */
export function useRecipeScale(recipe: Recipe) {
  const stored = useStore((s) => s.scales[recipe.id]);
  const scale = stored ?? DEFAULT_SCALE;
  return { scale, factor: resolveFactor(recipe, stored) };
}

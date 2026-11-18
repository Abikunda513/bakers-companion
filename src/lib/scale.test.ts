import { describe, expect, it } from 'vitest';
import { bakeTimeNote, panFactor, resolveFactor, scaleGrams, scaledServings } from './scale';
import { getRecipe } from '../data/recipes';

describe('panFactor', () => {
  it('scales 8″ round to 9″ round by area (~1.27×)', () => {
    expect(panFactor({ id: 'round-20', count: 1 }, { id: 'round-23', count: 1 })).toBeCloseTo(81 / 64, 5);
  });
  it('accounts for the number of pans', () => {
    expect(panFactor({ id: 'round-20', count: 2 }, { id: 'round-20', count: 3 })).toBeCloseTo(1.5, 5);
  });
  it('returns 1 for unknown pans', () => {
    expect(panFactor({ id: 'nope', count: 1 }, { id: 'round-20', count: 1 })).toBe(1);
  });
});

describe('resolveFactor', () => {
  const recipe = getRecipe('victoria-sponge')!;
  it('defaults to 1', () => expect(resolveFactor(recipe, undefined)).toBe(1));
  it('uses a multiplier', () => expect(resolveFactor(recipe, { mode: 'factor', factor: 1.5 })).toBe(1.5));
  it('uses a pan change', () =>
    expect(resolveFactor(recipe, { mode: 'pan', panId: 'round-23', count: 2 })).toBeCloseTo(1.2656, 3));
});

describe('rounding', () => {
  it('keeps 0.1 g precision below 10 g', () => {
    expect(scaleGrams(8, 1.27)).toBe(10);
    expect(scaleGrams(4, 1.27)).toBe(5.1);
    expect(scaleGrams(200, 1.27)).toBe(254);
  });
  it('rounds servings', () => {
    expect(scaledServings(10, 0.5)).toBe(5);
    expect(scaledServings(1, 0.1)).toBe(1);
  });
});

describe('bakeTimeNote', () => {
  const recipe = getRecipe('victoria-sponge')!;
  it('is silent when nothing changed', () => {
    expect(bakeTimeNote(recipe, { mode: 'factor', factor: 1 })).toBeUndefined();
    expect(bakeTimeNote(recipe, { mode: 'pan', panId: 'round-20', count: 2 })).toBeUndefined();
  });
  it('warns about a different pan shape', () => {
    expect(bakeTimeNote(recipe, { mode: 'pan', panId: 'loaf-23x13', count: 1 })).toMatch(/shape/);
  });
});

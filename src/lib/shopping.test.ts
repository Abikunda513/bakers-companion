import { describe, expect, it } from 'vitest';
import { buildShoppingList } from './shopping';
import { getRecipe } from '../data/recipes';
import { renderTokens } from './text';
import { formatClock, formatMinutes } from './time';

const find = (list: ReturnType<typeof buildShoppingList>, key: string) => list.find((i) => i.key === key);

describe('buildShoppingList', () => {
  it('merges yolks and whites from the same recipe into whole eggs', () => {
    const chiffon = getRecipe('lemon-chiffon')!; // 7 yolks + 7 whites
    const list = buildShoppingList([{ recipe: chiffon, factor: 1 }]);
    expect(find(list, 'egg')?.count).toBe(7);
    expect(find(list, 'egg-yolk')).toBeUndefined();
    // zest (2 lemons) and juice (1.3 lemons) share lemons → 2
    expect(find(list, 'lemon')?.count).toBe(2);
    // tap water is never on a shopping list
    expect(find(list, 'water')).toBeUndefined();
  });

  it('adds whole eggs and extra yolks', () => {
    const ny = getRecipe('new-york-cheesecake')!; // 4 eggs + 1 yolk
    expect(find(buildShoppingList([{ recipe: ny, factor: 1 }]), 'egg')?.count).toBe(5);
  });

  it('sums the same ingredient across groups and recipes, scaled', () => {
    const vs = getRecipe('victoria-sponge')!; // butter 200 + 100
    const pound = getRecipe('butter-pound-cake')!; // butter 225
    const list = buildShoppingList([
      { recipe: vs, factor: 1 },
      { recipe: pound, factor: 2 },
    ]);
    expect(find(list, 'butter')?.g).toBe(300 + 450);
    expect(find(list, 'egg')?.count).toBe(4 + 8);
  });

  it('rounds counted items up', () => {
    const vs = getRecipe('victoria-sponge')!;
    expect(find(buildShoppingList([{ recipe: vs, factor: 0.6 }]), 'egg')?.count).toBe(3); // 2.4 eggs
  });
});

describe('renderTokens', () => {
  it('renders temperatures and lengths in the chosen units', () => {
    const t = 'Heat to {{oven:180}}, warm to {{temp:43}}, use a {{len:20}} pan.';
    expect(renderTokens(t, { temp: 'C', length: 'cm' })).toBe('Heat to 180°C, warm to 43°C, use a 20 cm pan.');
    expect(renderTokens(t, { temp: 'F', length: 'in' })).toBe('Heat to 350°F, warm to 109°F, use a 8″ pan.');
  });
});

describe('time formatting', () => {
  it('formats minutes', () => {
    expect(formatMinutes(45)).toBe('45 min');
    expect(formatMinutes(90)).toBe('1 h 30 min');
    expect(formatMinutes(600)).toBe('10 h');
  });
  it('formats clocks, rounding up', () => {
    expect(formatClock(65_000)).toBe('1:05');
    expect(formatClock(64_100)).toBe('1:05');
    expect(formatClock(3_723_000)).toBe('1:02:03');
    expect(formatClock(-5)).toBe('0:00');
  });
});

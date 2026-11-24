import { describe, expect, it } from 'vitest';
import {
  allMeasures,
  formatAmount,
  formatCount,
  formatLen,
  formatOunces,
  formatTemp,
  formatVolume,
  gasMark,
  ovenF,
  toFraction,
  toGrams,
} from './units';

describe('toFraction', () => {
  it('formats common fractions', () => {
    expect(toFraction(0.5)).toBe('½');
    expect(toFraction(1.25)).toBe('1¼');
    expect(toFraction(2)).toBe('2');
    expect(toFraction(0.97)).toBe('1');
    expect(toFraction(0.125)).toBe('⅛');
  });
});

describe('formatVolume', () => {
  it('uses cups for larger amounts', () => {
    expect(formatVolume(1)).toBe('1 cup');
    expect(formatVolume(2)).toBe('2 cups');
    expect(formatVolume(1.5)).toBe('1½ cups');
    expect(formatVolume(1 / 3)).toBe('⅓ cup');
  });
  it('adds a tablespoon remainder for precision', () => {
    // 200 g AP flour = 1.667 cups → 1⅔ cups
    expect(formatVolume(200 / 120)).toBe('1⅔ cups');
    // 0.9 cup = ¾ cup + 2.4 tbsp → ¾ cup + 2 tbsp
    expect(formatVolume(0.9)).toBe('¾ cup + 2 tbsp');
  });
  it('falls back to tbsp and tsp', () => {
    expect(formatVolume(2 / 16)).toBe('2 tbsp');
    expect(formatVolume(1 / 48)).toBe('1 tsp');
    expect(formatVolume(0.5 / 48)).toBe('½ tsp');
    expect(formatVolume(0.0001)).toBe('pinch');
  });
});

describe('formatAmount', () => {
  it('shows grams with a volume hint in grams mode', () => {
    expect(formatAmount('flour-ap', 240, 'grams')).toEqual({ main: '240 g', sub: '2 cups' });
  });
  it('shows cups with grams underneath in cups mode', () => {
    expect(formatAmount('sugar', 200, 'cups')).toEqual({ main: '1 cup', sub: '200 g' });
  });
  it('shows spoons for leaveners in ounces mode', () => {
    expect(formatAmount('baking-powder', 8, 'ounces').main).toBe('2 tsp');
  });
  it('counts eggs', () => {
    expect(formatAmount('egg', 200, 'grams').main).toBe('4 large eggs');
    expect(formatAmount('egg', 50, 'grams').main).toBe('1 large egg');
    const half = formatAmount('egg', 125, 'grams');
    expect(half.main).toBe('2½ large eggs');
    expect(half.sub).toContain('use half');
  });
  it('adds a stick hint for butter', () => {
    expect(formatAmount('butter', 226, 'cups')).toEqual({ main: '1 cup', sub: '226 g · ≈ 2 sticks' });
    expect(formatAmount('butter', 127, 'grams').sub).toBe('½ cup + 1 tbsp · ≈ 1 stick');
  });
});

describe('kitchen measures (cups & spoons)', () => {
  it('uses cups for bigger amounts and spoons for small ones', () => {
    expect(formatAmount('flour-ap', 240, 'cups').main).toBe('2 cups');
    expect(formatAmount('baking-powder', 8, 'cups').main).toBe('2 tsp');
    expect(formatAmount('baking-powder', 12, 'cups').main).toBe('1 tbsp');
    expect(formatAmount('salt', 3, 'cups').main).toBe('½ tsp');
    expect(formatAmount('milk', 30, 'cups').main).toBe('2 tbsp');
    expect(formatAmount('egg', 100, 'cups').main).toBe('2 large eggs');
  });
  it('adds teaspoons to tablespoons instead of rounding them away', () => {
    // 4 tsp = 1 tbsp + 1 tsp
    expect(formatVolume(4 / 48)).toBe('1 tbsp + 1 tsp');
    expect(formatVolume(1.5 / 16)).toBe('1½ tbsp');
  });
  it('counts cream cheese blocks rather than cups', () => {
    expect(formatAmount('cream-cheese', 904, 'cups').main).toBe('4 8-oz blocks');
  });
  it('shows grams small underneath', () => {
    expect(formatAmount('sugar', 200, 'cups').sub).toBe('200 g');
  });
});

describe('Kinyarwanda units', () => {
  it('puts the unit word first', () => {
    expect(formatVolume(2, 'rw')).toBe('ibikombe 2');
    expect(formatVolume(0.5, 'rw')).toBe('igikombe ½');
    expect(formatVolume(1 / 48, 'rw')).toBe('ikiyiko gito 1');
    expect(formatVolume(2 / 16, 'rw')).toBe('ibiyiko binini 2');
  });
  it('counts eggs in Kinyarwanda', () => {
    expect(formatAmount('egg', 200, 'cups', 'rw').main).toBe('amagi 4');
    expect(formatAmount('egg', 50, 'cups', 'rw').main).toBe('igi 1');
  });
});

describe('allMeasures', () => {
  it('shows a spoon-sized amount in every unit with a tsp = tbsp equivalence', () => {
    const m = allMeasures('baking-powder', 8); // 2 tsp
    expect(m.grams).toBe('8 g');
    expect(m.tsp).toBe('2 tsp');
    expect(m.tbsp).toBe('⅔ tbsp');
    expect(m.equivalence).toBe('2 tsp = ⅔ tbsp');
    expect(m.cups).toBeUndefined();
    expect(m.spoons?.tsp).toBeCloseTo(2, 5);
  });
  it('converts 1½ tsp to ½ tbsp', () => {
    expect(allMeasures('salt', 9).equivalence).toBe('1½ tsp = ½ tbsp');
  });
  it('shows cups, tbsp and tsp for a cup-sized amount, without spoon pictures', () => {
    const m = allMeasures('sugar', 200);
    expect(m).toMatchObject({ grams: '200 g', cups: '1 cup', tbsp: '16 tbsp', tsp: '48 tsp' });
    expect(m.spoons).toBeUndefined();
  });
  it('drops tiny-unit counts for big amounts', () => {
    const m = allMeasures('flour-ap', 600); // 5 cups
    expect(m.cups).toBe('5 cups');
    expect(m.tsp).toBeUndefined();
    expect(m.tbsp).toBeUndefined();
  });
  it('counts eggs and gives butter sticks', () => {
    expect(allMeasures('egg', 200).count).toBe('4 large eggs');
    expect(allMeasures('butter', 226).count).toBe('≈ 2 sticks');
  });
});

describe('temperature', () => {
  it('snaps oven temperatures to dial values', () => {
    expect(ovenF(175)).toBe(350);
    expect(ovenF(180)).toBe(350);
    expect(ovenF(160)).toBe(325);
    expect(ovenF(165)).toBe(325);
    expect(ovenF(190)).toBe(375);
    expect(ovenF(220)).toBe(425);
    expect(ovenF(170)).toBe(340);
  });
  it('formats exact non-oven temperatures', () => {
    expect(formatTemp(43, 'F')).toBe('109°F');
    expect(formatTemp(43, 'C')).toBe('43°C');
    expect(formatTemp(180, 'F', true)).toBe('350°F');
  });
  it('gives gas marks', () => {
    expect(gasMark(180)).toBe('4');
    expect(gasMark(220)).toBe('7');
    expect(gasMark(50)).toBeUndefined();
  });
});

describe('misc', () => {
  it('formats lengths', () => {
    expect(formatLen(20, 'in')).toBe('8″');
    expect(formatLen(23, 'in')).toBe('9″');
    expect(formatLen(20, 'cm')).toBe('20 cm');
  });
  it('formats ounces and pounds', () => {
    expect(formatOunces(453.59237)).toBe('1 lb');
    expect(formatOunces(100)).toBe('3.5 oz');
  });
  it('formats counts', () => {
    expect(formatCount(3.04)).toBe('3');
    expect(formatCount(2.6)).toBe('2½');
  });
  it('converts to grams', () => {
    expect(toGrams(1, 'cup', 120)).toBe(120);
    expect(toGrams(1, 'tsp', 192)).toBe(4);
    expect(toGrams(2, 'kg', 0)).toBe(2000);
  });
});

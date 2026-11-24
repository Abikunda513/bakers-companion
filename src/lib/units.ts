// Unit conversion and formatting.
//
// Internally everything is grams / °C / cm. These helpers turn those into
// friendly kitchen text: "1 cup + 2 tbsp", "½ tsp", "4 large eggs", "350°F".

import { INGREDIENTS } from '../data/ingredients';

export type Measure = 'grams' | 'cups' | 'ounces';
export type TempUnit = 'C' | 'F';
export type LenUnit = 'cm' | 'in';

export const G_PER_OZ = 28.349523125;
export const G_PER_LB = 453.59237;
export const ML_PER_CUP = 236.5882365;
export const TBSP_PER_CUP = 16;
export const TSP_PER_CUP = 48;
export const CM_PER_IN = 2.54;

type Frac = readonly [value: number, glyph: string];
const CUP_FRACTIONS: readonly Frac[] = [
  [0, ''],
  [1 / 4, '¼'],
  [1 / 3, '⅓'],
  [1 / 2, '½'],
  [2 / 3, '⅔'],
  [3 / 4, '¾'],
];
const SPOON_FRACTIONS: readonly Frac[] = [
  [0, ''],
  [1 / 8, '⅛'],
  [1 / 4, '¼'],
  [1 / 2, '½'],
  [3 / 4, '¾'],
];
const HALVES: readonly Frac[] = [
  [0, ''],
  [1 / 2, '½'],
];

/** Number → "1½", "¾", "2" using the nearest fraction from `table`. */
export function toFraction(x: number, table: readonly Frac[] = SPOON_FRACTIONS): string {
  let whole = Math.floor(x);
  const frac = x - whole;
  let best: Frac = table[0];
  let bestDiff = Infinity;
  for (const entry of [...table, [1, ''] as Frac]) {
    const diff = Math.abs(frac - entry[0]);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = entry;
    }
  }
  if (best[0] === 1) {
    whole += 1;
    best = table[0];
  }
  const text = `${whole || ''}${best[1]}`;
  return text || '0';
}

/** Trim a number to `digits` decimals without trailing zeros. */
export function trimNumber(n: number, digits = 1): string {
  return String(Number(n.toFixed(digits)));
}

/** App language: English or Kinyarwanda. */
export type Lang = 'en' | 'rw';

type Unit = 'cup' | 'tbsp' | 'tsp';
const UNIT_WORDS: Record<Lang, Record<Unit, [one: string, many: string]>> = {
  en: { cup: ['cup', 'cups'], tbsp: ['tbsp', 'tbsp'], tsp: ['tsp', 'tsp'] },
  // igikombe = cup; ikiyiko kinini = big spoon (tablespoon); ikiyiko gito = small spoon (teaspoon)
  rw: {
    cup: ['igikombe', 'ibikombe'],
    tbsp: ['ikiyiko kinini', 'ibiyiko binini'],
    tsp: ['ikiyiko gito', 'ibiyiko bito'],
  },
};

/** "2 cups" in English, "ibikombe 2" in Kinyarwanda (the noun comes first). */
function unitText(num: string, value: number, unit: Unit, lang: Lang): string {
  const [one, many] = UNIT_WORDS[lang][unit];
  const word = value > 1 ? many : one;
  return lang === 'rw' ? `${word} ${num}` : `${num} ${word}`;
}

export const PINCH: Record<Lang, string> = { en: 'pinch', rw: 'akantu gato' };

/**
 * Format a US-cup volume as you'd measure it in a kitchen: cups (with a
 * tablespoon remainder) down to ¼ cup, then tablespoons (with a teaspoon
 * remainder), then teaspoons.
 */
export function formatVolume(cups: number, lang: Lang = 'en'): string {
  if (cups <= 0) return '0';
  if (cups >= 0.22) {
    const tol = 1 / 32;
    const whole = Math.floor(cups + tol);
    const frac = cups - whole;
    let base: Frac = CUP_FRACTIONS[0];
    for (const f of CUP_FRACTIONS) if (f[0] <= frac + tol) base = f;
    const remTbsp = Math.max(0, Math.round((frac - base[0]) * TBSP_PER_CUP));
    const cupText = `${whole || ''}${base[1]}` || '0';
    const cupPart = unitText(cupText, whole + base[0], 'cup', lang);
    return remTbsp ? `${cupPart} + ${unitText(String(remTbsp), remTbsp, 'tbsp', lang)}` : cupPart;
  }
  const tbsp = cups * TBSP_PER_CUP;
  if (tbsp >= 1) {
    // Whole tablespoons, a clean half, or tablespoons plus teaspoons.
    const half = Math.round(tbsp * 2) / 2;
    if (Math.abs(tbsp - half) < 0.06) return unitText(toFraction(half, HALVES), half, 'tbsp', lang);
    const whole = Math.floor(tbsp);
    const remTsp = (tbsp - whole) * 3;
    const remText = toFraction(remTsp);
    if (remText === '0') return unitText(String(whole), whole, 'tbsp', lang);
    if (remText === '3') return unitText(String(whole + 1), whole + 1, 'tbsp', lang);
    return `${unitText(String(whole), whole, 'tbsp', lang)} + ${unitText(remText, remTsp, 'tsp', lang)}`;
  }
  const tsp = cups * TSP_PER_CUP;
  if (tsp < 1 / 16) return PINCH[lang];
  return unitText(toFraction(tsp), tsp, 'tsp', lang);
}

export function formatGrams(g: number): string {
  if (g < 10) return `${trimNumber(g, 1)} g`;
  return `${Math.round(g).toLocaleString('en-US')} g`;
}

export function formatOunces(g: number): string {
  const oz = g / G_PER_OZ;
  if (oz >= 16) {
    const lb = Math.floor(oz / 16);
    const rest = oz - lb * 16;
    return rest >= 0.05 ? `${lb} lb ${trimNumber(rest, 1)} oz` : `${lb} lb`;
  }
  return `${trimNumber(oz, oz < 1 ? 2 : 1)} oz`;
}

/** Counts like eggs, to the nearest half: "2", "2½". */
export function formatCount(n: number): string {
  if (n > 0 && n < 0.375) return '¼';
  return toFraction(Math.round(n * 2) / 2, HALVES);
}

/** Singular/plural label matching the *displayed* (rounded) count. */
function countLabel(n: number, each: { label: string; plural: string }): string {
  return Math.round(n * 2) / 2 > 1 ? each.plural : each.label;
}

/** "4 large eggs" in English, "amagi 4" in Kinyarwanda. */
function countText(n: number, each: { label: string; plural: string; rw?: [string, string] }, lang: Lang): string {
  const num = formatCount(n);
  if (lang === 'rw' && each.rw) return `${Math.round(n * 2) / 2 > 1 ? each.rw[1] : each.rw[0]} ${num}`;
  return `${num} ${countLabel(n, each)}`;
}

export interface AmountText {
  main: string;
  sub?: string;
}

const HALF_EGG: Record<Lang, string> = {
  en: 'beat the last one and use half',
  rw: 'kubita irya nyuma ukoreshe igice',
};

/**
 * Format an ingredient amount (grams) for the chosen measuring system.
 * "cups" mode is the kitchen view: cups for bigger amounts, tablespoons or
 * teaspoons for small ones, counts for eggs, with grams as a small note.
 */
export function formatAmount(item: string, g: number, measure: Measure, lang: Lang = 'en'): AmountText {
  const info = INGREDIENTS[item];
  const weight = measure === 'ounces' ? formatOunces(g) : formatGrams(g);
  if (!info) return { main: weight };

  // Eggs & co: the count is what you reach for.
  if (info.each?.primary) {
    const n = g / info.each.g;
    const half = Math.abs(n * 2 - Math.round(n * 2)) < 0.05 && Math.round(n * 2) % 2 === 1;
    const sub = half ? `${weight} · ${HALF_EGG[lang]}` : weight;
    return { main: countText(n, info.each, lang), sub };
  }

  const volume = info.gPerCup ? formatVolume(g / info.gPerCup, lang) : undefined;
  // Count hints ("≈ 2 sticks") only where the unit has a word in the chosen language.
  const hint =
    info.each && (lang === 'en' || info.each.rw) ? `≈ ${countText(g / info.each.g, info.each, lang)}` : undefined;

  let main: string;
  let sub: string | undefined;
  if (measure === 'grams') {
    main = formatGrams(g);
    sub = volume;
  } else if (measure === 'cups') {
    // Things bought in packs (cream cheese blocks, chocolate bars) read best as a count.
    if (info.each && info.countInKitchen) {
      return { main: countText(g / info.each.g, info.each, lang), sub: formatGrams(g) };
    }
    main = volume ?? formatOunces(g);
    sub = volume ? formatGrams(g) : undefined;
  } else if (info.spoons && volume) {
    // Nobody weighs 4 g of baking powder in ounces.
    main = volume;
    sub = formatGrams(g);
  } else {
    main = formatOunces(g);
    sub = volume;
  }
  const subText = [sub, hint].filter(Boolean).join(' · ');
  return { main, sub: subText || undefined };
}

// ───────────────────────────── Every unit at once

/** Tablespoon fractions include thirds, because 1 tsp = ⅓ tbsp. */
const TBSP_FRACTIONS: readonly Frac[] = [
  [0, ''],
  [1 / 4, '¼'],
  [1 / 3, '⅓'],
  [1 / 2, '½'],
  [2 / 3, '⅔'],
  [3 / 4, '¾'],
];

export interface MeasureSet {
  /** Kitchen scale, e.g. "200 g". */
  grams: string;
  ounces: string;
  /** e.g. "1 cup", "¾ cup + 2 tbsp". Only when the amount is at least ~¼ cup. */
  cups?: string;
  /** e.g. "⅔ tbsp", "16 tbsp". Up to 2 cups. */
  tbsp?: string;
  /** e.g. "2 tsp". Up to 1 cup (48 tsp). */
  tsp?: string;
  /** Natural count, e.g. "4 large eggs" or "≈ 2 sticks". */
  count?: string;
  /** For spoon-sized amounts: "2 tsp = ⅔ tbsp". */
  equivalence?: string;
  /** Exact spoon amounts for drawing spoons (only for spoon-sized amounts). */
  spoons?: { tbsp: number; tsp: number };
}

/** Rounded spoon count text using the given fraction table, or undefined when it rounds to zero. */
function spoonText(n: number, table: readonly Frac[]): string | undefined {
  const t = toFraction(n, table);
  return t === '0' ? undefined : t;
}

/**
 * Every way to measure an amount: scale (g), ounces, cups, tablespoons and
 * teaspoons, plus a tsp ↔ tbsp equivalence and spoon data for small amounts.
 */
export function allMeasures(item: string, g: number): MeasureSet {
  const info = INGREDIENTS[item];
  const set: MeasureSet = { grams: formatGrams(g), ounces: formatOunces(g) };
  if (info?.each) {
    const n = g / info.each.g;
    set.count = `${info.each.primary ? '' : '≈ '}${formatCount(n)} ${countLabel(n, info.each)}`;
  }
  if (!info?.gPerCup) return set;

  const cups = g / info.gPerCup;
  const tbsp = cups * TBSP_PER_CUP;
  const tsp = cups * TSP_PER_CUP;

  if (cups >= 0.22) set.cups = formatVolume(cups);
  if (tbsp <= 32) {
    const t = spoonText(tbsp, TBSP_FRACTIONS);
    if (t) set.tbsp = `${t} tbsp`;
  }
  if (tsp <= 48) {
    const t = tsp < 1 / 16 ? 'pinch' : spoonText(tsp, SPOON_FRACTIONS);
    if (t) set.tsp = t === 'pinch' ? 'pinch' : `${t} tsp`;
  }
  // Spoon-sized amounts (up to 4 tbsp): show how the teaspoons look as tablespoons.
  if (tsp >= 1 / 8 && tbsp <= 4) {
    set.spoons = { tbsp, tsp };
    if (set.tsp && set.tbsp && set.tsp !== 'pinch') set.equivalence = `${set.tsp} = ${set.tbsp}`;
  }
  return set;
}

// ───────────────────────────── Temperature

export const cToF = (c: number) => (c * 9) / 5 + 32;
export const fToC = (f: number) => ((f - 32) * 5) / 9;

/**
 * Oven temperatures in °F snap to the familiar dial values (325, 350, 375…)
 * when within 8°F, otherwise round to the nearest 5°F.
 */
export function ovenF(c: number): number {
  const f = cToF(c);
  const snapped = Math.round(f / 25) * 25;
  return Math.abs(snapped - f) <= 8 ? snapped : Math.round(f / 5) * 5;
}

export function formatTemp(c: number, unit: TempUnit, oven = false): string {
  if (unit === 'C') return `${Math.round(c)}°C`;
  return `${oven ? ovenF(c) : Math.round(cToF(c))}°F`;
}

const GAS_MARKS: readonly [c: number, mark: string][] = [
  [120, '½'],
  [140, '1'],
  [150, '2'],
  [165, '3'],
  [180, '4'],
  [190, '5'],
  [200, '6'],
  [220, '7'],
  [230, '8'],
  [240, '9'],
];

/** UK gas mark for an oven temperature in °C (nearest), or undefined if out of range. */
export function gasMark(c: number): string | undefined {
  if (c < 110 || c > 250) return undefined;
  let best = GAS_MARKS[0];
  for (const gm of GAS_MARKS) if (Math.abs(gm[0] - c) < Math.abs(best[0] - c)) best = gm;
  return best[1];
}

/** Fan/convection ovens run about 20°C hotter. */
export const FAN_OFFSET_C = 20;

// ───────────────────────────── Length

export function formatLen(cm: number, unit: LenUnit): string {
  if (unit === 'cm') return `${trimNumber(cm, 1)} cm`;
  const inches = cm / CM_PER_IN;
  return `${toFraction(Math.round(inches * 2) / 2, HALVES)}″`;
}

// ───────────────────────────── Free-form converter (Tools page)

export type ConvUnit = 'g' | 'kg' | 'oz' | 'lb' | 'cup' | 'tbsp' | 'tsp' | 'ml';
export const CONV_UNITS: { value: ConvUnit; label: string; volume: boolean }[] = [
  { value: 'g', label: 'grams', volume: false },
  { value: 'kg', label: 'kilograms', volume: false },
  { value: 'oz', label: 'ounces', volume: false },
  { value: 'lb', label: 'pounds', volume: false },
  { value: 'cup', label: 'cups', volume: true },
  { value: 'tbsp', label: 'tablespoons', volume: true },
  { value: 'tsp', label: 'teaspoons', volume: true },
  { value: 'ml', label: 'millilitres', volume: true },
];

/** Convert an amount in any unit to grams. Volume units need gPerCup. */
export function toGrams(amount: number, unit: ConvUnit, gPerCup: number): number {
  switch (unit) {
    case 'g':
      return amount;
    case 'kg':
      return amount * 1000;
    case 'oz':
      return amount * G_PER_OZ;
    case 'lb':
      return amount * G_PER_LB;
    case 'cup':
      return amount * gPerCup;
    case 'tbsp':
      return (amount * gPerCup) / TBSP_PER_CUP;
    case 'tsp':
      return (amount * gPerCup) / TSP_PER_CUP;
    case 'ml':
      return (amount * gPerCup) / ML_PER_CUP;
  }
}

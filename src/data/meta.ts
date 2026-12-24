import type { CakeType, Difficulty, Recipe, TimerKind } from '../types';

export const TYPE_BLURB: Record<CakeType, string> = {
  celebration: 'Wedding, birthday and ceremony cakes: tiered, filled and decorated to impress.',
  sponge: 'Light and airy, raised by well-beaten eggs and butter.',
  chiffon: 'Oil and whipped egg whites make it tall, soft and moist.',
  pound: 'Dense, buttery and fine-crumbed. Keeps for days.',
  layer: 'Stacked, filled and frosted cakes.',
  cheesecake: 'Rich, creamy baked custard on a crumb base.',
  'angel-food': 'Fat-free and cloud-light, made from egg whites.',
  snack: 'Easy everyday loaves and traybakes.',
  muffin: 'Quick to mix, baked in a muffin tin. Perfect for beginners.',
  bread: 'Yeasted loaves and rolls, plus quick breads with no waiting.',
  cookie: 'Crisp biscuits and chewy cookies, ready in under an hour.',
};

/** The three classes in the catalog. Every recipe belongs to exactly one. */
export type BakeClass = 'cakes' | 'biscuits' | 'breads';

export const CLASSES: { id: BakeClass; label: string; blurb: string; photo: string }[] = [
  { id: 'cakes', label: 'Cakes', blurb: 'Anniversary cakes, cupcakes, chocolate, vanilla and more.', photo: 'wedding-cake' },
  { id: 'biscuits', label: 'Biscuits', blurb: TYPE_BLURB.cookie, photo: 'shortbread' },
  { id: 'breads', label: 'Breads', blurb: TYPE_BLURB.bread, photo: 'white-sandwich-loaf' },
];

export const classOf = (r: Pick<Recipe, 'type'>): BakeClass =>
  r.type === 'bread' ? 'breads' : r.type === 'cookie' ? 'biscuits' : 'cakes';

/** Kinds of cake, in the order they are shown. */
export type CakeKind = 'celebration' | 'cupcakes' | 'chocolate' | 'vanilla' | 'fruit' | 'cheesecake';

export const CAKE_KINDS: { id: CakeKind; label: string; blurb: string }[] = [
  { id: 'celebration', label: 'Anniversary & celebration', blurb: 'For anniversaries, weddings, birthdays and ceremonies.' },
  { id: 'cupcakes', label: 'Cupcakes & muffins', blurb: TYPE_BLURB.muffin },
  { id: 'chocolate', label: 'Chocolate cakes', blurb: 'Dark, rich cakes made with cocoa.' },
  { id: 'vanilla', label: 'Vanilla & butter cakes', blurb: 'Soft, golden classics.' },
  { id: 'fruit', label: 'Fruit, lemon & carrot cakes', blurb: 'Fresh and moist, made with real fruit.' },
  { id: 'cheesecake', label: 'Cheesecakes', blurb: 'Rich and creamy.' },
];

const KIND_BY_ID: Record<string, CakeKind> = {
  'black-forest': 'chocolate',
  'chocolate-fudge-layer': 'chocolate',
  'red-velvet': 'chocolate',
  'lemon-chiffon': 'fruit',
  'lemon-drizzle': 'fruit',
  'carrot-cake': 'fruit',
  'banana-snack-cake': 'fruit',
};

/** The one kind a cake belongs to, or undefined for biscuits and breads. */
export function cakeKindOf(r: Pick<Recipe, 'id' | 'type'>): CakeKind | undefined {
  if (classOf(r) !== 'cakes') return undefined;
  if (r.type === 'muffin') return 'cupcakes';
  if (r.type === 'cheesecake') return 'cheesecake';
  return KIND_BY_ID[r.id] ?? (r.type === 'celebration' ? 'celebration' : 'vanilla');
}

/** Short label for a recipe card: the kind of cake, or the class. */
export function groupLabel(r: Pick<Recipe, 'id' | 'type'>): string {
  const kind = cakeKindOf(r);
  return kind ? CAKE_KINDS.find((k) => k.id === kind)!.label : CLASSES.find((c) => c.id === classOf(r))!.label;
}

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Challenging',
};

export const TIMER_KIND_LABEL: Record<TimerKind, string> = {
  bake: 'Bake',
  cool: 'Cool',
  mix: 'Mix',
  chill: 'Chill',
  other: 'Timer',
};

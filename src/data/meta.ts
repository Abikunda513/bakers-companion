import type { CakeType, Difficulty, TimerKind } from '../types';

export const TYPE_LABEL: Record<CakeType, string> = {
  celebration: 'Celebration',
  sponge: 'Sponge',
  chiffon: 'Chiffon',
  pound: 'Pound',
  layer: 'Layer',
  cheesecake: 'Cheesecake',
  'angel-food': 'Angel food',
  snack: 'Loaf & snack',
  muffin: 'Muffins & cupcakes',
  bread: 'Bread',
  cookie: 'Cookies & biscuits',
};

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

/** Top-level groups shown in the catalog. */
export type Category = 'celebration' | 'cakes' | 'muffins' | 'breads' | 'cookies';

export const CATEGORY_OF: Record<CakeType, Category> = {
  celebration: 'celebration',
  sponge: 'cakes',
  chiffon: 'cakes',
  pound: 'cakes',
  layer: 'cakes',
  cheesecake: 'cakes',
  'angel-food': 'cakes',
  snack: 'cakes',
  muffin: 'muffins',
  bread: 'breads',
  cookie: 'cookies',
};

export const CATEGORIES: { id: Category; label: string; blurb: string }[] = [
  { id: 'celebration', label: 'Celebration & ceremony', blurb: TYPE_BLURB.celebration },
  { id: 'cakes', label: 'Everyday cakes', blurb: 'Sponges, chiffons, pound cakes, layer cakes and cheesecakes.' },
  { id: 'muffins', label: 'Muffins & cupcakes', blurb: TYPE_BLURB.muffin },
  { id: 'breads', label: 'Breads', blurb: TYPE_BLURB.bread },
  { id: 'cookies', label: 'Cookies & biscuits', blurb: TYPE_BLURB.cookie },
];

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

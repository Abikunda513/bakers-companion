import type { CakeType, Difficulty, TimerKind } from '../types';

export const TYPE_LABEL: Record<CakeType, string> = {
  sponge: 'Sponge',
  chiffon: 'Chiffon',
  pound: 'Pound',
  layer: 'Layer',
  cheesecake: 'Cheesecake',
  'angel-food': 'Angel food',
  snack: 'Loaf & snack',
};

export const TYPE_BLURB: Record<CakeType, string> = {
  sponge: 'Light and airy, raised by well-beaten eggs and butter.',
  chiffon: 'Oil and whipped egg whites make it tall, soft and moist.',
  pound: 'Dense, buttery and fine-crumbed. Keeps for days.',
  layer: 'Stacked, filled and frosted celebration cakes.',
  cheesecake: 'Rich, creamy baked custard on a crumb base.',
  'angel-food': 'Fat-free and cloud-light, made from egg whites.',
  snack: 'Easy everyday loaves and traybakes.',
};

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

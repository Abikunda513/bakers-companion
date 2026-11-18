// Builds a combined, scaled shopping list from several recipes.
//
// Parts of a whole item are merged sensibly: 7 yolks + 7 whites from the
// same recipe means 7 eggs (not 14), and zest + juice share lemons.

import { AISLES, INGREDIENTS, type Aisle } from '../data/ingredients';
import type { Recipe } from '../types';

export interface ShoppingItem {
  key: string;
  name: string;
  aisle: Aisle;
  /** Total grams needed. */
  g: number;
  /** Whole units to buy (eggs, lemons) when the item is counted. */
  count?: number;
}

export function buildShoppingList(entries: { recipe: Recipe; factor: number }[]): ShoppingItem[] {
  const totals = new Map<string, { g: number; count: number }>();
  const add = (key: string, g: number, count: number) => {
    const t = totals.get(key) ?? { g: 0, count: 0 };
    t.g += g;
    t.count += count;
    totals.set(key, t);
  };

  for (const { recipe, factor } of entries) {
    // target item → (part item → count)
    const parts = new Map<string, Map<string, number>>();
    for (const group of recipe.groups) {
      for (const ing of group.items) {
        const info = INGREDIENTS[ing.item];
        if (info?.staple) continue;
        const g = ing.g * factor;
        if (info?.shopAs) {
          const m = parts.get(info.shopAs) ?? new Map<string, number>();
          const count = info.each ? g / info.each.g : 0;
          m.set(ing.item, (m.get(ing.item) ?? 0) + count);
          parts.set(info.shopAs, m);
          continue;
        }
        add(ing.item, g, info?.each?.primary ? g / info.each.g : 0);
      }
    }
    for (const [target, m] of parts) {
      const count = Math.max(...m.values());
      const each = INGREDIENTS[target]?.each?.g ?? 0;
      add(target, count * each, count);
    }
  }

  const items: ShoppingItem[] = [];
  for (const [key, t] of totals) {
    const info = INGREDIENTS[key];
    items.push({
      key,
      name: info?.name ?? key,
      aisle: info?.aisle ?? 'Pantry',
      g: t.g,
      // You can't buy half an egg; ignore tiny float noise when rounding up.
      count: t.count > 0 ? Math.max(1, Math.ceil(t.count - 0.05)) : undefined,
    });
  }
  return items.sort(
    (a, b) => AISLES.indexOf(a.aisle) - AISLES.indexOf(b.aisle) || a.name.localeCompare(b.name),
  );
}

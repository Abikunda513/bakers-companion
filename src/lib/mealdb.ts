// TheMealDB (https://www.themealdb.com) — a free, keyless recipe API.
// The public test key "1" is intended for development and education; see
// README for production use. Measurements are free text ("1 cup"), so these
// recipes are shown as-is and are not scaled.

export interface OnlineRecipe {
  id: string;
  name: string;
  thumb: string;
  category: string;
  area: string;
  instructions: string;
  ingredients: { name: string; measure: string }[];
  source?: string;
  youtube?: string;
}

const API = 'https://www.themealdb.com/api/json/v1/1';

type RawMeal = Record<string, string | null | undefined>;

function parseMeal(m: RawMeal): OnlineRecipe {
  const ingredients: OnlineRecipe['ingredients'] = [];
  for (let i = 1; i <= 20; i++) {
    const name = m[`strIngredient${i}`]?.trim();
    if (name) ingredients.push({ name, measure: m[`strMeasure${i}`]?.trim() ?? '' });
  }
  return {
    id: m.idMeal ?? '',
    name: m.strMeal ?? 'Untitled',
    thumb: m.strMealThumb ?? '',
    category: m.strCategory ?? '',
    area: m.strArea ?? '',
    instructions: m.strInstructions ?? '',
    ingredients,
    source: m.strSource || undefined,
    youtube: m.strYoutube || undefined,
  };
}

const cache = new Map<string, OnlineRecipe>();

/** All TheMealDB recipes with "cake" in the name. */
export async function searchCakes(signal?: AbortSignal): Promise<OnlineRecipe[]> {
  const res = await fetch(`${API}/search.php?s=cake`, { signal });
  if (!res.ok) throw new Error(`TheMealDB responded ${res.status}`);
  const json = (await res.json()) as { meals: RawMeal[] | null };
  // "cake" also matches pancakes, which aren't what we're here for.
  const list = (json.meals ?? []).map(parseMeal).filter((r) => !/pancake/i.test(r.name));
  list.forEach((r) => cache.set(r.id, r));
  return list;
}

export async function getOnlineRecipe(id: string, signal?: AbortSignal): Promise<OnlineRecipe | undefined> {
  const hit = cache.get(id);
  if (hit) return hit;
  const res = await fetch(`${API}/lookup.php?i=${encodeURIComponent(id)}`, { signal });
  if (!res.ok) throw new Error(`TheMealDB responded ${res.status}`);
  const json = (await res.json()) as { meals: RawMeal[] | null };
  const meal = json.meals?.[0];
  if (!meal) return undefined;
  const parsed = parseMeal(meal);
  cache.set(parsed.id, parsed);
  return parsed;
}

/** Split TheMealDB's instruction blob into readable steps. */
export function splitInstructions(text: string): string[] {
  return text
    .split(/\r?\n+/)
    .map((s) => s.replace(/^\s*(step\s*)?\d+[.):]?\s*/i, '').trim())
    .filter((s) => s.length > 2);
}

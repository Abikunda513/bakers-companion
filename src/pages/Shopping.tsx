import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { ClipboardCopy, Share2, ShoppingBasket, Trash, X } from 'lucide-react';
import { AISLES, INGREDIENTS, ingredientLabel } from '../data/ingredients';
import { useLang, useT } from '../i18n';
import { getRecipe } from '../data/recipes';
import { useStore } from '../store/useStore';
import { buildShoppingList, type ShoppingItem } from '../lib/shopping';
import { formatAmount, formatGrams, formatOunces, type Lang, type Measure } from '../lib/units';
import { formatFactor } from '../lib/scale';
import { UnitToggle } from '../components/UnitToggle';
import { Button, Card, CheckBox, EmptyState, IconButton, SectionTitle, cn } from '../components/ui';

function itemText(item: ShoppingItem, measure: Measure, lang: Lang): { main: string; sub?: string } {
  const each = INGREDIENTS[item.key]?.each;
  if (item.count && each?.primary) {
    const word = lang === 'rw' && each.rw ? each.rw[item.count === 1 ? 0 : 1] : item.count === 1 ? each.label : each.plural;
    return {
      main: lang === 'rw' && each.rw ? `${word} ${item.count}` : `${item.count} ${word}`,
      // Weight is useful for eggs (bakers weigh them), not for lemons.
      sub: item.key === 'egg' ? (measure === 'ounces' ? formatOunces(item.g) : formatGrams(item.g)) : undefined,
    };
  }
  return formatAmount(item.key, item.g, measure, lang);
}

export default function Shopping() {
  const t = useT();
  const lang = useLang();
  const shopping = useStore((s) => s.shopping);
  const pantry = useStore((s) => s.pantry);
  const bought = useStore((s) => s.bought);
  const measureSetting = useStore((s) => s.settings.measure);
  const { toggleBought, togglePantry, removeFromShopping, clearBought, clearShopping } = useStore.getState();
  const [copied, setCopied] = useState(false);

  const entries = useMemo(
    () =>
      shopping.flatMap((e) => {
        const recipe = getRecipe(e.recipeId);
        return recipe ? [{ recipe, factor: e.factor }] : [];
      }),
    [shopping],
  );
  const all = useMemo(
    () => buildShoppingList(entries).map((i) => ({ ...i, name: ingredientLabel(i.key, lang) })),
    [entries, lang],
  );
  // itemText is called with (item, measure); bind the language here.
  const measure = measureSetting;
  const text = (i: ShoppingItem) => itemText(i, measure, lang);
  const toBuy = all.filter((i) => !pantry[i.key]);
  const inPantry = all.filter((i) => pantry[i.key]);
  const remaining = toBuy.filter((i) => !bought[i.key]);

  if (!entries.length) {
    return (
      <div className="space-y-5">
        <h1 className="font-display text-3xl font-extrabold">{t('Shopping list')}</h1>
        <EmptyState icon={<ShoppingBasket className="size-10" />} title={t('Your list is empty')}>
          Open a cake, tick what you already have, then tap <strong>Add to shopping list</strong>.{' '}
          <Link to="/" className="font-semibold text-accent underline">
            Browse cakes
          </Link>
        </EmptyState>
      </div>
    );
  }

  const asText = () =>
    [
      `Shopping list: ${entries.map((e) => e.recipe.name).join(', ')}`,
      ...remaining.map((i) => {
        const amt = text(i);
        return `• ${i.name}: ${amt.main}`;
      }),
    ].join('\n');

  const share = async () => {
    const text = asText();
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Shopping list', text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* user cancelled */
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold">{t('Shopping list')}</h1>
          <p className="text-muted">
            {remaining.length ? t('{n} items left to buy', { n: remaining.length }) : t('All done!')}
          </p>
        </div>
        <UnitToggle />
      </div>

      <Card>
        <SectionTitle>Baking</SectionTitle>
        <ul className="flex flex-wrap gap-2">
          {entries.map(({ recipe, factor }) => (
            <li key={recipe.id} className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-2 py-1 pr-1 pl-3 text-sm font-semibold">
              <Link to={`/cake/${recipe.id}`} className="hover:underline">
                {recipe.name}
                {Math.abs(factor - 1) > 0.001 && <span className="text-muted"> ×{formatFactor(factor)}</span>}
              </Link>
              <IconButton label={`Remove ${recipe.name}`} onClick={() => removeFromShopping(recipe.id)} className="size-8">
                <X className="size-4" />
              </IconButton>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        {AISLES.map((aisle) => {
          const items = toBuy.filter((i) => i.aisle === aisle);
          if (!items.length) return null;
          return (
            <div key={aisle} className="mb-4 last:mb-0">
              <h2 className="text-sm font-bold tracking-wide text-muted uppercase">{aisle}</h2>
              <ul className="divide-y divide-line">
                {items.map((item) => {
                  const amt = text(item);
                  const done = !!bought[item.key];
                  return (
                    <li key={item.key} className={cn('flex items-center gap-3 py-2.5', done && 'opacity-50')}>
                      <CheckBox checked={done} onChange={() => toggleBought(item.key)} label={`Bought ${item.name}`} />
                      <span className={cn('flex-1 font-semibold', done && 'line-through')}>{item.name}</span>
                      <span className="text-right">
                        <span className="block font-bold tabular-nums">{amt.main}</span>
                        {amt.sub && <span className="block text-xs text-muted">{amt.sub}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
        {!toBuy.length && <p className="text-muted">Everything is already in your pantry.</p>}
      </Card>

      {inPantry.length > 0 && (
        <details className="rounded-3xl border border-line bg-surface p-4">
          <summary className="cursor-pointer font-bold">Already in your pantry ({inPantry.length})</summary>
          <p className="mt-2 text-sm text-muted">Untick anything you’ve run out of to move it back to the list.</p>
          <ul className="mt-2 divide-y divide-line">
            {inPantry.map((item) => (
              <li key={item.key} className="flex items-center gap-3 py-2.5">
                <CheckBox checked onChange={() => togglePantry(item.key)} label={`Have ${item.name}`} />
                <span className="flex-1">{item.name}</span>
                <span className="text-sm text-muted">{text(item).main}</span>
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => void share()}>
          {'share' in navigator ? <Share2 className="size-5" aria-hidden /> : <ClipboardCopy className="size-5" aria-hidden />}
          {copied ? 'Copied!' : t('Share list')}
        </Button>
        <Button variant="ghost" onClick={clearBought} disabled={!Object.keys(bought).length}>
          {t('Untick all')}
        </Button>
        <Button variant="ghost" onClick={clearShopping} className="text-danger">
          <Trash className="size-5" aria-hidden /> {t('Clear list')}
        </Button>
      </div>
    </div>
  );
}

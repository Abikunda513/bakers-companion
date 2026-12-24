// The recipe as a step-by-step path to the oven: every step lists exactly
// what goes in (in kitchen measures), and the step where it goes into the
// oven is highlighted, with how many steps come before it.

import { Flame, Play, Timer as TimerIcon } from 'lucide-react';
import { ingredientLabel } from '../data/ingredients';
import { ingredientId } from '../data/recipes';
import { useLang, useT } from '../i18n';
import { cookWords, ovenStepIndex } from '../lib/phases';
import { scaleGrams } from '../lib/scale';
import { renderTokens } from '../lib/text';
import { formatMinutes } from '../lib/time';
import { formatAmount, formatTemp } from '../lib/units';
import { useStore } from '../store/useStore';
import type { Recipe, RecipeIngredient } from '../types';
import { PhotoImg } from './Photo';
import { cn } from './ui';

export function StepByStep({ recipe, factor }: { recipe: Recipe; factor: number }) {
  const t = useT();
  const lang = useLang();
  const settings = useStore((s) => s.settings);
  const oven = ovenStepIndex(recipe);
  const words = cookWords(recipe);
  const units = { temp: settings.temp, length: settings.length };
  const byId = new Map<string, RecipeIngredient>();
  recipe.groups.forEach((g) => g.items.forEach((i) => byId.set(ingredientId(i), i)));
  const ovenTemp = oven >= 0 ? recipe.steps[oven].ovenC ?? recipe.ovenC : recipe.ovenC;

  return (
    <div>
      {oven > 0 && (
        <p className="mb-4 flex items-center gap-2 rounded-2xl bg-surface-2 px-3 py-2 text-sm font-semibold">
          <Flame className="size-4 text-accent" aria-hidden />
          {t(words.before, { n: oven })}
        </p>
      )}
      <ol className="space-y-3">
        {recipe.steps.map((step, i) => {
          const isOven = i === oven;
          const uses = (step.uses ?? []).map((id) => byId.get(id)).filter((x): x is RecipeIngredient => !!x);
          return (
            <li key={step.title}>
              {i === oven + 1 && oven >= 0 && (
                <p className="mb-3 text-xs font-bold tracking-wide text-muted uppercase">{t(words.after)}</p>
              )}
              <div
                className={cn(
                  'flex gap-3 rounded-2xl p-3',
                  isOven ? 'border-2 border-accent bg-accent-soft' : 'border border-line',
                  i > oven && oven >= 0 && 'opacity-90',
                )}
              >
                <span
                  className={cn(
                    'flex size-8 shrink-0 items-center justify-center rounded-full font-bold',
                    isOven ? 'bg-accent text-accent-ink' : 'bg-accent-soft text-accent',
                  )}
                >
                  {isOven ? <Flame className="size-4" aria-hidden /> : i + 1}
                </span>
                <div className="min-w-0 flex-1 space-y-1.5">
                  {isOven && (
                    <p className="text-xs font-extrabold tracking-wide text-accent uppercase">
                      {t(words.into)} · {t('Step {n}', { n: i + 1 })}
                    </p>
                  )}
                  <h3 className="font-bold">{step.title}</h3>
                  {isOven && (
                    <p className="text-sm font-semibold text-accent">
                      {recipe.cook === 'pan'
                        ? t('It goes into the hot pan here.')
                        : recipe.cook === 'fry'
                          ? t('It goes into the hot oil here, at {temp}.', { temp: formatTemp(recipe.oilC ?? 170, settings.temp) })
                          : t('It goes into the oven here, at {temp}.', { temp: formatTemp(ovenTemp, settings.temp, true) })}
                    </p>
                  )}
                  {uses.length > 0 && (
                    <ul className="space-y-0.5 rounded-xl bg-surface-2 px-3 py-2 text-sm">
                      <li className="text-xs font-bold tracking-wide text-muted uppercase">{t('Add:')}</li>
                      {uses.map((ing) => (
                        <li key={ingredientId(ing)} className="flex justify-between gap-3">
                          <span>{ingredientLabel(ing.item, lang)}</span>
                          <span className="shrink-0 font-bold tabular-nums">
                            {formatAmount(ing.item, scaleGrams(ing.g, factor), settings.measure, lang).main}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="text-muted">{renderTokens(step.text, units)}</p>
                  {(step.timers || step.video) && (
                    <div className="flex flex-wrap gap-1.5">
                      {step.timers?.map((tm) => (
                        <span key={tm.label} className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2 py-0.5 text-xs font-semibold">
                          <TimerIcon className="size-3.5" aria-hidden /> {tm.label} · {formatMinutes(tm.minutes)}
                        </span>
                      ))}
                      {step.video && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent">
                          <Play className="size-3 fill-current" aria-hidden /> {t('Technique video in Baking Mode')}
                        </span>
                      )}
                    </div>
                  )}
                  {step.photo && <PhotoImg id={step.photo} size="sm" className="aspect-[4/3] w-44 rounded-xl" />}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// "Every unit at once" display for an ingredient: kitchen-scale grams, cups,
// tablespoons, teaspoons and ounces as chips, plus spoon drawings that show
// what a spoon-sized amount looks like (e.g. 2 tsp = ⅔ tbsp).

import { useId } from 'react';
import { Scale } from 'lucide-react';
import { allMeasures } from '../lib/units';
import { cn } from './ui';

/** One spoon drawn side-on, its bowl filled to `fill` (0–1). */
function Spoon({ fill, size }: { fill: number; size: 'tbsp' | 'tsp' }) {
  const clip = `spoon-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const width = size === 'tbsp' ? 46 : 32;
  return (
    <svg viewBox="0 0 60 24" width={width} height={(width * 24) / 60} aria-hidden className="shrink-0 text-muted">
      <defs>
        <clipPath id={clip}>
          <rect x="3" y="0" width={22 * Math.max(0, Math.min(1, fill))} height="24" />
        </clipPath>
      </defs>
      <ellipse cx="14" cy="12" rx="10" ry="7" className="fill-accent" clipPath={`url(#${clip})`} />
      <ellipse cx="14" cy="12" rx="11" ry="8" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="25" y="10" width="32" height="4" rx="2" fill="currentColor" />
    </svg>
  );
}

const MAX_SPOONS = 6;

/** A row of spoons: full ones, then one part-filled spoon for the remainder. */
function SpoonRow({ amount, size }: { amount: number; size: 'tbsp' | 'tsp' }) {
  // Round to the nearest ⅛ (tsp) or 1/12 (tbsp, so ¼ ⅓ ½ ⅔ ¾ all draw exactly).
  const step = size === 'tsp' ? 8 : 12;
  const rounded = Math.max(1 / step, Math.round(amount * step) / step);
  const full = Math.floor(rounded + 1e-9);
  const part = rounded - full;
  const spoons = [...Array(Math.min(full, MAX_SPOONS)).fill(1), ...(part > 1e-6 && full < MAX_SPOONS ? [part] : [])];
  return (
    <span className="inline-flex flex-wrap items-center gap-0.5">
      {spoons.map((f, i) => (
        <Spoon key={i} fill={f} size={size} />
      ))}
      {full > MAX_SPOONS && <span className="text-xs font-bold text-muted">…</span>}
    </span>
  );
}

/** "Looks like" spoon picture: the amount as tablespoons = as teaspoons. */
export function SpoonPicture({ tbsp, tsp, tbspText, tspText, large }: {
  tbsp: number;
  tsp: number;
  tbspText?: string;
  tspText?: string;
  large?: boolean;
}) {
  return (
    <div className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl bg-accent-soft/60 px-2.5 py-1.5', large ? 'text-base' : 'text-xs')}>
      <span className="font-bold text-accent">Looks like</span>
      <span className="inline-flex items-center gap-1.5">
        <SpoonRow amount={tbsp} size="tbsp" />
        {tbspText && <strong>{tbspText}</strong>}
      </span>
      <span aria-hidden className="font-bold text-muted">=</span>
      <span className="inline-flex items-center gap-1.5">
        <SpoonRow amount={tsp} size="tsp" />
        {tspText && <strong>{tspText}</strong>}
      </span>
    </div>
  );
}

/** Chips with every way to measure this amount, plus the spoon picture for small amounts. */
export function MeasureChips({ item, g, large }: { item: string; g: number; large?: boolean }) {
  const m = allMeasures(item, g);
  const chips: { key: string; label: string; value: string; scale?: boolean }[] = [
    { key: 'g', label: 'Scale', value: m.grams, scale: true },
    ...(m.count ? [{ key: 'n', label: 'Count', value: m.count }] : []),
    ...(m.cups ? [{ key: 'c', label: 'Cups', value: m.cups }] : []),
    ...(m.tbsp ? [{ key: 'T', label: 'Tablespoons', value: m.tbsp }] : []),
    ...(m.tsp ? [{ key: 't', label: 'Teaspoons', value: m.tsp }] : []),
    { key: 'oz', label: 'Ounces', value: m.ounces },
  ];

  return (
    <div className="space-y-1.5">
      <ul className="flex flex-wrap gap-1.5" aria-label="All measurements">
        {chips.map((c) => (
          <li
            key={c.key}
            title={c.label}
            className={cn(
              'inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-semibold tabular-nums',
              c.scale ? 'border-accent/30 bg-accent-soft text-accent' : 'border-line bg-surface-2 text-ink',
              large ? 'text-base' : 'text-xs',
            )}
          >
            {c.scale && <Scale className={large ? 'size-4' : 'size-3.5'} aria-hidden />}
            <span className="sr-only">{c.label}: </span>
            {c.value}
          </li>
        ))}
      </ul>
      {m.spoons && (
        <SpoonPicture
          tbsp={m.spoons.tbsp}
          tsp={m.spoons.tsp}
          tbspText={m.tbsp}
          tspText={m.tsp}
          large={large}
        />
      )}
    </div>
  );
}

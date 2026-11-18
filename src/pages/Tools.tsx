import { useEffect, useMemo, useState } from 'react';
import { Play, Scale as ScaleIcon, Thermometer, Timer as TimerIcon, Weight } from 'lucide-react';
import { INGREDIENTS } from '../data/ingredients';
import { useStore } from '../store/useStore';
import { panFactor, formatFactor } from '../lib/scale';
import { unlockAudio } from '../lib/alarm';
import {
  CONV_UNITS,
  FAN_OFFSET_C,
  cToF,
  fToC,
  formatOunces,
  formatVolume,
  gasMark,
  ovenF,
  toGrams,
  trimNumber,
  type ConvUnit,
} from '../lib/units';
import { PanSelect } from '../components/PanSelect';
import { Button, Card, Chip, SectionTitle, Segmented, Stepper } from '../components/ui';

const inputClass =
  'h-12 w-full rounded-2xl border border-line bg-surface px-3 text-lg font-semibold text-ink focus-visible:outline-3 focus-visible:outline-accent';

export default function Tools() {
  useEffect(() => {
    if (window.location.hash === '#timers') document.getElementById('timers')?.scrollIntoView();
  }, []);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl font-extrabold">Kitchen tools</h1>
        <p className="text-muted">Converters and timers that work offline.</p>
      </div>
      <QuickTimers />
      <IngredientConverter />
      <OvenConverter />
      <PanConverter />
    </div>
  );
}

function IngredientConverter() {
  const options = useMemo(
    () =>
      Object.entries(INGREDIENTS)
        .filter(([, i]) => i.gPerCup)
        .sort((a, b) => a[1].name.localeCompare(b[1].name)),
    [],
  );
  const [item, setItem] = useState('flour-ap');
  const [amount, setAmount] = useState('1');
  const [unit, setUnit] = useState<ConvUnit>('cup');
  const gPerCup = INGREDIENTS[item]?.gPerCup ?? 1;
  const value = parseFloat(amount.replace(',', '.'));
  const g = Number.isFinite(value) ? toGrams(value, unit, gPerCup) : NaN;
  const cups = g / gPerCup;

  const rows: [string, string][] = Number.isFinite(g)
    ? [
        ['Grams', `${trimNumber(g, g < 10 ? 1 : 0)} g`],
        ['Ounces (weight)', formatOunces(g)],
        ['US cups', formatVolume(cups)],
        ['Tablespoons', trimNumber(cups * 16, 1)],
        ['Teaspoons', trimNumber(cups * 48, 1)],
        ['Millilitres (volume)', `${trimNumber(cups * 236.5882365, 0)} ml`],
      ]
    : [];

  return (
    <Card>
      <SectionTitle>
        <span className="inline-flex items-center gap-2">
          <Weight className="size-5 text-accent" aria-hidden /> Cups ↔ grams
        </span>
      </SectionTitle>
      <p className="mb-3 text-sm text-muted">
        A cup of flour and a cup of sugar weigh different amounts, so pick the ingredient first.
      </p>
      <div className="grid gap-3 sm:grid-cols-[2fr_1fr_1.3fr]">
        <label>
          <span className="mb-1 block text-sm font-semibold text-muted">Ingredient</span>
          <select className={inputClass} value={item} onChange={(e) => setItem(e.target.value)}>
            {options.map(([key, info]) => (
              <option key={key} value={key}>
                {info.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-1 block text-sm font-semibold text-muted">Amount</span>
          <input className={inputClass} inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
        <label>
          <span className="mb-1 block text-sm font-semibold text-muted">Unit</span>
          <select className={inputClass} value={unit} onChange={(e) => setUnit(e.target.value as ConvUnit)}>
            {CONV_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      {rows.length > 0 && (
        <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {rows.map(([label, v]) => (
            <div key={label} className="rounded-2xl bg-surface-2 p-3">
              <dt className="text-xs font-bold tracking-wide text-muted uppercase">{label}</dt>
              <dd className="text-xl font-bold tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </Card>
  );
}

const COMMON_C = [150, 160, 175, 180, 190, 200, 220];

function OvenConverter() {
  const [unit, setUnit] = useState<'C' | 'F'>('C');
  const [value, setValue] = useState('180');
  const n = parseFloat(value);
  const c = Number.isFinite(n) ? (unit === 'C' ? n : fToC(n)) : NaN;

  return (
    <Card>
      <SectionTitle>
        <span className="inline-flex items-center gap-2">
          <Thermometer className="size-5 text-accent" aria-hidden /> Oven temperature
        </span>
      </SectionTitle>
      <div className="flex items-end gap-3">
        <label className="flex-1">
          <span className="mb-1 block text-sm font-semibold text-muted">Temperature</span>
          <input className={inputClass} inputMode="decimal" value={value} onChange={(e) => setValue(e.target.value)} />
        </label>
        <Segmented
          label="Input unit"
          value={unit}
          onChange={setUnit}
          options={[
            { value: 'C', label: '°C' },
            { value: 'F', label: '°F' },
          ]}
        />
      </div>
      {Number.isFinite(c) && (
        <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Out label="Celsius" value={`${Math.round(c)}°C`} />
          <Out label="Fahrenheit" value={`${Math.round(cToF(c))}°F`} hint={`dial: ${ovenF(c)}°F`} />
          <Out label="Fan / convection" value={`${Math.round(c - FAN_OFFSET_C)}°C`} hint={`${ovenF(c - FAN_OFFSET_C)}°F`} />
          <Out label="Gas mark" value={gasMark(c) ?? '–'} />
        </dl>
      )}
      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
        {COMMON_C.map((t) => (
          <Chip
            key={t}
            active={unit === 'C' && n === t}
            onClick={() => {
              setUnit('C');
              setValue(String(t));
            }}
          >
            {t}°C / {ovenF(t)}°F
          </Chip>
        ))}
      </div>
    </Card>
  );
}

function Out({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-2xl bg-surface-2 p-3">
      <dt className="text-xs font-bold tracking-wide text-muted uppercase">{label}</dt>
      <dd className="text-xl font-bold tabular-nums">{value}</dd>
      {hint && <dd className="text-xs text-muted">{hint}</dd>}
    </div>
  );
}

function PanConverter() {
  const [from, setFrom] = useState({ id: 'round-20', count: 2 });
  const [to, setTo] = useState({ id: 'round-23', count: 2 });
  const f = panFactor(from, to);
  return (
    <Card>
      <SectionTitle>
        <span className="inline-flex items-center gap-2">
          <ScaleIcon className="size-5 text-accent" aria-hidden /> Pan size converter
        </span>
      </SectionTitle>
      <div className="grid gap-4 sm:grid-cols-2">
        {(
          [
            ['Recipe’s pan', from, setFrom, 'pan-from'],
            ['Your pan', to, setTo, 'pan-to'],
          ] as const
        ).map(([label, value, set, id]) => (
          <div key={id} className="space-y-2">
            <PanSelect id={id} label={label} value={value.id} onChange={(panId) => set({ ...value, id: panId })} />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">How many</span>
              <Stepper label={`${label} count`} value={value.count} min={1} max={6} step={1} onChange={(count) => set({ ...value, count })} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 rounded-2xl bg-accent-soft p-4 text-center text-lg">
        Multiply every ingredient by <strong className="text-2xl text-accent">×{formatFactor(f)}</strong>
      </p>
      <p className="mt-2 text-sm text-muted">Bake time changes with batter depth. Start checking at the original time.</p>
    </Card>
  );
}

const PRESETS = [1, 3, 5, 10, 15, 20, 30, 45, 60];

function QuickTimers() {
  const addTimer = useStore((s) => s.addTimer);
  const [label, setLabel] = useState('');
  const [minutes, setMinutes] = useState('25');

  const start = (mins: number, name?: string) => {
    unlockAudio();
    addTimer({ label: name || label.trim() || `${mins} min timer`, minutes: mins });
  };

  return (
    <Card>
      <div id="timers" className="scroll-mt-20" />
      <SectionTitle>
        <span className="inline-flex items-center gap-2">
          <TimerIcon className="size-5 text-accent" aria-hidden /> Timers
        </span>
      </SectionTitle>
      <p className="mb-3 text-sm text-muted">Run as many as you like at once. They keep going if you switch pages.</p>
      <div className="mb-4 grid grid-cols-3 gap-2 sm:grid-cols-9">
        {PRESETS.map((m) => (
          <Button key={m} variant="secondary" onClick={() => start(m)}>
            {m < 60 ? `${m}m` : '1h'}
          </Button>
        ))}
      </div>
      <form
        className="flex flex-wrap items-end gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const m = parseFloat(minutes);
          if (m > 0) start(m);
        }}
      >
        <label className="min-w-40 flex-[2]">
          <span className="mb-1 block text-sm font-semibold text-muted">Label (optional)</span>
          <input className={inputClass} value={label} placeholder="e.g. Proof yeast" onChange={(e) => setLabel(e.target.value)} />
        </label>
        <label className="w-28 flex-1">
          <span className="mb-1 block text-sm font-semibold text-muted">Minutes</span>
          <input className={inputClass} inputMode="decimal" value={minutes} onChange={(e) => setMinutes(e.target.value)} />
        </label>
        <Button type="submit" size="lg">
          <Play className="size-5" aria-hidden /> Start
        </Button>
      </form>
      <p className="mt-3 text-sm text-muted">Running timers appear just above the tab bar.</p>
    </Card>
  );
}

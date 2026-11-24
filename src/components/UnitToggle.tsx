import { useStore } from '../store/useStore';
import type { Measure, TempUnit } from '../lib/units';
import { Segmented, cn } from './ui';

const MEASURES: { value: Measure; label: string }[] = [
  { value: 'grams', label: 'g' },
  { value: 'cups', label: 'cups' },
  { value: 'ounces', label: 'oz' },
];

/** Quick switch between grams / cups / ounces (and °C/°F). */
export function UnitToggle({ showTemp = false, size = 'sm' }: { showTemp?: boolean; size?: 'sm' | 'md' }) {
  const measure = useStore((s) => s.settings.measure);
  const temp = useStore((s) => s.settings.temp);
  const setSettings = useStore((s) => s.setSettings);
  const showAll = useStore((s) => s.settings.showAllUnits);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Segmented label="Main measuring unit" size={size} value={measure} options={MEASURES} onChange={(m) => setSettings({ measure: m })} />
      <button
        type="button"
        aria-pressed={showAll}
        onClick={() => setSettings({ showAllUnits: !showAll })}
        title="Show scale, cups, tablespoons, teaspoons and ounces for every ingredient"
        className={cn(
          'rounded-xl border font-semibold transition',
          size === 'sm' ? 'h-10 px-2.5 text-sm' : 'h-12 px-4',
          showAll ? 'border-accent bg-accent text-accent-ink' : 'border-line bg-surface-2 text-muted hover:text-ink',
        )}
      >
        All units
      </button>
      {showTemp && (
        <Segmented<TempUnit>
          label="Temperature unit"
          size={size}
          value={temp}
          options={[
            { value: 'C', label: '°C' },
            { value: 'F', label: '°F' },
          ]}
          onChange={(t) => setSettings({ temp: t, length: t === 'F' ? 'in' : 'cm' })}
        />
      )}
    </div>
  );
}

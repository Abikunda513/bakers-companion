import { useStore } from '../store/useStore';
import type { Measure, TempUnit } from '../lib/units';
import { useT } from '../i18n';
import { Segmented, cn } from './ui';

/**
 * Main measuring system. "Cups & spoons" (the default) picks the natural
 * kitchen unit per ingredient: cups for bigger amounts, tablespoons or
 * teaspoons for small ones, counts for eggs. "All units" is optional.
 */
export function UnitToggle({ showTemp = false, size = 'sm' }: { showTemp?: boolean; size?: 'sm' | 'md' }) {
  const t = useT();
  const measure = useStore((s) => s.settings.measure);
  const temp = useStore((s) => s.settings.temp);
  const setSettings = useStore((s) => s.setSettings);
  const showAll = useStore((s) => s.settings.showAllUnits);
  const measures: { value: Measure; label: string }[] = [
    { value: 'cups', label: t('Cups & spoons') },
    { value: 'grams', label: t('Grams') },
    { value: 'ounces', label: 'oz' },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Segmented label="Main measuring unit" size={size} value={measure} options={measures} onChange={(m) => setSettings({ measure: m })} />
      <button
        type="button"
        aria-pressed={showAll}
        onClick={() => setSettings({ showAllUnits: !showAll })}
        title="Also show scale, cups, tablespoons, teaspoons and ounces for every ingredient"
        className={cn(
          'rounded-xl border font-semibold transition',
          size === 'sm' ? 'h-10 px-2.5 text-sm' : 'h-12 px-4',
          showAll ? 'border-accent bg-accent text-accent-ink' : 'border-line bg-surface-2 text-muted hover:text-ink',
        )}
      >
        {t('All units')}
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
          onChange={(v) => setSettings({ temp: v, length: v === 'F' ? 'in' : 'cm' })}
        />
      )}
    </div>
  );
}

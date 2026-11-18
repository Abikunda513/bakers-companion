import { useStore } from '../store/useStore';
import type { Measure, TempUnit } from '../lib/units';
import { Segmented } from './ui';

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
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Segmented label="Measuring units" size={size} value={measure} options={MEASURES} onChange={(m) => setSettings({ measure: m })} />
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

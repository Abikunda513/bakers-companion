import { SCALABLE_PANS } from '../data/pans';
import { useStore } from '../store/useStore';

export function PanSelect({
  value,
  onChange,
  label,
  id,
}: {
  value: string;
  onChange: (id: string) => void;
  label: string;
  id: string;
}) {
  const length = useStore((s) => s.settings.length);
  return (
    <label htmlFor={id} className="block">
      <span className="mb-1 block text-sm font-semibold text-muted">{label}</span>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-2xl border border-line bg-surface px-3 text-base font-semibold text-ink focus-visible:outline-3 focus-visible:outline-accent"
      >
        {SCALABLE_PANS.map((p) => (
          <option key={p.id} value={p.id}>
            {length === 'cm' ? `${p.cm} (${p.inch})` : `${p.inch} (${p.cm})`}
          </option>
        ))}
      </select>
    </label>
  );
}

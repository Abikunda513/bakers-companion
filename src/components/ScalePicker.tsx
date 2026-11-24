import { Lightbulb } from 'lucide-react';
import { getPan, panLabel } from '../data/pans';
import { bakeTimeNote, formatFactor, type Scale } from '../lib/scale';
import { useStore } from '../store/useStore';
import type { Recipe } from '../types';
import { PanSelect } from './PanSelect';
import { Card, Chip, Segmented, Stepper } from './ui';
import { useT } from '../i18n';

const QUICK = [0.5, 1, 1.5, 2, 3];

export function ScalePicker({ recipe, scale, factor }: { recipe: Recipe; scale: Scale; factor: number }) {
  const t = useT();
  const setScale = useStore((s) => s.setScale);
  const length = useStore((s) => s.settings.length);
  const note = bakeTimeNote(recipe, scale);
  const original = `${recipe.pan.count} × ${panLabel(recipe.pan.id, length)}`;
  const sheet = getPan(recipe.pan.id)?.shape === 'sheet' || !!recipe.noPanScaling;

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold">{t('Scale recipe')}</h2>
        <span className="rounded-full bg-accent-soft px-3 py-1 text-lg font-bold text-accent tabular-nums">
          ×{formatFactor(factor)}
        </span>
      </div>

      {recipe.makes && (
        <p className="mb-3 text-sm font-semibold">
          {t('Makes')} {Math.max(1, Math.round(recipe.makes.count * factor))} {recipe.makes.label}
        </p>
      )}

      {!sheet && (
      <Segmented<Scale['mode']>
        label="Scaling mode"
        className="mb-4 w-full"
        value={scale.mode}
        options={[
          { value: 'factor', label: t('Multiply') },
          { value: 'pan', label: t('Change pan') },
        ]}
        onChange={(mode) =>
          setScale(
            recipe.id,
            mode === 'factor'
              ? { mode: 'factor', factor: 1 }
              : { mode: 'pan', panId: recipe.pan.id, count: recipe.pan.count },
          )
        }
      />
      )}

      {scale.mode === 'factor' ? (
        <div className="space-y-3">
          <div className="no-scrollbar flex gap-2 overflow-x-auto">
            {QUICK.map((q) => (
              <Chip key={q} active={Math.abs(scale.factor - q) < 0.001} onClick={() => setScale(recipe.id, { mode: 'factor', factor: q })}>
                {q === 0.5 ? '½×' : q === 1.5 ? '1½×' : `${q}×`}
              </Chip>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-muted">{t('Fine-tune')}</span>
            <Stepper
              label="multiplier"
              value={scale.factor}
              min={0.25}
              max={6}
              step={0.25}
              format={(v) => `×${formatFactor(v)}`}
              onChange={(v) => setScale(recipe.id, { mode: 'factor', factor: v })}
            />
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-sm text-muted">Written for {original}.</p>
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <PanSelect
                id={`pan-${recipe.id}`}
                label={t('Your pan')}
                value={scale.panId}
                onChange={(panId) => setScale(recipe.id, { ...scale, panId })}
              />
            </div>
            <Stepper
              label="number of pans"
              value={scale.count}
              min={1}
              max={6}
              step={1}
              format={(v) => `${v}×`}
              onChange={(count) => setScale(recipe.id, { ...scale, count })}
            />
          </div>
        </div>
      )}

      {note && (
        <p className="mt-4 flex gap-2 rounded-2xl bg-warn/10 p-3 text-sm text-warn">
          <Lightbulb className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>{note}</span>
        </p>
      )}
    </Card>
  );
}

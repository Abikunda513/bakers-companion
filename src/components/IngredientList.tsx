import { INGREDIENTS } from '../data/ingredients';
import { ingredientId } from '../data/recipes';
import { scaleGrams } from '../lib/scale';
import { formatAmount, type Measure } from '../lib/units';
import type { Recipe, RecipeIngredient } from '../types';
import { useStore } from '../store/useStore';
import { MeasureChips } from './Measures';
import { CheckBox, cn } from './ui';

export function ingredientName(ing: RecipeIngredient): string {
  return INGREDIENTS[ing.item]?.name ?? ing.item;
}

/** One ingredient row: name + note on the left, scaled amount on the right. */
export function IngredientRow({
  ing,
  factor,
  measure,
  checked,
  onToggle,
  checkLabel,
  large,
}: {
  ing: RecipeIngredient;
  factor: number;
  measure: Measure;
  checked?: boolean;
  onToggle?: () => void;
  checkLabel?: string;
  large?: boolean;
}) {
  const g = scaleGrams(ing.g, factor);
  const amount = formatAmount(ing.item, g, measure);
  const showAll = useStore((s) => s.settings.showAllUnits);
  // With every unit shown below, only keep the sub-line when it carries advice (e.g. half an egg).
  const sub = showAll ? (amount.sub?.includes('half') ? amount.sub.split(' · ').pop() : undefined) : amount.sub;
  return (
    <li className={cn('py-3', checked && onToggle && 'opacity-60')}>
      <div className="flex items-center gap-3">
        {onToggle && (
          <CheckBox checked={!!checked} onChange={onToggle} label={`${checkLabel ?? 'Check'}: ${ingredientName(ing)}`} />
        )}
        <div className="min-w-0 flex-1">
          <div className={cn('font-semibold', large ? 'text-xl' : 'text-base')}>
            {ingredientName(ing)}
            {ing.optional && <span className="ml-1 text-sm font-normal text-muted">(optional)</span>}
          </div>
          {ing.note && <div className={cn('text-muted', large ? 'text-base' : 'text-sm')}>{ing.note}</div>}
        </div>
        <div className="text-right">
          <div className={cn('font-bold tabular-nums', large ? 'text-2xl' : 'text-lg')}>{amount.main}</div>
          {sub && <div className={cn('text-muted', large ? 'text-sm' : 'text-xs')}>{sub}</div>}
        </div>
      </div>
      {showAll && (
        <div className={cn('mt-2', onToggle && 'pl-11')}>
          <MeasureChips item={ing.item} g={g} large={large} />
        </div>
      )}
    </li>
  );
}

/** Grouped ingredient list with optional checkboxes. */
export function IngredientList({
  recipe,
  factor,
  measure,
  isChecked,
  onToggle,
  checkLabel,
  large,
}: {
  recipe: Recipe;
  factor: number;
  measure: Measure;
  isChecked?: (ing: RecipeIngredient) => boolean;
  onToggle?: (ing: RecipeIngredient) => void;
  checkLabel?: string;
  large?: boolean;
}) {
  return (
    <div className="space-y-4">
      {recipe.groups.map((group) => (
        <div key={group.name}>
          {recipe.groups.length > 1 && (
            <h3 className="text-sm font-bold tracking-wide text-muted uppercase">{group.name}</h3>
          )}
          <ul className="divide-y divide-line">
            {group.items.map((ing) => (
              <IngredientRow
                key={ingredientId(ing)}
                ing={ing}
                factor={factor}
                measure={measure}
                checked={isChecked?.(ing)}
                onToggle={onToggle ? () => onToggle(ing) : undefined}
                checkLabel={checkLabel}
                large={large}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

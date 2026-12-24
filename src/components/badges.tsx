import { DIFFICULTY_LABEL, groupLabel } from '../data/meta';
import { useT } from '../i18n';
import type { Difficulty, Recipe } from '../types';
import { Badge, cn } from './ui';

const DIFF_CLASS: Record<Difficulty, string> = {
  easy: 'bg-ok/15 text-ok',
  medium: 'bg-warn/15 text-warn',
  hard: 'bg-danger/15 text-danger',
};

export function DifficultyBadge({ difficulty, className }: { difficulty: Difficulty; className?: string }) {
  const t = useT();
  return <Badge className={cn(DIFF_CLASS[difficulty], className)}>{t(DIFFICULTY_LABEL[difficulty])}</Badge>;
}

/** The kind of cake, or the class for biscuits and breads. */
export function GroupBadge({ recipe, className }: { recipe: Pick<Recipe, 'id' | 'type'>; className?: string }) {
  const t = useT();
  return <Badge className={cn('bg-accent-soft text-accent', className)}>{t(groupLabel(recipe))}</Badge>;
}

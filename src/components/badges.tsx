import { DIFFICULTY_LABEL, TYPE_LABEL } from '../data/meta';
import type { CakeType, Difficulty } from '../types';
import { Badge, cn } from './ui';

const DIFF_CLASS: Record<Difficulty, string> = {
  easy: 'bg-ok/15 text-ok',
  medium: 'bg-warn/15 text-warn',
  hard: 'bg-danger/15 text-danger',
};

export function DifficultyBadge({ difficulty, className }: { difficulty: Difficulty; className?: string }) {
  return <Badge className={cn(DIFF_CLASS[difficulty], className)}>{DIFFICULTY_LABEL[difficulty]}</Badge>;
}

export function TypeBadge({ type, className }: { type: CakeType; className?: string }) {
  return <Badge className={cn('bg-accent-soft text-accent', className)}>{TYPE_LABEL[type]}</Badge>;
}

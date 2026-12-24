import { Link } from 'react-router';
import { Cake, CakeSlice, Clock, Cookie, Heart, Sandwich, Users, Wheat } from 'lucide-react';
import { useStore } from '../store/useStore';
import { PHOTOS } from '../data/photos';
import { PhotoImg } from './Photo';
import { formatMinutes } from '../lib/time';
import type { Recipe } from '../types';
import { DifficultyBadge, GroupBadge } from './badges';
import { cn } from './ui';

export function RecipeHero({
  recipe,
  className,
  size = 'sm',
}: {
  recipe: Recipe;
  className?: string;
  size?: 'sm' | 'lg';
}) {
  const Icon =
    recipe.type === 'bread'
      ? Wheat
      : recipe.type === 'cookie'
        ? Cookie
        : recipe.type === 'bite'
          ? Sandwich
          : ['layer', 'sponge', 'celebration'].includes(recipe.type)
          ? Cake
          : CakeSlice;
  const gradient = `linear-gradient(135deg, ${recipe.color[0]}, ${recipe.color[1]})`;
  if (recipe.photo && PHOTOS[recipe.photo]) {
    return (
      <div className={cn('relative overflow-hidden', className)} style={{ background: gradient }}>
        <PhotoImg id={recipe.photo} size={size} className="absolute inset-0 size-full" />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={cn('flex items-center justify-center', className)}
      style={{ background: gradient }}
    >
      <Icon className="size-14 text-[#3b2417]/55" strokeWidth={1.5} />
    </div>
  );
}

export function FavoriteButton({ id, name, className }: { id: string; name: string; className?: string }) {
  const fav = useStore((s) => s.favorites.includes(id));
  const toggle = useStore((s) => s.toggleFavorite);
  return (
    <button
      type="button"
      aria-pressed={fav}
      aria-label={fav ? `Remove ${name} from favorites` : `Save ${name} to favorites`}
      onClick={() => toggle(id)}
      className={cn(
        'inline-flex size-11 items-center justify-center rounded-full bg-white/85 text-[#2a1a10] shadow-sm backdrop-blur transition hover:scale-105',
        'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent',
        className,
      )}
    >
      <Heart className={cn('size-5', fav && 'fill-[#7a3e1d] text-[#7a3e1d]')} />
    </button>
  );
}

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-sm transition hover:shadow-md">
      <Link
        to={`/cake/${recipe.id}`}
        className="block rounded-3xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <RecipeHero recipe={recipe} className="aspect-[4/3]" />
        <div className="space-y-2 p-4">
          <div className="flex flex-wrap gap-1.5">
            <GroupBadge recipe={recipe} />
            <DifficultyBadge difficulty={recipe.difficulty} />
          </div>
          <h2 className="font-display text-xl leading-tight font-bold">{recipe.name}</h2>
          <p className="line-clamp-2 text-sm text-muted">{recipe.description}</p>
          <div className="flex gap-4 pt-1 text-sm font-semibold text-muted">
            <span className="inline-flex items-center gap-1">
              <Clock className="size-4" aria-hidden /> {formatMinutes(recipe.totalMin)}
            </span>
            <span className="inline-flex items-center gap-1">
              <Users className="size-4" aria-hidden />{' '}
              {recipe.makes ? `${recipe.makes.count} ${recipe.makes.label}` : recipe.servings}
            </span>
          </div>
        </div>
      </Link>
      <FavoriteButton id={recipe.id} name={recipe.name} className="absolute top-3 right-3" />
    </article>
  );
}

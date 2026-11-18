import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import Fuse from 'fuse.js';
import { Globe, Search, SearchX } from 'lucide-react';
import { RECIPES } from '../data/recipes';
import { TYPE_BLURB, TYPE_LABEL } from '../data/meta';
import type { CakeType, Difficulty } from '../types';
import { RecipeCard } from '../components/RecipeCard';
import { Chip, EmptyState, Segmented, buttonClass } from '../components/ui';
import { InstallBanner } from '../pwa/InstallBanner';

const TYPES = Object.keys(TYPE_LABEL) as CakeType[];

export default function Catalog() {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<CakeType | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');

  const fuse = useMemo(
    () => new Fuse(RECIPES, { keys: ['name', 'description', 'flavors', 'type'], threshold: 0.35, ignoreLocation: true }),
    [],
  );

  const results = useMemo(() => {
    let list = query.trim() ? fuse.search(query.trim()).map((r) => r.item) : RECIPES;
    if (type !== 'all') list = list.filter((r) => r.type === type);
    if (difficulty !== 'all') list = list.filter((r) => r.difficulty === difficulty);
    return list;
  }, [fuse, query, type, difficulty]);

  return (
    <div className="space-y-5">
      <InstallBanner />

      <div>
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">What are we baking today?</h1>
        <p className="mt-1 text-muted">Pick a cake. Every step, timer and measurement is guided.</p>
      </div>

      <label className="relative block">
        <span className="sr-only">Search cakes</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search: chocolate, lemon, cheesecake…"
          className="h-14 w-full rounded-2xl border border-line bg-surface pr-4 pl-12 text-lg placeholder:text-muted/70 focus-visible:outline-3 focus-visible:outline-accent"
        />
      </label>

      <div className="space-y-3">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4" role="group" aria-label="Cake type">
          <Chip active={type === 'all'} onClick={() => setType('all')}>
            All cakes
          </Chip>
          {TYPES.map((t) => (
            <Chip key={t} active={type === t} onClick={() => setType(t)}>
              {TYPE_LABEL[t]}
            </Chip>
          ))}
        </div>
        <Segmented<Difficulty | 'all'>
          label="Difficulty"
          size="sm"
          value={difficulty}
          onChange={setDifficulty}
          options={[
            { value: 'all', label: 'Any level' },
            { value: 'easy', label: 'Easy' },
            { value: 'medium', label: 'Medium' },
            { value: 'hard', label: 'Challenging' },
          ]}
        />
        {type !== 'all' && <p className="text-sm text-muted">{TYPE_BLURB[type]}</p>}
      </div>

      {results.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      ) : (
        <EmptyState icon={<SearchX className="size-10" />} title="No cakes match">
          Try another search or clear the filters.
        </EmptyState>
      )}

      <div className="rounded-3xl border border-line bg-surface-2 p-5 text-center">
        <p className="font-semibold">Want more ideas?</p>
        <p className="mb-3 text-sm text-muted">Browse community cake recipes from TheMealDB and save them for offline use.</p>
        <Link to="/explore" className={buttonClass('secondary', 'md')}>
          <Globe className="size-5" aria-hidden /> Explore online recipes
        </Link>
      </div>
    </div>
  );
}

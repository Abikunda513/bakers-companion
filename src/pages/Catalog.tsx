import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import Fuse from 'fuse.js';
import { Crown, Globe, Search, SearchX, Sparkles } from 'lucide-react';
import { RECIPES } from '../data/recipes';
import { CATEGORIES, CATEGORY_OF, type Category } from '../data/meta';
import type { Difficulty, Recipe } from '../types';
import { RecipeCard, RecipeHero } from '../components/RecipeCard';
import { DifficultyBadge } from '../components/badges';
import { Chip, EmptyState, Segmented, buttonClass } from '../components/ui';
import { InstallBanner } from '../pwa/InstallBanner';
import { formatMinutes } from '../lib/time';
import { useT } from '../i18n';

const byCategory = (c: Category) => RECIPES.filter((r) => CATEGORY_OF[r.type] === c);

export default function Catalog() {
  const t = useT();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');

  const fuse = useMemo(
    () => new Fuse(RECIPES, { keys: ['name', 'description', 'flavors', 'type'], threshold: 0.35, ignoreLocation: true }),
    [],
  );

  const filtering = query.trim() !== '' || category !== 'all' || difficulty !== 'all';
  const results = useMemo(() => {
    let list = query.trim() ? fuse.search(query.trim()).map((r) => r.item) : RECIPES;
    if (category !== 'all') list = list.filter((r) => CATEGORY_OF[r.type] === category);
    if (difficulty !== 'all') list = list.filter((r) => r.difficulty === difficulty);
    return list;
  }, [fuse, query, category, difficulty]);

  return (
    <div className="space-y-6">
      <InstallBanner />

      <div>
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{t('What are we baking today?')}</h1>
        <p className="mt-1 text-muted">
          {t('Celebration cakes, everyday cakes, muffins, breads and cookies. Every step, timer and measurement is guided.')}
        </p>
      </div>

      <label className="relative block">
        <span className="sr-only">Search recipes</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('Search: wedding, chocolate, bread, cookies…')}
          className="h-14 w-full rounded-2xl border border-line bg-surface pr-4 pl-12 text-lg placeholder:text-muted/70 focus-visible:outline-3 focus-visible:outline-accent"
        />
      </label>

      <div className="space-y-3">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4" role="group" aria-label="Category">
          <Chip active={category === 'all'} onClick={() => setCategory('all')}>
            {t('Everything')}
          </Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c.id} active={category === c.id} onClick={() => setCategory(c.id)}>
              {c.id === 'celebration' && <Crown className="mr-1 inline size-4 align-[-2px]" aria-hidden />}
              {t(c.label)}
            </Chip>
          ))}
        </div>
        <Segmented<Difficulty | 'all'>
          label="Difficulty"
          size="sm"
          value={difficulty}
          onChange={setDifficulty}
          options={[
            { value: 'all', label: t('Any level') },
            { value: 'easy', label: t('Easy') },
            { value: 'medium', label: t('Medium') },
            { value: 'hard', label: t('Challenging') },
          ]}
        />
        {category !== 'all' && <p className="text-sm text-muted">{t(CATEGORIES.find((c) => c.id === category)?.blurb ?? '')}</p>}
      </div>

      {filtering ? (
        results.length ? (
          <Grid recipes={results} />
        ) : (
          <EmptyState icon={<SearchX className="size-10" />} title={t('Nothing matches')}>
            {t('Try another search or clear the filters.')}
          </EmptyState>
        )
      ) : (
        <>
          <CelebrationFeature onSeeAll={() => setCategory('celebration')} />
          {CATEGORIES.filter((c) => c.id !== 'celebration').map((c) => (
            <section key={c.id} aria-labelledby={`cat-${c.id}`} className="space-y-3">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <h2 id={`cat-${c.id}`} className="font-display text-2xl font-extrabold">
                    {t(c.label)}
                  </h2>
                  <p className="text-sm text-muted">{t(c.blurb)}</p>
                </div>
                <button type="button" onClick={() => setCategory(c.id)} className="shrink-0 text-sm font-bold text-accent">
                  {t('See all')}
                </button>
              </div>
              <Grid recipes={byCategory(c.id)} />
            </section>
          ))}
        </>
      )}

      <div className="rounded-3xl border border-line bg-surface-2 p-5 text-center">
        <p className="font-semibold">{t('Want more ideas?')}</p>
        <p className="mb-3 text-sm text-muted">Browse community cake recipes from TheMealDB and save them for offline use.</p>
        <Link to="/explore" className={buttonClass('secondary', 'md')}>
          <Globe className="size-5" aria-hidden /> {t('Explore online recipes')}
        </Link>
      </div>
    </div>
  );
}

function Grid({ recipes }: { recipes: Recipe[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {recipes.map((r) => (
        <RecipeCard key={r.id} recipe={r} />
      ))}
    </div>
  );
}

/** Large featured banner for wedding, birthday and other ceremony cakes. */
function CelebrationFeature({ onSeeAll }: { onSeeAll: () => void }) {
  const t = useT();
  const cakes = byCategory('celebration');
  return (
    <section
      aria-labelledby="cat-celebration"
      className="-mx-4 space-y-4 bg-gradient-to-br from-caramel/30 via-accent-soft to-bg px-4 py-6 sm:mx-0 sm:rounded-3xl sm:p-6"
    >
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-sm font-bold tracking-wide text-accent uppercase">
            <Sparkles className="size-4" aria-hidden /> {t('Featured')}
          </p>
          <h2 id="cat-celebration" className="font-display text-3xl font-extrabold">
            {t('Celebration & ceremony cakes')}
          </h2>
          <p className="text-muted">{t('Weddings, birthdays and holidays: showstoppers, guided step by step.')}</p>
        </div>
        <button type="button" onClick={onSeeAll} className="shrink-0 text-sm font-bold text-accent">
          {t('See all')}
        </button>
      </div>
      <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 lg:grid-cols-4">
        {cakes.map((r) => (
          <li key={r.id} className="w-[78%] shrink-0 snap-start sm:w-auto">
            <Link
              to={`/cake/${r.id}`}
              className="group relative block overflow-hidden rounded-3xl shadow-md focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <RecipeHero recipe={r} className="h-72 transition duration-300 group-hover:scale-[1.03]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-4 pt-16 text-white">
                <DifficultyBadge difficulty={r.difficulty} className="bg-white/90" />
                <h3 className="mt-1.5 font-display text-xl leading-tight font-extrabold">{r.name}</h3>
                <p className="text-sm opacity-90">
                  {t('Serves')} {r.servings} · {formatMinutes(r.prepMin + r.bakeMin)}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

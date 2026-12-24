import { useMemo, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router';
import Fuse from 'fuse.js';
import { Globe, Search, SearchX } from 'lucide-react';
import { RECIPES } from '../data/recipes';
import { CAKE_KINDS, CLASSES, cakeKindOf, classOf, searchWords, type BakeClass, type CakeKind } from '../data/meta';
import type { Difficulty } from '../types';
import { RecipeCard } from '../components/RecipeCard';
import { PhotoImg } from '../components/Photo';
import { Chip, EmptyState, Segmented, buttonClass, cn } from '../components/ui';
import { InstallBanner } from '../pwa/InstallBanner';
import { useT } from '../i18n';

export default function Catalog() {
  const t = useT();
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');

  // The open class lives in the address, so Back from a recipe returns to the same shelf.
  const [params, setParams] = useSearchParams();
  const current = CLASSES.find((c) => c.id === params.get('class')) ?? CLASSES[0];
  const kind = current.id === 'cakes' ? CAKE_KINDS.find((k) => k.id === params.get('kind'))?.id : undefined;
  const open = (cls: BakeClass, k?: CakeKind) =>
    setParams({ class: cls, ...(k && { kind: k }) }, { replace: true, preventScrollReset: true });

  const fuse = useMemo(
    () => new Fuse(RECIPES, { keys: ['name', 'description', 'flavors', 'type', { name: 'words', getFn: searchWords }], threshold: 0.35, ignoreLocation: true }),
    [],
  );

  const searching = query.trim() !== '';
  const matches = useMemo(() => {
    const list = query.trim() ? fuse.search(query.trim()).map((r) => r.item) : RECIPES;
    return difficulty === 'all' ? list : list.filter((r) => r.difficulty === difficulty);
  }, [fuse, query, difficulty]);

  // Searching looks everywhere but keeps the classes apart; otherwise only the open class is shown.
  const shelves = searching
    ? CLASSES.map((c) => ({ id: c.id as string, label: c.label, blurb: '', recipes: matches.filter((r) => classOf(r) === c.id) }))
    : current.id === 'cakes'
      ? CAKE_KINDS.filter((k) => !kind || k.id === kind).map((k) => ({
          ...k,
          id: k.id as string,
          recipes: matches.filter((r) => cakeKindOf(r) === k.id),
        }))
      : [{ ...current, id: current.id as string, recipes: matches.filter((r) => classOf(r) === current.id) }];
  const filled = shelves.filter((s) => s.recipes.length > 0);

  return (
    <div className="space-y-6">
      <InstallBanner />

      <div className="relative -mx-4 -mt-5 flex min-h-64 items-end overflow-hidden sm:mx-0 sm:mt-0 sm:min-h-80 sm:rounded-3xl">
        <PhotoImg id="hero" size="lg" className="absolute inset-0 size-full" />
        <div className="relative w-full bg-gradient-to-t from-[#1d0f07]/95 via-[#1d0f07]/70 to-transparent p-4 pt-24 text-white sm:p-7 sm:pt-32">
          <p className="mb-1.5 inline-block rounded-full bg-[#f3b562] px-3 py-1 text-sm font-bold text-[#2b1a12]">
            {t('{n} recipes, all in one place', { n: RECIPES.length })}
          </p>
          <h1 className="font-display text-3xl font-extrabold sm:text-5xl">{t('What are we baking today?')}</h1>
          <p className="mt-1 max-w-xl sm:text-lg">
            {t('Cakes, biscuits, breads and snacks, all in one app. Every step, timer and measurement is guided.')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4" role="group" aria-label="Class">
        {CLASSES.map((c) => (
          <ClassTile
            key={c.id}
            label={t(c.label)}
            count={t('{n} recipes', { n: RECIPES.filter((r) => classOf(r) === c.id).length })}
            photo={c.photo}
            active={!searching && c.id === current.id}
            onClick={() => {
              setQuery('');
              open(c.id);
            }}
          />
        ))}
      </div>

      <label className="relative block">
        <span className="sr-only">Search recipes</span>
        <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('Search: chapati, wedding, chocolate, bread…')}
          className="h-14 w-full rounded-2xl border border-line bg-surface pr-4 pl-12 text-lg placeholder:text-muted/70 focus-visible:outline-3 focus-visible:outline-accent"
        />
      </label>

      <div className="space-y-3">
        {!searching && current.id === 'cakes' && (
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Kind of cake">
            <Chip active={!kind} onClick={() => open('cakes')}>
              {t('All cakes')}
            </Chip>
            {CAKE_KINDS.map((k) => (
              <Chip key={k.id} active={kind === k.id} onClick={() => open('cakes', k.id)}>
                {t(k.label)}
              </Chip>
            ))}
          </div>
        )}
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
      </div>

      {filled.length ? (
        filled.map((s) => (
          <Shelf key={s.id} id={s.id} title={t(s.label)} blurb={s.blurb && t(s.blurb)}>
            {s.recipes.map((r) => (
              <RecipeCard key={r.id} recipe={r} />
            ))}
          </Shelf>
        ))
      ) : (
        <EmptyState icon={<SearchX className="size-10" />} title={t('Nothing matches')}>
          {t('Try another search or clear the filters.')}
        </EmptyState>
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

function ClassTile({
  label,
  count,
  photo,
  active,
  onClick,
}: {
  label: string;
  count: string;
  photo: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'group relative aspect-[4/3] overflow-hidden rounded-3xl text-left shadow-md transition',
        'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent',
        active ? 'ring-4 ring-accent' : 'hover:shadow-lg',
      )}
    >
      <PhotoImg id={photo} size="sm" sizes="(min-width: 640px) 240px, 45vw" className="absolute inset-0 size-full transition duration-300 group-hover:scale-[1.03]" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-2.5 pt-10 text-white sm:p-4 sm:pt-14">
        <span className="block font-display text-lg leading-tight font-extrabold sm:text-2xl">{label}</span>
        <span className="block text-xs opacity-90 sm:text-sm">{count}</span>
      </span>
    </button>
  );
}

function Shelf({ id, title, blurb, children }: { id: string; title: string; blurb?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`shelf-${id}`} className="space-y-3">
      <div>
        <h2 id={`shelf-${id}`} className="font-display text-2xl font-extrabold">
          {title}
        </h2>
        {blurb && <p className="text-sm text-muted">{blurb}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  );
}

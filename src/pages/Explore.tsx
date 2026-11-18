import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { CloudOff, ExternalLink, Globe, Loader2 } from 'lucide-react';
import { searchCakes, type OnlineRecipe } from '../lib/mealdb';
import { useOnline } from '../lib/hooks';
import { useStore } from '../store/useStore';
import { EmptyState } from '../components/ui';

export default function Explore() {
  const online = useOnline();
  const saved = useStore((s) => s.savedOnline);
  const [state, setState] = useState<{ status: 'loading' | 'ok' | 'error'; list: OnlineRecipe[] }>({
    status: 'loading',
    list: [],
  });

  useEffect(() => {
    const ctrl = new AbortController();
    searchCakes(ctrl.signal)
      .then((list) => setState({ status: 'ok', list }))
      .catch((e: unknown) => {
        if ((e as Error).name !== 'AbortError') setState({ status: 'error', list: [] });
      });
    return () => ctrl.abort();
  }, [online]);

  // Offline or failed: fall back to what's been saved on this device.
  const list = state.status === 'ok' ? state.list : Object.values(saved);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="flex items-center gap-2 font-display text-3xl font-extrabold">
          <Globe className="size-7 text-accent" aria-hidden /> Explore online
        </h1>
        <p className="text-muted">
          Community cake recipes from{' '}
          <a href="https://www.themealdb.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-0.5 font-semibold text-accent underline">
            TheMealDB <ExternalLink className="size-3" aria-hidden />
          </a>
          . Save any you like to read them offline. Their measurements are shown as written and can’t be scaled.
        </p>
      </div>

      {state.status === 'loading' && (
        <p className="flex items-center gap-2 text-muted">
          <Loader2 className="size-5 animate-spin" aria-hidden /> Loading recipes…
        </p>
      )}
      {state.status === 'error' && (
        <p className="flex items-center gap-2 rounded-2xl bg-surface-2 p-3 text-sm font-semibold text-muted">
          <CloudOff className="size-5" aria-hidden /> Can’t reach TheMealDB right now. Showing your saved recipes.
        </p>
      )}

      {list.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => (
            <li key={r.id}>
              <Link
                to={`/explore/${r.id}`}
                className="block overflow-hidden rounded-3xl border border-line bg-surface shadow-sm transition hover:shadow-md focus-visible:outline-3 focus-visible:outline-accent"
              >
                <img src={`${r.thumb}/preview`} alt="" loading="lazy" className="aspect-[4/3] w-full bg-surface-2 object-cover" />
                <div className="p-4">
                  <h2 className="font-display text-lg font-bold">{r.name}</h2>
                  <p className="text-sm text-muted">
                    {[r.area, r.category].filter(Boolean).join(' · ')}
                    {saved[r.id] && ' · Saved'}
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        state.status !== 'loading' && (
          <EmptyState icon={<CloudOff className="size-10" />} title="Nothing here yet">
            Connect to the internet to browse online recipes.
          </EmptyState>
        )
      )}
    </div>
  );
}

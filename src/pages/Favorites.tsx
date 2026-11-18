import { Link } from 'react-router';
import { Globe, Heart } from 'lucide-react';
import { RECIPES } from '../data/recipes';
import { useStore } from '../store/useStore';
import { RecipeCard } from '../components/RecipeCard';
import { EmptyState, SectionTitle } from '../components/ui';

export default function Favorites() {
  const favorites = useStore((s) => s.favorites);
  const savedOnline = useStore((s) => s.savedOnline);
  const recipes = RECIPES.filter((r) => favorites.includes(r.id));
  const online = Object.values(savedOnline).sort((a, b) => b.savedAt - a.savedAt);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold">Favorites</h1>
        <p className="text-muted">Saved on this device, so they open even without Wi-Fi.</p>
      </div>

      {recipes.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      ) : (
        <EmptyState icon={<Heart className="size-10" />} title="No favorites yet">
          Tap the heart on any cake to keep it here.
        </EmptyState>
      )}

      {online.length > 0 && (
        <section>
          <SectionTitle>
            <span className="inline-flex items-center gap-2">
              <Globe className="size-5" aria-hidden /> Saved from online
            </span>
          </SectionTitle>
          <ul className="grid gap-3 sm:grid-cols-2">
            {online.map((r) => (
              <li key={r.id}>
                <Link
                  to={`/explore/${r.id}`}
                  className="flex items-center gap-3 rounded-3xl border border-line bg-surface p-2 pr-4 transition hover:shadow-md"
                >
                  <img src={`${r.thumb}/preview`} alt="" className="size-16 rounded-2xl bg-surface-2 object-cover" loading="lazy" />
                  <span className="font-bold">{r.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

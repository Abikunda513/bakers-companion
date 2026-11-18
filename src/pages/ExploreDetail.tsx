import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { ArrowLeft, BookmarkCheck, BookmarkPlus, ExternalLink, Loader2 } from 'lucide-react';
import { getOnlineRecipe, splitInstructions, type OnlineRecipe } from '../lib/mealdb';
import { useStore } from '../store/useStore';
import { Button, Card, IconButton, SectionTitle } from '../components/ui';

export default function ExploreDetail() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const saved = useStore((s) => s.savedOnline[id]);
  const saveOnline = useStore((s) => s.saveOnline);
  const unsaveOnline = useStore((s) => s.unsaveOnline);
  const [fetched, setFetched] = useState<OnlineRecipe | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (saved) return;
    const ctrl = new AbortController();
    getOnlineRecipe(id, ctrl.signal)
      .then((r) => (r ? setFetched(r) : setError(true)))
      .catch((e: unknown) => {
        if ((e as Error).name !== 'AbortError') setError(true);
      });
    return () => ctrl.abort();
  }, [id, saved]);

  const recipe = saved ?? fetched;

  if (!recipe) {
    return error ? (
      <p className="text-muted">This recipe isn’t available offline. Save recipes while connected to read them later.</p>
    ) : (
      <p className="flex items-center gap-2 text-muted">
        <Loader2 className="size-5 animate-spin" aria-hidden /> Loading…
      </p>
    );
  }

  const steps = splitInstructions(recipe.instructions);

  return (
    <article className="space-y-5">
      <div className="relative -mx-4 -mt-5 sm:mx-0 sm:mt-0 sm:overflow-hidden sm:rounded-3xl">
        <img src={recipe.thumb} alt="" className="h-56 w-full bg-surface-2 object-cover sm:h-72" />
        <IconButton
          label="Back"
          onClick={() => navigate(-1)}
          className="absolute top-3 left-3 bg-white/85 text-[#2a1a10] shadow-sm backdrop-blur hover:bg-white"
        >
          <ArrowLeft className="size-5" />
        </IconButton>
      </div>

      <header className="space-y-2">
        <p className="text-sm font-semibold text-muted">{[recipe.area, recipe.category, 'via TheMealDB'].filter(Boolean).join(' · ')}</p>
        <h1 className="font-display text-3xl font-extrabold">{recipe.name}</h1>
        <div className="flex flex-wrap gap-2">
          {saved ? (
            <Button variant="secondary" onClick={() => unsaveOnline(recipe.id)}>
              <BookmarkCheck className="size-5" aria-hidden /> Saved for offline
            </Button>
          ) : (
            <Button onClick={() => saveOnline(recipe)}>
              <BookmarkPlus className="size-5" aria-hidden /> Save for offline
            </Button>
          )}
          {recipe.source && (
            <a href={recipe.source} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-1 px-2 font-semibold text-accent underline">
              Original source <ExternalLink className="size-4" aria-hidden />
            </a>
          )}
        </div>
      </header>

      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <Card>
          <SectionTitle>Ingredients</SectionTitle>
          <ul className="divide-y divide-line">
            {recipe.ingredients.map((ing, i) => (
              <li key={`${ing.name}-${i}`} className="flex justify-between gap-3 py-2">
                <span className="font-semibold">{ing.name}</span>
                <span className="text-right text-muted">{ing.measure}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <SectionTitle>Method</SectionTitle>
          <ol className="space-y-3">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft font-bold text-accent">
                  {i + 1}
                </span>
                <p className="pt-1 text-lg">{s}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </article>
  );
}

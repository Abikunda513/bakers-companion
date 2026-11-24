// "Aim for this" reference photo next to the baker's own photo of the same
// step, so you can compare colour, texture and height as you go.

import { useRef, useState, type ReactNode } from 'react';
import { Camera, Eye, ImagePlus, Loader2, Trash } from 'lucide-react';
import { PHOTOS, photoUrl } from '../data/photos';
import { addMyPhoto, deleteMyPhoto, useMyPhotos, type MyPhotoView } from '../lib/myPhotos';
import type { Recipe } from '../types';
import { Lightbox, PhotoCredit, PhotoImg, type LightboxItem } from './Photo';
import { IconButton, cn } from './ui';
import { useT } from '../i18n';

/** Hidden file input styled as a button. Offers camera or gallery on phones. */
export function SnapButton({
  recipeId,
  step,
  label = 'Snap yours',
  className,
  children,
}: {
  recipeId: string;
  step: number;
  label?: string;
  className?: string;
  children?: ReactNode;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  return (
    <>
      <input
        ref={input}
        type="file"
        accept="image/*"
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={async (e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          setBusy(true);
          try {
            await addMyPhoto(recipeId, step, file);
          } finally {
            setBusy(false);
          }
        }}
      />
      <button type="button" onClick={() => input.current?.click()} disabled={busy} aria-label={label} className={className}>
        {children ?? (
          <>
            {busy ? <Loader2 className="size-5 animate-spin" aria-hidden /> : <Camera className="size-5" aria-hidden />}
            {label}
          </>
        )}
      </button>
    </>
  );
}

function refItem(photoId: string, label: string): LightboxItem | null {
  const p = PHOTOS[photoId];
  return p ? { src: photoUrl(p, 'lg'), alt: p.alt, label, caption: `Photo: ${p.author}, ${p.license}` } : null;
}

function mineItem(photo: MyPhotoView): LightboxItem {
  return { src: photo.url, alt: 'Your photo', label: `Yours · ${new Date(photo.takenAt).toLocaleString()}` };
}

/**
 * Side-by-side "Aim for" / "Yours" panel for one step (step = -1 for the finished cake).
 */
export function ComparePanel({
  recipe,
  step,
  photoId,
  look,
  large,
}: {
  recipe: Recipe;
  step: number;
  photoId?: string;
  look?: string;
  large?: boolean;
}) {
  const t = useT();
  const mine = useMyPhotos(recipe.id).filter((p) => p.step === step);
  const latest = mine[0];
  const [viewer, setViewer] = useState<LightboxItem[] | null>(null);
  const ref = photoId ? refItem(photoId, 'Aim for') : null;
  const both = [ref, latest ? mineItem(latest) : null].filter((x): x is LightboxItem => !!x);

  return (
    <section className="rounded-3xl border border-line bg-surface p-3">
      <div className="mb-2 flex items-center justify-between gap-2 px-1">
        <h2 className="text-sm font-bold tracking-wide text-muted uppercase">{ref ? t('Compare') : t('Your progress')}</h2>
        {both.length > 1 && (
          <button
            type="button"
            onClick={() => setViewer(both)}
            className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-3 py-1 text-sm font-semibold"
          >
            <Eye className="size-4" aria-hidden /> {t('Side by side')}
          </button>
        )}
      </div>

      <div className={cn('grid gap-2', ref ? 'grid-cols-2' : 'grid-cols-1')}>
        {ref && photoId && (
          <figure className="min-w-0">
            <button type="button" onClick={() => setViewer([ref])} className="block w-full overflow-hidden rounded-2xl" aria-label="Enlarge reference photo">
              <PhotoImg id={photoId} className="aspect-[4/3] w-full" sizes="(min-width: 768px) 360px, 50vw" />
            </button>
            <figcaption className="mt-1 px-1 text-xs font-bold text-accent uppercase">{t('Aim for')}</figcaption>
          </figure>
        )}
        <figure className="min-w-0">
          {latest ? (
            <button type="button" onClick={() => setViewer([mineItem(latest)])} className="block w-full overflow-hidden rounded-2xl" aria-label="Enlarge your photo">
              <img src={latest.url} alt="Your photo of this step" className="aspect-[4/3] w-full bg-surface-2 object-cover" />
            </button>
          ) : (
            <SnapButton
              recipeId={recipe.id}
              step={step}
              className={cn(
                'flex aspect-[4/3] w-full flex-col items-center justify-center gap-1 rounded-2xl border-2 border-dashed border-line text-muted transition hover:border-accent hover:text-accent',
                large ? 'text-lg' : 'text-sm',
              )}
            >
              <ImagePlus className="size-8" aria-hidden />
              <span className="font-bold">{t('Snap yours')}</span>
              <span className="text-xs">{t('to compare')}</span>
            </SnapButton>
          )}
          <figcaption className="mt-1 flex items-center justify-between gap-1 px-1 text-xs font-bold uppercase">
            <span>{t('Yours')}</span>
            {latest && (
              <SnapButton
                recipeId={recipe.id}
                step={step}
                label="Retake"
                className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2 py-0.5 normal-case"
              >
                <Camera className="size-3.5" aria-hidden /> {t('Retake')}
              </SnapButton>
            )}
          </figcaption>
        </figure>
      </div>

      {look && (
        <p className={cn('mt-2 px-1', large ? 'text-lg' : 'text-sm')}>
          <strong className="text-accent">{t('Look for: ')}</strong>
          {look}
        </p>
      )}
      {photoId && <PhotoCredit id={photoId} className="mt-1 px-1" />}
      {viewer && <Lightbox items={viewer} onClose={() => setViewer(null)} />}
    </section>
  );
}

/** Gallery of every photo the baker has taken for a recipe. */
export function MyBakesGallery({ recipe }: { recipe: Recipe }) {
  const t = useT();
  const photos = useMyPhotos(recipe.id);
  const [viewer, setViewer] = useState<LightboxItem[] | null>(null);
  if (!photos.length) return null;

  const stepLabel = (step: number) => (step < 0 ? 'Finished cake' : `Step ${step + 1}: ${recipe.steps[step]?.title ?? ''}`);

  return (
    <section>
      <h2 className="mb-1 font-display text-xl font-bold">{t('Your bakes')}</h2>
      <p className="mb-3 text-sm text-muted">Photos you took while baking. Stored only on this device. Tap one to compare it.</p>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((p) => {
          const refId = p.step < 0 ? recipe.photo : recipe.steps[p.step]?.photo;
          const ref = refId ? refItem(refId, 'Aim for') : null;
          return (
            <li key={p.id} className="relative">
              <button
                type="button"
                onClick={() => setViewer(ref ? [ref, mineItem(p)] : [mineItem(p)])}
                className="block w-full overflow-hidden rounded-2xl"
                aria-label={`View ${stepLabel(p.step)}`}
              >
                <img src={p.url} alt={stepLabel(p.step)} className="aspect-square w-full bg-surface-2 object-cover" />
              </button>
              <p className="mt-1 line-clamp-1 text-xs font-semibold">{stepLabel(p.step)}</p>
              <p className="text-xs text-muted">{new Date(p.takenAt).toLocaleDateString()}</p>
              <IconButton
                label="Delete photo"
                onClick={() => void deleteMyPhoto(recipe.id, p.id)}
                className="absolute top-1 right-1 size-9 bg-black/50 text-white hover:bg-black/70"
              >
                <Trash className="size-4" />
              </IconButton>
            </li>
          );
        })}
      </ul>
      {viewer && <Lightbox items={viewer} onClose={() => setViewer(null)} />}
    </section>
  );
}

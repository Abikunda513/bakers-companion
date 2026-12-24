// Real reference photos (bundled from Unsplash and Wikimedia Commons, see src/data/photos.ts)
// plus a full-screen viewer for comparing them with the baker's own photos.

import { useEffect, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { PHOTOS, photoUrl } from '../data/photos';
import { cn } from './ui';

/**
 * A reference photo. The browser picks a file that is sharp on its screen; offline it falls back to
 * the small one, which is always cached. Cards use size "sm", which stops at the medium file to save data.
 */
export function PhotoImg({
  id,
  size = 'lg',
  sizes = size === 'sm' ? '(min-width: 1024px) 330px, (min-width: 640px) 50vw, 100vw' : '(min-width: 768px) 720px, 100vw',
  className,
}: {
  id: string;
  size?: 'sm' | 'lg';
  sizes?: string;
  className?: string;
}) {
  const photo = PHOTOS[id];
  const [fallback, setFallback] = useState(false);
  if (!photo) return null;
  const sm = photoUrl(photo, 'sm');
  const md = photoUrl(photo, 'md');
  const lg = photoUrl(photo, 'lg');
  return (
    <img
      src={fallback ? sm : size === 'sm' ? md : lg}
      srcSet={fallback ? undefined : `${sm} 480w, ${md} 800w${size === 'lg' ? `, ${lg} 1200w` : ''}`}
      sizes={fallback ? undefined : sizes}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading="lazy"
      decoding="async"
      onError={() => setFallback(true)}
      // The small copy is already saved on the device, so it shows at once while the sharp one loads.
      style={{ backgroundImage: `url(${sm})` }}
      className={cn('bg-surface-2 bg-cover bg-center object-cover', className)}
    />
  );
}

/** Attribution line required by the photo's Creative Commons licence. */
export function PhotoCredit({ id, className }: { id: string; className?: string }) {
  const photo = PHOTOS[id];
  if (!photo) return null;
  return (
    <p className={cn('text-[0.7rem] leading-tight text-muted', className)}>
      Photo:{' '}
      <a href={photo.source} target="_blank" rel="noreferrer" className="underline decoration-dotted">
        {photo.author}
      </a>
      , {photo.license}
    </p>
  );
}

export interface LightboxItem {
  src: string;
  alt: string;
  label: string;
  caption?: ReactNode;
}

/** Full-screen viewer. With two items it shows them side by side (stacked on narrow phones in portrait). */
export function Lightbox({ items, onClose }: { items: LightboxItem[]; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label="Photo viewer" className="fixed inset-0 z-50 flex flex-col bg-black/95 text-white" onClick={onClose}>
      <div className="flex justify-end p-2 pt-[calc(0.5rem+env(safe-area-inset-top))]">
        <button
          type="button"
          autoFocus
          aria-label="Close photo viewer"
          onClick={onClose}
          className="inline-flex size-12 items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
        >
          <X className="size-6" />
        </button>
      </div>
      <div
        className={cn(
          'grid min-h-0 flex-1 gap-2 p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]',
          items.length > 1 && 'grid-rows-2 landscape:grid-cols-2 landscape:grid-rows-1',
        )}
      >
        {items.map((item) => (
          <figure key={item.src} className="flex min-h-0 flex-col" onClick={(e) => e.stopPropagation()}>
            <figcaption className="mb-1 text-sm font-bold tracking-wide uppercase opacity-80">{item.label}</figcaption>
            <img src={item.src} alt={item.alt} className="min-h-0 flex-1 rounded-xl object-contain" />
            {item.caption && <div className="mt-1 text-xs opacity-70">{item.caption}</div>}
          </figure>
        ))}
      </div>
    </div>
  );
}

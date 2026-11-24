// Tap-to-play YouTube guide. Shows a thumbnail first and only loads the
// (privacy-enhanced, youtube-nocookie.com) player when tapped, so pages stay
// fast and no YouTube cookies are set until the baker asks for the video.

import { useState } from 'react';
import { CirclePlay, ExternalLink, Play, WifiOff } from 'lucide-react';
import { VIDEOS } from '../data/videos';
import { useOnline } from '../lib/hooks';
import { useT } from '../i18n';
import { cn } from './ui';

export function VideoPlayer({ id, label, className }: { id: string; label?: string; className?: string }) {
  const t = useT();
  const video = VIDEOS[id];
  const online = useOnline();
  const [playing, setPlaying] = useState(false);
  if (!video) return null;

  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;
  return (
    <figure className={cn('overflow-hidden rounded-3xl border border-line bg-surface', className)}>
      <div className="relative aspect-video bg-black">
        {playing && online ? (
          <iframe
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            disabled={!online}
            aria-label={online ? `Play video: ${video.title}` : 'Videos need an internet connection'}
            className="group absolute inset-0 flex items-center justify-center disabled:cursor-not-allowed"
          >
            <img
              src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className={cn('absolute inset-0 size-full object-cover transition', !online && 'opacity-40 grayscale')}
            />
            {online ? (
              <span className="relative flex size-16 items-center justify-center rounded-full bg-accent text-accent-ink shadow-lg transition group-hover:scale-110">
                <Play className="ml-1 size-8 fill-current" aria-hidden />
              </span>
            ) : (
              <span className="relative flex items-center gap-2 rounded-full bg-black/70 px-4 py-2 text-sm font-semibold text-white">
                <WifiOff className="size-4" aria-hidden /> {t('Videos need internet')}
              </span>
            )}
            <span className="absolute right-2 bottom-2 rounded bg-black/75 px-1.5 py-0.5 text-xs font-bold text-white tabular-nums">
              {video.length}
            </span>
          </button>
        )}
      </div>
      <figcaption className="flex items-start gap-2 p-3">
        <CirclePlay className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
        <div className="min-w-0 flex-1">
          {label && (
            <p className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-accent uppercase">
              {label}
              {video.lang === 'rw' && (
                <span className="rounded bg-accent px-1.5 py-px text-[0.65rem] text-accent-ink normal-case">Ikinyarwanda</span>
              )}
            </p>
          )}
          <p className="line-clamp-2 font-semibold">{video.title}</p>
          <p className="text-sm text-muted">
            {video.channel} {t('on YouTube')}
          </p>
          {video.note && <p className="mt-1 text-xs text-warn">{video.note}</p>}
        </div>
        <a
          href={watchUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Open on YouTube"
          title="Open on YouTube"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-surface-2"
        >
          <ExternalLink className="size-4" aria-hidden />
        </a>
      </figcaption>
    </figure>
  );
}

/** A collapsed "Watch: …" row that expands into the player. Used on steps. */
export function StepVideo({ id, large }: { id: string; large?: boolean }) {
  const t = useT();
  const video = VIDEOS[id];
  const [open, setOpen] = useState(false);
  if (!video) return null;
  if (open) return <VideoPlayer id={id} label="Technique video" />;
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={cn(
        'flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-2 pr-3 text-left transition hover:border-accent',
        large ? 'text-base' : 'text-sm',
      )}
    >
      <span className="relative block aspect-video w-24 shrink-0 overflow-hidden rounded-xl bg-black">
        <img src={`https://i.ytimg.com/vi/${video.youtubeId}/mqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover" />
        <Play className="absolute inset-0 m-auto size-6 fill-white text-white drop-shadow" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xs font-bold tracking-wide text-accent uppercase">{t('Watch the technique')} · {video.length}</span>
        <span className="line-clamp-2 font-semibold">{video.title}</span>
      </span>
    </button>
  );
}

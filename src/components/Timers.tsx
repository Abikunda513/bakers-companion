// Multi-timer UI: a watcher that fires alarms, and a dock of live timer chips.

import { useEffect, type ReactNode } from 'react';
import { BellRing, Pause, Play, Plus, RotateCcw, X } from 'lucide-react';
import { timerRemaining, useStore, type Timer } from '../store/useStore';
import { buzz, chime, notify } from '../lib/alarm';
import { useNow, useWakeLock } from '../lib/hooks';
import { formatClock } from '../lib/time';
import { cn } from './ui';
import { useT } from '../i18n';

/**
 * Mounted once at the app root. Checks running timers (by absolute end time),
 * marks them done, and rings until every finished timer is dismissed.
 */
export function TimerWatcher() {
  const timers = useStore((s) => s.timers);
  const markDone = useStore((s) => s.markDone);
  const keepAwake = useStore((s) => s.settings.keepAwake);
  const sound = useStore((s) => s.settings.sound);
  const anyRunning = timers.some((t) => t.status === 'running');
  const anyDone = timers.some((t) => t.status === 'done');

  // Keep the screen on while something is timing.
  useWakeLock(keepAwake && anyRunning);

  useEffect(() => {
    if (!anyRunning) return;
    const check = () => {
      const now = Date.now();
      const due = useStore.getState().timers.filter((t) => t.status === 'running' && t.endAt !== null && t.endAt <= now);
      if (!due.length) return;
      markDone(due.map((t) => t.id));
      if (useStore.getState().settings.vibrate) buzz();
      if (document.visibilityState !== 'visible') {
        void notify('⏰ Timer done', due.map((t) => t.label).join(', '));
      }
    };
    check();
    const id = window.setInterval(check, 500);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', check);
    };
  }, [anyRunning, markDone]);

  // Ring every few seconds (for up to 3 minutes) until dismissed.
  useEffect(() => {
    if (!anyDone || !sound) return;
    chime();
    const ring = window.setInterval(chime, 2500);
    const stop = window.setTimeout(() => window.clearInterval(ring), 3 * 60_000);
    return () => {
      window.clearInterval(ring);
      window.clearTimeout(stop);
    };
  }, [anyDone, sound]);

  return null;
}

function TimerChip({ timer, now }: { timer: Timer; now: number }) {
  const t = useT();
  const { pauseTimer, resumeTimer, restartTimer, addTime, removeTimer } = useStore.getState();
  const remaining = timerRemaining(timer, now);
  const done = timer.status === 'done';
  const progress = done ? 1 : 1 - remaining / Math.max(1, timer.durationMs);

  return (
    <div
      role="timer"
      aria-label={`${timer.label}: ${done ? 'done' : formatClock(remaining)}`}
      className={cn(
        'relative flex min-w-56 shrink-0 items-center gap-2 overflow-hidden rounded-2xl border p-2 pl-3 shadow-sm',
        done ? 'animate-pulse border-danger bg-danger text-danger-ink' : 'border-line bg-surface',
      )}
    >
      {!done && (
        <span
          aria-hidden
          className="absolute inset-y-0 left-0 bg-accent/12 transition-[width] duration-300"
          style={{ width: `${progress * 100}%` }}
        />
      )}
      <div className="relative min-w-0 flex-1">
        <div className={cn('truncate text-xs font-semibold', done ? '' : 'text-muted')}>{timer.label}</div>
        <div className="flex items-center gap-1 text-2xl font-bold tabular-nums">
          {done ? (
            <>
              <BellRing className="size-5" /> {t('Done!')}
            </>
          ) : (
            formatClock(remaining)
          )}
        </div>
      </div>
      <div className="relative flex items-center">
        {timer.status === 'running' && (
          <ChipButton label={t('Pause')} onClick={() => pauseTimer(timer.id)}>
            <Pause className="size-5" />
          </ChipButton>
        )}
        {timer.status === 'paused' && (
          <ChipButton label={t('Resume')} onClick={() => resumeTimer(timer.id)}>
            <Play className="size-5" />
          </ChipButton>
        )}
        {done ? (
          <ChipButton label={t('Restart')} onClick={() => restartTimer(timer.id)}>
            <RotateCcw className="size-5" />
          </ChipButton>
        ) : null}
        <ChipButton label={t('Add 1 minute')} onClick={() => addTime(timer.id, 60_000)}>
          <Plus className="size-4" />
          <span className="text-xs font-bold">1m</span>
        </ChipButton>
        <ChipButton label={done ? t('Dismiss') : t('Remove timer')} onClick={() => removeTimer(timer.id)}>
          <X className="size-5" />
        </ChipButton>
      </div>
    </div>
  );
}

function ChipButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-xl px-1 transition hover:bg-black/10 focus-visible:outline-3 focus-visible:outline-accent"
    >
      {children}
    </button>
  );
}

/** Horizontal strip of all active timers. Renders nothing when there are none. */
export function TimerDock({ className }: { className?: string }) {
  const timers = useStore((s) => s.timers);
  const now = useNow(timers.some((t) => t.status === 'running'));
  if (!timers.length) return null;
  return (
    <div className={cn('no-scrollbar flex gap-2 overflow-x-auto', className)} aria-label="Active timers">
      {timers.map((t) => (
        <TimerChip key={t.id} timer={t} now={now} />
      ))}
    </div>
  );
}

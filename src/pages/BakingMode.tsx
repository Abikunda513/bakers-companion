// Interactive Baking Mode: one large, distraction-free step at a time, with
// scaled ingredients for that step, one-tap timers and a screen wake lock.
// Navigate with the big buttons, swipe left/right, or arrow keys.

import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flame,
  Lightbulb,
  ListChecks,
  MonitorPlay,
  PartyPopper,
  Play,
  Timer as TimerIcon,
  X,
} from 'lucide-react';
import { getRecipe, ingredientId } from '../data/recipes';
import { useStore } from '../store/useStore';
import { useRecipeScale } from '../lib/useRecipeScale';
import { useWakeLock } from '../lib/hooks';
import { unlockAudio } from '../lib/alarm';
import { renderTokens } from '../lib/text';
import { formatMinutes } from '../lib/time';
import { FAN_OFFSET_C, formatTemp } from '../lib/units';
import { formatFactor } from '../lib/scale';
import type { Recipe, RecipeIngredient } from '../types';
import { IngredientList, IngredientRow } from '../components/IngredientList';
import { TimerDock } from '../components/Timers';
import { ComparePanel } from '../components/Compare';
import { StepVideo, VideoPlayer } from '../components/VideoPlayer';
import { useT } from '../i18n';
import { cookWords, ovenStepIndex } from '../lib/phases';
import { classOf } from '../data/meta';
import { PHOTOS, photoUrl } from '../data/photos';
import { UnitToggle } from '../components/UnitToggle';
import { Button, IconButton, buttonClass, cn } from '../components/ui';

export default function BakingMode() {
  const { id } = useParams();
  const recipe = getRecipe(id);
  if (!recipe) return <Navigate to="/" replace />;
  return <Baking key={recipe.id} recipe={recipe} />;
}

function Baking({ recipe }: { recipe: Recipe }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const settings = useStore((s) => s.settings);
  const timers = useStore((s) => s.timers);
  const addTimer = useStore((s) => s.addTimer);
  const setProgress = useStore((s) => s.setProgress);
  const clearProgress = useStore((s) => s.clearProgress);
  const { factor } = useRecipeScale(recipe);
  const wake = useWakeLock(settings.keepAwake);
  const tr = useT();

  const total = recipe.steps.length;
  const [step, setStep] = useState(() => {
    const n = Number(params.get('step'));
    return Number.isFinite(n) && n >= 1 ? Math.min(n - 1, total - 1) : 0;
  });
  const [finished, setFinished] = useState(false);
  const [showIngredients, setShowIngredients] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [prepped, setPrepped] = useState<Record<string, boolean>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);

  const current = recipe.steps[step];
  const byId = useMemo(() => {
    const map = new Map<string, RecipeIngredient>();
    recipe.groups.forEach((g) => g.items.forEach((i) => map.set(ingredientId(i), i)));
    return map;
  }, [recipe]);

  // Warm the cache with this recipe's large photos so they still show if Wi-Fi drops mid-bake.
  useEffect(() => {
    if (!navigator.onLine) return;
    const ids = [recipe.photo, ...recipe.steps.map((s) => s.photo)].filter((x): x is string => !!x);
    for (const id of new Set(ids)) {
      const p = PHOTOS[id];
      if (p) void fetch(photoUrl(p, 'lg')).catch(() => {});
    }
  }, [recipe]);

  // Save progress so "Resume" works, and move focus to the new step for screen readers.
  useEffect(() => {
    if (!finished) setProgress(recipe.id, step);
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [step, finished, recipe.id, setProgress]);

  const go = useCallback(
    (delta: number) => {
      if (delta > 0 && step === total - 1) {
        setFinished(true);
        clearProgress(recipe.id);
        return;
      }
      setStep((s) => Math.min(total - 1, Math.max(0, s + delta)));
    },
    [step, total, clearProgress, recipe.id],
  );

  // Keyboard: ← → and space.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (showIngredients || showVideo) {
        if (e.key === 'Escape') {
          setShowIngredients(false);
          setShowVideo(false);
        }
        return;
      }
      if (finished) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || (e.key === ' ' && tag !== 'BUTTON')) {
        e.preventDefault();
        go(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, showIngredients, showVideo, finished]);

  // Swipe gestures (handy with floury fingers).
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 70 && Math.abs(dy) < 50) go(dx < 0 ? 1 : -1);
  };

  const exit = () => navigate(`/cake/${recipe.id}`);
  const units = { temp: settings.temp, length: settings.length };

  // Where are we relative to the oven?
  const ovenIdx = ovenStepIndex(recipe);
  const words = cookWords(recipe);
  const toOven = ovenIdx - step;
  const phaseText =
    ovenIdx < 0
      ? ''
      : toOven > 1
        ? tr(words.until, { n: toOven })
        : toOven === 1
          ? tr(words.next)
          : toOven === 0
            ? tr(words.now)
            : tr(words.done);

  if (finished) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-bg px-4 py-8 text-center">
        <PartyPopper className="size-16 text-accent" aria-hidden />
        <div>
          <h1 className="font-display text-4xl font-extrabold">{tr('{name} complete!', { name: recipe.name })}</h1>
          <p className="mt-2 text-lg text-muted">
            {settings.lang === 'rw'
              ? `Fata ifoto y’ibyo watetse urebe uko bisa n’icyo wari ugamije.${classOf(recipe) === 'snacks' ? '' : ' Reka bikonje neza mbere yo gukata.'}`
              : `Take a photo of yours and see how it compares.${classOf(recipe) === 'cakes' ? ' Let it cool completely before slicing.' : ''}`}
          </p>
        </div>
        <div className="w-full max-w-xl text-left">
          <ComparePanel recipe={recipe} step={-1} photoId={recipe.photo} look={recipe.look} large />
        </div>
        <TimerDock className="w-full max-w-xl justify-center" />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg" onClick={exit}>
            {tr('Back to recipe')}
          </Button>
          <Button size="lg" variant="secondary" onClick={() => navigate('/')}>
            {tr('Bake something else')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-bg" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-line bg-bg/95 pt-[env(safe-area-inset-top)] backdrop-blur">
        <div className="mx-auto flex h-16 max-w-3xl items-center gap-2 px-3">
          <IconButton label={tr('Exit Baking Mode')} onClick={exit}>
            <X className="size-6" />
          </IconButton>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-muted">
              {recipe.name}
              {Math.abs(factor - 1) > 0.001 && ` · ×${formatFactor(factor)}`}
            </p>
            <p className="truncate font-bold">{tr('Step {n} of {total}', { n: step + 1, total })}</p>
          </div>
          {settings.keepAwake && wake.supported && (
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold',
                wake.active ? 'bg-ok/15 text-ok' : 'bg-surface-2 text-muted',
              )}
              title={wake.active ? 'Screen will stay on' : 'Screen may turn off'}
            >
              {wake.active ? <Eye className="size-4" aria-hidden /> : <EyeOff className="size-4" aria-hidden />}
              <span className="hidden sm:inline">{wake.active ? tr('Screen stays on') : tr('Screen may sleep')}</span>
            </span>
          )}
          {(recipe.video || recipe.videoRw) && (
            <IconButton label={tr('Watch the video guide')} onClick={() => setShowVideo(true)} className="bg-surface-2">
              <MonitorPlay className="size-5" />
            </IconButton>
          )}
          <button
            type="button"
            onClick={() => setShowIngredients(true)}
            className={buttonClass('secondary', 'sm')}
          >
            <ListChecks className="size-5" aria-hidden />
            <span className="hidden sm:inline">{tr('Ingredients')}</span>
          </button>
        </div>
        {/* Progress, with the oven step marked by a flame */}
        <div className="mx-auto flex max-w-3xl items-center gap-1 px-3 pb-2" aria-hidden>
          {recipe.steps.map((s, i) =>
            i === ovenIdx ? (
              <button
                key={s.title}
                type="button"
                tabIndex={-1}
                onClick={() => setStep(i)}
                title={tr(words.into)}
                className={cn(
                  'flex h-5 w-7 shrink-0 items-center justify-center rounded-full transition',
                  i <= step ? 'bg-accent text-accent-ink' : 'bg-accent-soft text-accent',
                )}
              >
                <Flame className="size-3.5" />
              </button>
            ) : (
              <button
                key={s.title}
                type="button"
                tabIndex={-1}
                onClick={() => setStep(i)}
                className={cn('h-2 flex-1 rounded-full transition', i <= step ? 'bg-accent' : 'bg-line')}
              />
            ),
          )}
        </div>
      </header>

      {/* Step card */}
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-6" aria-live="polite">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-bold tracking-widest text-accent uppercase">{tr('Step {n}', { n: step + 1 })}</p>
            {phaseText && (
              <span
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-sm font-bold',
                  toOven === 0 ? 'bg-accent text-accent-ink' : toOven > 0 ? 'bg-accent-soft text-accent' : 'bg-surface-2 text-muted',
                )}
              >
                <Flame className="size-4" aria-hidden />
                {phaseText}
              </span>
            )}
          </div>
          <h1 ref={headingRef} tabIndex={-1} className="font-display text-3xl leading-tight font-extrabold outline-none sm:text-4xl">
            {current.title}
          </h1>
          {current.ovenC && (
            <p className="inline-flex items-center gap-2 rounded-2xl bg-accent-soft px-4 py-2 text-lg font-bold text-accent">
              <Flame className="size-5" aria-hidden />
              {tr('Oven {temp}', { temp: formatTemp(current.ovenC, settings.temp, true) })}
              <span className="font-semibold opacity-80">
                · fan {formatTemp(current.ovenC - FAN_OFFSET_C, settings.temp, true)}
              </span>
            </p>
          )}
          <p className="text-2xl leading-relaxed sm:text-3xl sm:leading-relaxed">{renderTokens(current.text, units)}</p>
        </div>

        {current.uses && current.uses.length > 0 && (
          <section className="rounded-3xl border border-line bg-surface p-4">
            <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold tracking-wide text-muted uppercase">{tr('You’ll need')}</h2>
              <UnitToggle />
            </div>
            <ul className="divide-y divide-line">
              {current.uses.map((uid) => {
                const ing = byId.get(uid);
                return ing ? <IngredientRow key={uid} ing={ing} factor={factor} measure={settings.measure} large /> : null;
              })}
            </ul>
          </section>
        )}

        {current.timers && current.timers.length > 0 && (
          <section className="space-y-2">
            {Math.abs(factor - 1) > 0.001 && !recipe.cook && current.timers.some((t) => t.kind === 'bake') && (
              <p className="text-sm text-warn">{tr('Scaled recipe: bake times may differ. Check with a skewer.')}</p>
            )}
            <div className="flex flex-wrap gap-3">
              {current.timers.map((t) => {
                const running = timers.find((x) => x.recipeId === recipe.id && x.label === t.label && x.status !== 'done');
                return (
                  <Button
                    key={t.label}
                    size="xl"
                    variant={running ? 'secondary' : 'primary'}
                    disabled={!!running}
                    onClick={() => {
                      unlockAudio();
                      addTimer({ label: t.label, minutes: t.minutes, kind: t.kind, recipeId: recipe.id });
                    }}
                  >
                    {running ? <TimerIcon className="size-6" aria-hidden /> : <Play className="size-6" aria-hidden />}
                    {running ? `${t.label} running` : `${t.label} · ${formatMinutes(t.minutes)}`}
                  </Button>
                );
              })}
            </div>
          </section>
        )}

        <ComparePanel key={step} recipe={recipe} step={step} photoId={current.photo} look={current.look} large />

        {current.video && <StepVideo key={`v-${step}`} id={current.video} large />}

        {current.tip && (
          <p className="flex gap-3 rounded-3xl bg-warn/10 p-4 text-lg text-warn">
            <Lightbulb className="mt-1 size-5 shrink-0" aria-hidden />
            <span>{current.tip}</span>
          </p>
        )}
      </main>

      {/* Bottom: timers + navigation */}
      <footer className="bottom-bar sticky bottom-0 z-20 border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <TimerDock className="mx-auto max-w-3xl px-3 pt-2" />
        <div className="mx-auto flex max-w-3xl gap-3 p-3">
          <Button size="xl" variant="secondary" onClick={() => go(-1)} disabled={step === 0} className="w-1/3">
            <ChevronLeft className="size-7" aria-hidden />
            <span className="hidden sm:inline">{tr('Back')}</span>
          </Button>
          <Button size="xl" onClick={() => go(1)} className="flex-1">
            {step === total - 1 ? tr('Finish') : tr('Next step')}
            <ChevronRight className="size-7" aria-hidden />
          </Button>
        </div>
      </footer>

      {/* Full video guide */}
      {showVideo && (recipe.video || recipe.videoRw) && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 sm:items-center" onClick={() => setShowVideo(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Video guide"
            className="max-h-[90dvh] w-full max-w-2xl space-y-3 overflow-y-auto rounded-t-3xl bg-surface p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">{tr('Video guide')}</h2>
              <IconButton label={tr('Close video')} onClick={() => setShowVideo(false)} autoFocus>
                <X className="size-6" />
              </IconButton>
            </div>
            {settings.lang === 'rw' && recipe.videoRw && <VideoPlayer id={recipe.videoRw} label={tr('Video in Kinyarwanda')} />}
            {recipe.video && <VideoPlayer id={recipe.video} label={tr('Video guide')} />}
            {settings.lang !== 'rw' && recipe.videoRw && <VideoPlayer id={recipe.videoRw} label={tr('Video in Kinyarwanda')} />}
          </div>
        </div>
      )}

      {/* Ingredients sheet (mise en place checklist) */}
      {showIngredients && (
        <div className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 sm:items-center" onClick={() => setShowIngredients(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="All ingredients"
            className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-surface p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-bold">{tr('Ingredients')}</h2>
              <IconButton label={tr('Close ingredients')} onClick={() => setShowIngredients(false)} autoFocus>
                <X className="size-6" />
              </IconButton>
            </div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-sm text-muted">{tr('Tick each one as you measure it out.')}</p>
              <UnitToggle />
            </div>
            <IngredientList
              recipe={recipe}
              factor={factor}
              measure={settings.measure}
              isChecked={(ing) => !!prepped[ingredientId(ing)]}
              onToggle={(ing) => setPrepped((p) => ({ ...p, [ingredientId(ing)]: !p[ingredientId(ing)] }))}
              checkLabel="Measured"
              large
            />
          </div>
        </div>
      )}
    </div>
  );
}

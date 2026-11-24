import type { ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { ArrowLeft, Check, ChefHat, Clock, Flame, Play, ShoppingBasket, Target, Timer as TimerIcon, Users } from 'lucide-react';
import { VideoPlayer } from '../components/VideoPlayer';
import { getRecipe } from '../data/recipes';
import { INGREDIENTS, pantryKey } from '../data/ingredients';
import { panLabel } from '../data/pans';
import { useStore } from '../store/useStore';
import { useRecipeScale } from '../lib/useRecipeScale';
import { scaledServings } from '../lib/scale';
import { renderTokens } from '../lib/text';
import { formatMinutes } from '../lib/time';
import { FAN_OFFSET_C, formatTemp } from '../lib/units';
import type { Recipe } from '../types';
import { DifficultyBadge, TypeBadge } from '../components/badges';
import { IngredientList } from '../components/IngredientList';
import { FavoriteButton, RecipeHero } from '../components/RecipeCard';
import { ScalePicker } from '../components/ScalePicker';
import { UnitToggle } from '../components/UnitToggle';
import { Button, Card, IconButton, SectionTitle, buttonClass } from '../components/ui';
import { MyBakesGallery } from '../components/Compare';
import { PhotoCredit, PhotoImg } from '../components/Photo';
import NotFound from './NotFound';

export default function CakeDetail() {
  const { id } = useParams();
  const recipe = getRecipe(id);
  if (!recipe) return <NotFound />;
  return <Detail recipe={recipe} />;
}

function Detail({ recipe }: { recipe: Recipe }) {
  const navigate = useNavigate();
  const settings = useStore((s) => s.settings);
  const pantry = useStore((s) => s.pantry);
  const togglePantry = useStore((s) => s.togglePantry);
  const setPantry = useStore((s) => s.setPantry);
  const addToShopping = useStore((s) => s.addToShopping);
  const shoppingEntry = useStore((s) => s.shopping.find((e) => e.recipeId === recipe.id));
  const progress = useStore((s) => s.progress[recipe.id]);
  const { scale, factor } = useRecipeScale(recipe);

  const keys = [...new Set(recipe.groups.flatMap((g) => g.items.map((i) => pantryKey(i.item))))].filter(
    (k) => !INGREDIENTS[k]?.staple,
  );
  const missing = keys.filter((k) => !pantry[k]).length;
  const units = { temp: settings.temp, length: settings.length };
  const oven = formatTemp(recipe.ovenC, settings.temp, true);
  const fan = formatTemp(recipe.ovenC - FAN_OFFSET_C, settings.temp, true);
  const resumeStep = progress && progress.step > 0 ? progress.step : 0;
  const inList = shoppingEntry && Math.abs(shoppingEntry.factor - factor) < 0.001;

  const start = (step: number) => navigate(`/cake/${recipe.id}/bake${step ? `?step=${step + 1}` : ''}`);

  return (
    <article className="space-y-5">
      {/* Hero */}
      <div className="relative -mx-4 -mt-5 sm:mx-0 sm:mt-0 sm:overflow-hidden sm:rounded-3xl">
        <RecipeHero recipe={recipe} size="lg" className="h-64 sm:h-80" />
        <IconButton
          label="Back"
          onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}
          className="absolute top-3 left-3 bg-white/85 text-[#2a1a10] shadow-sm backdrop-blur hover:bg-white"
        >
          <ArrowLeft className="size-5" />
        </IconButton>
        <FavoriteButton id={recipe.id} name={recipe.name} className="absolute top-3 right-3" />
      </div>

      <header className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <TypeBadge type={recipe.type} />
          <DifficultyBadge difficulty={recipe.difficulty} />
          {recipe.flavors.map((f) => (
            <span key={f} className="rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-semibold text-muted">
              {f}
            </span>
          ))}
        </div>
        <h1 className="font-display text-3xl font-extrabold sm:text-4xl">{recipe.name}</h1>
        <p className="text-lg text-muted">{recipe.description}</p>
        {recipe.photo && <PhotoCredit id={recipe.photo} />}
      </header>

      {recipe.look && (
        <p className="flex gap-3 rounded-3xl bg-accent-soft p-4">
          <Target className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
          <span>
            <strong className="text-accent">Your goal: </strong>
            {recipe.look}
          </span>
        </p>
      )}

      {/* Quick facts */}
      <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Fact icon={<Clock className="size-5" />} label="Prep" value={formatMinutes(recipe.prepMin)} />
        <Fact icon={<TimerIcon className="size-5" />} label="Bake" value={formatMinutes(recipe.bakeMin)} />
        <Fact icon={<Flame className="size-5" />} label="Oven" value={settings.fanOven ? `${fan} fan` : oven} />
        {recipe.makes ? (
          <Fact
            icon={<Users className="size-5" />}
            label="Makes"
            value={`${scaledServings(recipe.makes.count, factor)} ${recipe.makes.label}`}
          />
        ) : (
          <Fact icon={<Users className="size-5" />} label="Serves" value={`about ${scaledServings(recipe.servings, factor)}`} />
        )}
      </dl>
      <p className="-mt-2 text-sm text-muted">
        Total time including cooling: {formatMinutes(recipe.totalMin)} · Pan:{' '}
        {recipe.panNote ?? `${recipe.pan.count} × ${panLabel(recipe.pan.id, settings.length)}`}
      </p>

      <div className="flex flex-col gap-2 sm:flex-row">
        <Button size="xl" className="flex-1" onClick={() => start(resumeStep)}>
          <ChefHat className="size-6" aria-hidden />
          {resumeStep ? `Resume at step ${resumeStep + 1}` : 'Start baking'}
        </Button>
        {resumeStep > 0 && (
          <Button size="xl" variant="secondary" onClick={() => start(0)}>
            Start over
          </Button>
        )}
      </div>

      {recipe.video && (
        <section aria-labelledby="watch-heading" className="space-y-2">
          <h2 id="watch-heading" className="font-display text-xl font-bold">
            Watch how it’s made
          </h2>
          <VideoPlayer id={recipe.video} label="Video guide" className="max-w-2xl" />
          <p className="text-xs text-muted">
            Video by its creator on YouTube. Their method may differ slightly, so follow the amounts in this app.
          </p>
        </section>
      )}

      <div className="grid gap-5 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5">
          <ScalePicker recipe={recipe} scale={scale} factor={factor} />

          <Card>
            <SectionTitle>Ingredients</SectionTitle>
            <div className="mb-3">
              <UnitToggle />
            </div>
            <p className="mb-2 text-sm text-muted">
              Tick what you already have in your pantry. Each ingredient shows scale grams, cups, tablespoons, teaspoons
              and ounces.
            </p>
            <IngredientList
              recipe={recipe}
              factor={factor}
              measure={settings.measure}
              isChecked={(ing) => !!pantry[pantryKey(ing.item)]}
              onToggle={(ing) => togglePantry(pantryKey(ing.item))}
              checkLabel="I have"
            />
            <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:items-center">
              <p className="flex-1 text-sm font-semibold">
                {missing ? `${missing} item${missing > 1 ? 's' : ''} to buy` : 'You have everything. Ready to bake!'}
              </p>
              {missing > 0 && (
                <Button size="sm" variant="ghost" onClick={() => setPantry(keys, true)}>
                  I have it all
                </Button>
              )}
              {inList ? (
                <Link to="/shopping" className={buttonClass('secondary', 'md')}>
                  <Check className="size-5" aria-hidden /> On shopping list
                </Link>
              ) : (
                <Button variant="secondary" onClick={() => addToShopping(recipe.id, factor)}>
                  <ShoppingBasket className="size-5" aria-hidden />
                  {shoppingEntry ? 'Update shopping list' : 'Add to shopping list'}
                </Button>
              )}
            </div>
          </Card>

          <Card>
            <SectionTitle>Equipment</SectionTitle>
            <ul className="list-disc space-y-1 pl-5">
              {recipe.equipment.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </Card>
        </div>

        <Card>
          <SectionTitle>Method</SectionTitle>
          <ol className="space-y-4">
            {recipe.steps.map((step, i) => (
              <li key={step.title} className="flex gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent-soft font-bold text-accent">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold">{step.title}</h3>
                  <p className="text-muted">{renderTokens(step.text, units)}</p>
                  {step.video && (
                    <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-xs font-bold text-accent">
                      <Play className="size-3 fill-current" aria-hidden /> Technique video in Baking Mode
                    </span>
                  )}
                  {step.photo && (
                    <PhotoImg id={step.photo} size="sm" className="mt-2 aspect-[4/3] w-44 rounded-xl" />
                  )}
                  {step.timers && (
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {step.timers.map((t) => (
                        <span key={t.label} className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2 py-0.5 text-xs font-semibold">
                          <TimerIcon className="size-3.5" aria-hidden /> {t.label} · {formatMinutes(t.minutes)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <Button size="lg" className="mt-5 w-full" onClick={() => start(resumeStep)}>
            <ChefHat className="size-5" aria-hidden /> {resumeStep ? 'Resume Baking Mode' : 'Open Baking Mode'}
          </Button>
        </Card>
      </div>

      <MyBakesGallery recipe={recipe} />
    </article>
  );
}

function Fact({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-3">
      <dt className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-muted uppercase">
        {icon}
        {label}
      </dt>
      <dd className="mt-0.5 text-lg font-bold">{value}</dd>
    </div>
  );
}

// Core domain types for Baker's Companion.
// Every ingredient amount is stored in GRAMS: that is the single source of
// truth for precision. Cups, ounces etc. are derived only for display.

export type CakeType =
  | 'celebration'
  | 'sponge'
  | 'chiffon'
  | 'pound'
  | 'layer'
  | 'cheesecake'
  | 'angel-food'
  | 'snack'
  | 'muffin'
  | 'bread'
  | 'cookie'
  /** Sweet pies and tarts (a kind of cake in the catalog). */
  | 'pie'
  /** Fried, pan-cooked and savoury snacks: chapati, mandazi, sambusa… */
  | 'bite';
/** How it is cooked when it isn't baked in an oven. */
export type CookMethod = 'fry' | 'pan';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type TimerKind = 'bake' | 'cool' | 'mix' | 'chill' | 'other';

export interface RecipeIngredient {
  /** Unique within the recipe; defaults to `item`. Steps reference this id. */
  id?: string;
  /** Key into the INGREDIENTS table (src/data/ingredients.ts). */
  item: string;
  /** Amount in grams. */
  g: number;
  note?: string;
  optional?: boolean;
}

export interface IngredientGroup {
  name: string;
  items: RecipeIngredient[];
}

export interface StepTimer {
  label: string;
  minutes: number;
  kind: TimerKind;
}

export interface RecipeStep {
  title: string;
  /**
   * Instruction text. Supports tokens rendered in the user's units:
   *   {{oven:180}}  oven temperature in °C (snapped to oven-dial values in °F)
   *   {{temp:43}}   any other temperature in °C
   *   {{len:20}}    a length in cm
   */
  text: string;
  /** Ingredient ids used in this step; shown (scaled) on the step card. */
  uses?: string[];
  timers?: StepTimer[];
  /** Oven temperature for this step, in °C. */
  ovenC?: number;
  tip?: string;
  /** Reference photo id (src/data/photos.ts) showing what this step should look like. */
  photo?: string;
  /** Visual cue to compare against: what "done right" looks like at this step. */
  look?: string;
  /** Technique video id (src/data/videos.ts) for this step. */
  video?: string;
}

export interface PanRef {
  id: string;
  count: number;
}

export interface Recipe {
  id: string;
  name: string;
  type: CakeType;
  /** Set for things cooked in oil or in a dry pan; baked in the oven when absent. */
  cook?: CookMethod;
  difficulty: Difficulty;
  description: string;
  flavors: string[];
  /** Two colours for the card gradient (shown while/if the photo can't load). */
  color: [string, string];
  /** Photo of the finished cake (id in src/data/photos.ts). */
  photo?: string;
  /** What the finished cake should look like inside and out. */
  look?: string;
  /** Guide video id (src/data/videos.ts). */
  video?: string;
  /** Kinyarwanda guide video id, when one exists. */
  videoRw?: string;
  servings: number;
  /** For things counted rather than sliced: "Makes 12 muffins". */
  makes?: { count: number; label: string };
  prepMin: number;
  bakeMin: number;
  totalMin: number;
  pan: PanRef;
  /** Human description when one pan id can't describe the setup (e.g. two tiers). */
  panNote?: string;
  /** Hide "change pan" scaling (multi-tier cakes). Multiplying still works. */
  noPanScaling?: boolean;
  /** Oven temperature in °C; 0 when `cook` is set. */
  ovenC: number;
  /** Oil temperature in °C, for `cook: 'fry'`. */
  oilC?: number;
  equipment: string[];
  groups: IngredientGroup[];
  steps: RecipeStep[];
}

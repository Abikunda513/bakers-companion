// Ingredient reference table.
//
// gPerCup values follow widely published baking weight charts (e.g. the
// King Arthur Baking ingredient weight chart). A US cup is 236.6 ml;
// 1 cup = 16 tbsp = 48 tsp. Weights are facts, so they are free to use.

export type Aisle = 'Baking' | 'Dairy & eggs' | 'Produce' | 'Pantry' | 'Nuts & dried fruit';

export const AISLES: Aisle[] = ['Baking', 'Dairy & eggs', 'Produce', 'Pantry', 'Nuts & dried fruit'];

export interface IngredientInfo {
  name: string;
  aisle: Aisle;
  /** Grams in one level US cup. Omit for things never measured by volume. */
  gPerCup?: number;
  /** Small amounts (leaveners, spices, extracts): prefer tsp/tbsp outside grams mode. */
  spoons?: boolean;
  /**
   * A natural "unit" for the ingredient. If `primary`, the count is the main
   * display (eggs); otherwise it is shown as a hint ("≈ 2 sticks").
   */
  each?: { g: number; label: string; plural: string; primary?: boolean };
  /** For shopping: this is part of another item (yolks come from eggs). */
  shopAs?: string;
  /** Never needs buying (tap water). Left off shopping lists. */
  staple?: boolean;
}

export const INGREDIENTS: Record<string, IngredientInfo> = {
  // Flours & starches
  'flour-ap': { name: 'All-purpose (plain) flour', aisle: 'Baking', gPerCup: 120 },
  'flour-cake': { name: 'Cake flour', aisle: 'Baking', gPerCup: 115 },
  'cracker-crumbs': { name: 'Graham cracker or digestive crumbs', aisle: 'Baking', gPerCup: 100 },

  // Sugars
  sugar: { name: 'Granulated sugar', aisle: 'Baking', gPerCup: 200 },
  'sugar-brown': { name: 'Light brown sugar (packed)', aisle: 'Baking', gPerCup: 213 },
  'sugar-icing': { name: 'Powdered (icing) sugar', aisle: 'Baking', gPerCup: 120 },

  // Leaveners, salt & flavourings
  'baking-powder': { name: 'Baking powder', aisle: 'Baking', gPerCup: 192, spoons: true },
  'baking-soda': { name: 'Baking soda (bicarbonate)', aisle: 'Baking', gPerCup: 288, spoons: true },
  'cream-of-tartar': { name: 'Cream of tartar', aisle: 'Baking', gPerCup: 144, spoons: true },
  salt: { name: 'Fine salt', aisle: 'Pantry', gPerCup: 288, spoons: true },
  vanilla: { name: 'Vanilla extract', aisle: 'Baking', gPerCup: 202, spoons: true },
  cinnamon: { name: 'Ground cinnamon', aisle: 'Pantry', gPerCup: 125, spoons: true },
  ginger: { name: 'Ground ginger', aisle: 'Pantry', gPerCup: 86, spoons: true },
  cocoa: { name: 'Unsweetened cocoa powder', aisle: 'Baking', gPerCup: 85 },
  'food-coloring': { name: 'Red food colouring (liquid)', aisle: 'Baking', gPerCup: 240, spoons: true },
  vinegar: { name: 'White vinegar', aisle: 'Pantry', gPerCup: 240, spoons: true },

  // Dairy & eggs
  butter: {
    name: 'Unsalted butter',
    aisle: 'Dairy & eggs',
    gPerCup: 227,
    each: { g: 113, label: 'stick', plural: 'sticks' },
  },
  egg: {
    name: 'Eggs',
    aisle: 'Dairy & eggs',
    each: { g: 50, label: 'large egg', plural: 'large eggs', primary: true },
  },
  'egg-yolk': {
    name: 'Egg yolks',
    aisle: 'Dairy & eggs',
    each: { g: 18, label: 'egg yolk', plural: 'egg yolks', primary: true },
    shopAs: 'egg',
  },
  'egg-white': {
    name: 'Egg whites',
    aisle: 'Dairy & eggs',
    gPerCup: 243,
    each: { g: 30, label: 'egg white', plural: 'egg whites', primary: true },
    shopAs: 'egg',
  },
  milk: { name: 'Whole milk', aisle: 'Dairy & eggs', gPerCup: 242 },
  buttermilk: { name: 'Buttermilk', aisle: 'Dairy & eggs', gPerCup: 242 },
  cream: { name: 'Heavy (double) cream', aisle: 'Dairy & eggs', gPerCup: 238 },
  'sour-cream': { name: 'Sour cream', aisle: 'Dairy & eggs', gPerCup: 230 },
  'cream-cheese': {
    name: 'Full-fat cream cheese',
    aisle: 'Dairy & eggs',
    gPerCup: 232,
    each: { g: 226, label: '8-oz block', plural: '8-oz blocks' },
  },

  // Liquids & pantry
  oil: { name: 'Neutral oil (vegetable or canola)', aisle: 'Pantry', gPerCup: 218 },
  water: { name: 'Water', aisle: 'Pantry', gPerCup: 237, staple: true },
  coffee: { name: 'Hot brewed coffee', aisle: 'Pantry', gPerCup: 237 },
  jam: { name: 'Raspberry jam', aisle: 'Pantry', gPerCup: 320 },

  // Produce
  lemon: {
    name: 'Lemons',
    aisle: 'Produce',
    each: { g: 100, label: 'lemon', plural: 'lemons', primary: true },
  },
  'lemon-zest': {
    name: 'Finely grated lemon zest',
    aisle: 'Produce',
    gPerCup: 96,
    spoons: true,
    each: { g: 6, label: 'lemon', plural: 'lemons' },
    shopAs: 'lemon',
  },
  'lemon-juice': {
    name: 'Fresh lemon juice',
    aisle: 'Produce',
    gPerCup: 242,
    each: { g: 45, label: 'lemon', plural: 'lemons' },
    shopAs: 'lemon',
  },
  banana: {
    name: 'Very ripe bananas, mashed',
    aisle: 'Produce',
    gPerCup: 225,
    each: { g: 115, label: 'medium banana', plural: 'medium bananas' },
  },
  carrot: {
    name: 'Carrots, finely grated',
    aisle: 'Produce',
    gPerCup: 100,
    each: { g: 75, label: 'medium carrot', plural: 'medium carrots' },
  },

  // Nuts
  walnuts: { name: 'Walnuts, chopped', aisle: 'Nuts & dried fruit', gPerCup: 113 },
};

/** The pantry/shopping key an ingredient belongs to (yolks → eggs, zest → lemons). */
export function pantryKey(item: string): string {
  return INGREDIENTS[item]?.shopAs ?? item;
}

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
    // Beaten egg by volume (about 3¼ tbsp per large egg).
    gPerCup: 243,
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

  orange: {
    name: 'Oranges',
    aisle: 'Produce',
    each: { g: 150, label: 'orange', plural: 'oranges', primary: true },
  },
  'orange-zest': {
    name: 'Finely grated orange zest',
    aisle: 'Produce',
    gPerCup: 96,
    spoons: true,
    each: { g: 8, label: 'orange', plural: 'oranges' },
    shopAs: 'orange',
  },
  blueberries: { name: 'Blueberries, fresh or frozen', aisle: 'Produce', gPerCup: 148 },
  cherries: { name: 'Pitted sour cherries (jarred), drained', aisle: 'Pantry', gPerCup: 155 },

  // Nuts & dried fruit
  walnuts: { name: 'Walnuts, chopped', aisle: 'Nuts & dried fruit', gPerCup: 113 },
  'ground-almonds': { name: 'Ground almonds (almond flour)', aisle: 'Nuts & dried fruit', gPerCup: 96 },
  raisins: { name: 'Raisins', aisle: 'Nuts & dried fruit', gPerCup: 150 },
  'dried-fruit': { name: 'Mixed dried fruit (raisins, sultanas, currants)', aisle: 'Nuts & dried fruit', gPerCup: 150 },
  'glace-cherries': { name: 'Glacé (candied) cherries, halved', aisle: 'Nuts & dried fruit', gPerCup: 160 },
  'mixed-peel': { name: 'Candied mixed peel', aisle: 'Nuts & dried fruit', gPerCup: 170 },

  // Breads & biscuits
  'flour-bread': { name: 'Strong white bread flour', aisle: 'Baking', gPerCup: 127 },
  yeast: {
    name: 'Instant (fast-action) dried yeast',
    aisle: 'Baking',
    gPerCup: 150,
    spoons: true,
    each: { g: 7, label: 'sachet', plural: 'sachets' },
  },
  oats: { name: 'Rolled oats', aisle: 'Baking', gPerCup: 90 },
  cornstarch: { name: 'Cornflour (cornstarch)', aisle: 'Baking', gPerCup: 112 },
  'golden-syrup': { name: 'Golden syrup (or honey)', aisle: 'Pantry', gPerCup: 340 },
  treacle: { name: 'Black treacle (or molasses)', aisle: 'Pantry', gPerCup: 336, spoons: true },
  'mixed-spice': { name: 'Mixed spice (or pumpkin pie spice)', aisle: 'Pantry', gPerCup: 110, spoons: true },

  // Chocolate, decorations & spirits
  'chocolate-chips': { name: 'Chocolate chips', aisle: 'Baking', gPerCup: 170 },
  'dark-chocolate': {
    name: 'Dark chocolate (50–70%)',
    aisle: 'Baking',
    gPerCup: 170,
    each: { g: 100, label: '100 g bar', plural: '100 g bars' },
  },
  sprinkles: { name: 'Rainbow sprinkles', aisle: 'Baking', gPerCup: 192 },
  brandy: { name: 'Brandy (or orange juice)', aisle: 'Pantry', gPerCup: 237 },
  kirsch: { name: 'Kirsch (or cherry juice from the jar)', aisle: 'Pantry', gPerCup: 237 },
};

/** The pantry/shopping key an ingredient belongs to (yolks → eggs, zest → lemons). */
export function pantryKey(item: string): string {
  return INGREDIENTS[item]?.shopAs ?? item;
}

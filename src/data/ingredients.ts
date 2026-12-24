// Ingredient reference table.
//
// gPerCup values follow widely published baking weight charts (e.g. the
// King Arthur Baking ingredient weight chart). A US cup is 236.6 ml;
// 1 cup = 16 tbsp = 48 tsp. Weights are facts, so they are free to use.

export type Aisle = 'Baking' | 'Dairy & eggs' | 'Produce' | 'Meat' | 'Pantry' | 'Nuts & dried fruit';

export const AISLES: Aisle[] = ['Baking', 'Dairy & eggs', 'Produce', 'Meat', 'Pantry', 'Nuts & dried fruit'];

export interface IngredientInfo {
  name: string;
  /** Kinyarwanda name. */
  rw?: string;
  aisle: Aisle;
  /** Grams in one level US cup. Omit for things never measured by volume. */
  gPerCup?: number;
  /** Small amounts (leaveners, spices, extracts): prefer tsp/tbsp outside grams mode. */
  spoons?: boolean;
  /**
   * A natural "unit" for the ingredient. If `primary`, the count is the main
   * display (eggs); otherwise it is shown as a hint ("≈ 2 sticks").
   */
  each?: { g: number; label: string; plural: string; primary?: boolean; rw?: [one: string, many: string] };
  /** In the cups & spoons view, show the pack count (e.g. cream cheese blocks) instead of cups. */
  countInKitchen?: boolean;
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
  'olive-oil': { name: 'Extra-virgin olive oil', aisle: 'Pantry', gPerCup: 216 },
  honey: { name: 'Honey', aisle: 'Pantry', gPerCup: 340 },
  rosemary: { name: 'Fresh rosemary leaves', aisle: 'Produce', gPerCup: 27, spoons: true },
  'sesame-seeds': { name: 'Sesame seeds', aisle: 'Pantry', gPerCup: 142, spoons: true },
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
  strawberries: { name: 'Strawberries', aisle: 'Produce', gPerCup: 150 },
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
  'flour-wholewheat': { name: 'Whole wheat (wholemeal) flour', aisle: 'Baking', gPerCup: 113 },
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
    each: { g: 100, label: 'bar (100 g)', plural: 'bars (100 g)' },
  },
  sprinkles: { name: 'Rainbow sprinkles', aisle: 'Baking', gPerCup: 192 },
  brandy: { name: 'Brandy (or orange juice)', aisle: 'Pantry', gPerCup: 237 },
  kirsch: { name: 'Kirsch (or cherry juice from the jar)', aisle: 'Pantry', gPerCup: 237 },

  // Snacks, and the newer breads, biscuits and cakes
  'beef-mince': { name: 'Minced (ground) beef', rw: "Inyama y'inka iseye (viande hachée)", aisle: 'Meat' },
  sausages: { name: 'Sausages', rw: 'Sosiso', aisle: 'Meat', each: { g: 50, label: 'sausage', plural: 'sausages', primary: true, rw: ['sosiso', 'sosiso'] } },
  onion: { name: 'Onions', rw: 'Ibitunguru', aisle: 'Produce', gPerCup: 150, each: { g: 120, label: 'medium onion', plural: 'medium onions', rw: ['igitunguru', 'ibitunguru'] } },
  garlic: { name: 'Garlic, crushed', rw: 'Tungurusumu', aisle: 'Produce', gPerCup: 136, spoons: true, each: { g: 4, label: 'clove', plural: 'cloves', rw: ['akabuto', 'utubuto'] } },
  'ginger-fresh': { name: 'Fresh ginger, grated', rw: 'Tangawizi mbisi, ikunwe', aisle: 'Produce', gPerCup: 96, spoons: true },
  chilli: { name: 'Green chilli', rw: 'Urusenda', aisle: 'Produce', each: { g: 5, label: 'chilli', plural: 'chillies', rw: ['urusenda', 'insenda'] } },
  cilantro: { name: 'Fresh coriander (cilantro)', rw: 'Koriyanderi (coriander)', aisle: 'Produce', gPerCup: 16, spoons: true },
  parsley: { name: 'Fresh parsley', rw: 'Perisili (persil)', aisle: 'Produce', gPerCup: 60, spoons: true },
  basil: { name: 'Fresh basil leaves', rw: 'Basilic (basil)', aisle: 'Produce', gPerCup: 21 },
  tomato: { name: 'Fresh tomatoes', rw: 'Inyanya', aisle: 'Produce', gPerCup: 180, each: { g: 120, label: 'medium tomato', plural: 'medium tomatoes', rw: ['urunyanya', 'inyanya'] } },
  cabbage: { name: 'Cabbage, finely sliced', rw: 'Amashu', aisle: 'Produce', gPerCup: 90 },
  potato: { name: 'Potatoes', rw: 'Ibirayi', aisle: 'Produce', gPerCup: 150, each: { g: 170, label: 'medium potato', plural: 'medium potatoes', rw: ['ikirayi', 'ibirayi'] } },
  apple: { name: 'Apples', rw: 'Pome', aisle: 'Produce', gPerCup: 120, each: { g: 170, label: 'medium apple', plural: 'medium apples', rw: ['pome', 'pome'] } },
  pineapple: { name: 'Pineapple rings', rw: 'Inanasi', aisle: 'Produce', gPerCup: 165, each: { g: 36, label: 'ring', plural: 'rings', rw: ['akaziga', 'utuziga'] } },
  'fresh-fruit': { name: 'Mixed fresh fruit', rw: 'Imbuto mbisi zivanze', aisle: 'Produce', gPerCup: 150 },
  cardamom: { name: 'Ground cardamom', rw: 'Karidamome (cardamom)', aisle: 'Pantry', gPerCup: 96, spoons: true },
  cumin: { name: 'Ground cumin', rw: 'Kumine (cumin)', aisle: 'Pantry', gPerCup: 96, spoons: true },
  'black-pepper': { name: 'Ground black pepper', rw: 'Pilipili manga (poivre)', aisle: 'Pantry', gPerCup: 110, spoons: true },
  paprika: { name: 'Paprika', rw: 'Paprika', aisle: 'Pantry', gPerCup: 110, spoons: true },
  'curry-powder': { name: 'Curry powder', rw: 'Kari (curry)', aisle: 'Pantry', gPerCup: 100, spoons: true },
  breadcrumbs: { name: 'Dry breadcrumbs', rw: "Ubuvungukira bw'umugati", aisle: 'Pantry', gPerCup: 108 },
  'soy-sauce': { name: 'Soy sauce', rw: 'Sosi ya soya', aisle: 'Pantry', gPerCup: 255, spoons: true },
  'tomato-canned': { name: 'Canned tomatoes', rw: 'Inyanya zo mu gakombe', aisle: 'Pantry', gPerCup: 245, each: { g: 400, label: 'can (400 g)', plural: 'cans (400 g)', rw: ['agakombe (400 g)', 'udukombe (400 g)'] } },
  'peanut-butter': { name: 'Smooth peanut butter', rw: "Amavuta y'ubunyobwa (peanut butter)", aisle: 'Pantry', gPerCup: 270 },
  'coconut-milk': { name: 'Coconut milk', rw: 'Amata ya kokonati', aisle: 'Pantry', gPerCup: 240 },
  'condensed-milk': { name: 'Sweetened condensed milk', rw: 'Amata afashe aryohereye (condensed milk)', aisle: 'Pantry', gPerCup: 306 },
  'evaporated-milk': { name: 'Evaporated milk (unsweetened)', rw: 'Amata afashe atarimo isukari (evaporated milk)', aisle: 'Pantry', gPerCup: 252 },
  'spring-roll-wrappers': { name: 'Spring roll wrappers', rw: 'Impapuro za spring rolls', aisle: 'Pantry', each: { g: 20, label: 'wrapper', plural: 'wrappers', primary: true, rw: ['urupapuro', 'impapuro'] } },
  'chapati-ready': { name: 'Cooked chapati', rw: 'Chapati zihiye', aisle: 'Pantry', each: { g: 90, label: 'chapati', plural: 'chapati', primary: true, rw: ['chapati', 'chapati'] } },
  'cassava-flour': { name: 'Cassava flour', rw: "Ifu y'imyumbati", aisle: 'Baking', gPerCup: 130 },
  cornmeal: { name: 'Maize flour (cornmeal)', rw: "Ifu y'ibigori", aisle: 'Baking', gPerCup: 138 },
  coconut: { name: 'Desiccated (dried) coconut', rw: 'Kokonati yumye, ikunwe', aisle: 'Baking', gPerCup: 85 },
  yogurt: { name: 'Plain yogurt', rw: 'Yawurute idafite isukari', aisle: 'Dairy & eggs', gPerCup: 227 },
  mozzarella: { name: 'Mozzarella cheese', rw: 'Foromaje ya mozzarella', aisle: 'Dairy & eggs', gPerCup: 113 },
  'almonds-flaked': { name: 'Flaked almonds', rw: 'Amande zikase (almonds)', aisle: 'Nuts & dried fruit', gPerCup: 86 },
};

// ───────────────────────────── Kinyarwanda
// Names and count words in Kinyarwanda. Kept together so a native speaker
// can review them in one place. English loanwords common in Rwandan kitchens
// (levire, bure, vanila…) are used where they are the everyday word.

const RW_NAMES: Record<string, string> = {
  'flour-ap': "Ifu y'ingano",
  'flour-cake': "Ifu y'ingano yoroshye (ya keke)",
  'flour-bread': "Ifu y'ingano ikomeye (y'imigati)",
  'flour-wholewheat': "Ifu y'ingano yuzuye (whole wheat)",
  'cracker-crumbs': 'Ubuvungukira bwa biswi',
  sugar: 'Isukari',
  'sugar-brown': "Isukari y'ikigina",
  'sugar-icing': "Isukari y'ifu (icing sugar)",
  cocoa: 'Kakawo (ifu ya shokola)',
  'baking-powder': 'Bekingi pawuda (levure chimique)',
  'baking-soda': 'Bekingi soda (bicarbonate)',
  'cream-of-tartar': 'Cream of tartar',
  salt: 'Umunyu',
  vanilla: 'Vanila',
  cinnamon: 'Mudarasini (cinnamon)',
  ginger: "Tangawizi y'ifu",
  'food-coloring': "Irangi ry'ibiryo ritukura",
  vinegar: 'Vinegere',
  butter: "Amavuta y'inka (bure)",
  egg: 'Amagi',
  'egg-yolk': "Imihondo y'amagi",
  'egg-white': "Umweru w'amagi",
  milk: 'Amata',
  buttermilk: 'Ikivuguto (buttermilk)',
  cream: "Kereme y'amata (crème)",
  'sour-cream': 'Kereme isharira (sour cream)',
  'cream-cheese': 'Foromaje yoroshye (cream cheese)',
  oil: 'Amavuta yo guteka',
  'olive-oil': 'Amavuta ya elayo (olive oil)',
  honey: 'Ubuki',
  rosemary: 'Romarin (rosemary)',
  'sesame-seeds': 'Sezame (sesame)',
  strawberries: 'Inkeri (strawberries)',
  water: 'Amazi',
  coffee: 'Ikawa ishyushye',
  jam: 'Confiture (jamu)',
  lemon: 'Indimu',
  'lemon-zest': "Igishishwa cy'indimu gikunwe",
  'lemon-juice': "Umutobe w'indimu",
  banana: 'Imineke ihiye cyane, inombye',
  carrot: 'Karoti zikunwe',
  walnuts: 'Walnuts (utubuto)',
  orange: 'Amacunga',
  'orange-zest': "Igishishwa cy'icunga gikunwe",
  blueberries: 'Blueberries (utubuto)',
  cherries: 'Cerise (cherries)',
  'ground-almonds': 'Ifu ya amande (almonds)',
  raisins: 'Imizabibu yumye (raisins)',
  'dried-fruit': 'Imbuto zumye zivanze',
  'glace-cherries': 'Cerise zisukiye (glacé)',
  'mixed-peel': "Ibishishwa by'imbuto bisukiye",
  yeast: 'Levire (yeast)',
  oats: 'Avoine (oats)',
  cornstarch: "Amidon y'ibigori (cornflour)",
  'golden-syrup': 'Golden syrup cyangwa ubuki',
  treacle: 'Molase (treacle)',
  'mixed-spice': 'Ibirungo bivanze (mixed spice)',
  'chocolate-chips': 'Uduce twa shokola (chocolate chips)',
  'dark-chocolate': "Shokola y'umukara",
  sprinkles: "Sprinkles z'amabara",
  brandy: "Burande cyangwa umutobe w'amacunga",
  kirsch: 'Kirsch cyangwa umutobe wa cerise',
};

const RW_COUNTS: Record<string, [string, string]> = {
  egg: ['igi', 'amagi'],
  'egg-yolk': ["umuhondo w'igi", "imihondo y'amagi"],
  'egg-white': ["umweru w'igi", "umweru w'amagi"],
  'cream-cheese': ['agapaki (226 g)', 'udupaki (226 g)'],
  'dark-chocolate': ['akabari (100 g)', 'utubari (100 g)'],
  lemon: ['indimu', 'indimu'],
  'lemon-zest': ['indimu', 'indimu'],
  'lemon-juice': ['indimu', 'indimu'],
  orange: ['icunga', 'amacunga'],
  'orange-zest': ['icunga', 'amacunga'],
  banana: ['umuneke', 'imineke'],
  carrot: ['karoti', 'karoti'],
  yeast: ['agapaki', 'udupaki'],
};

for (const [key, rw] of Object.entries(RW_NAMES)) if (INGREDIENTS[key]) INGREDIENTS[key].rw = rw;
for (const [key, rw] of Object.entries(RW_COUNTS)) {
  const each = INGREDIENTS[key]?.each;
  if (each) each.rw = rw;
}
// Bought in packs: show "4 blocks" rather than "3¾ cups".
INGREDIENTS['cream-cheese'].countInKitchen = true;
INGREDIENTS['dark-chocolate'].countInKitchen = true;

/** Ingredient display name in the chosen language. */
export function ingredientLabel(item: string, lang: 'en' | 'rw'): string {
  const info = INGREDIENTS[item];
  if (!info) return item;
  return lang === 'rw' && info.rw ? info.rw : info.name;
}

/** The pantry/shopping key an ingredient belongs to (yolks → eggs, zest → lemons). */
export function pantryKey(item: string): string {
  return INGREDIENTS[item]?.shopAs ?? item;
}

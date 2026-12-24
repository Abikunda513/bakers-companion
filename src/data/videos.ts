// Guide videos on YouTube. Each one was checked with YouTube's oEmbed
// endpoint to confirm it is public and allows embedding. They are played with
// the privacy-enhanced youtube-nocookie.com player, and only after a tap.
// The video makers' methods may differ slightly from our recipes: follow the
// amounts written in the app.

import { MORE_VIDEOS } from './videos-more';
import { RW_VIDEOS } from './videos-rw';

export interface Video {
  id: string;
  youtubeId: string;
  title: string;
  channel: string;
  /** Duration as shown on YouTube, e.g. "8:02". */
  length: string;
  /** Technique clip (vs. a full recipe walkthrough). */
  technique: boolean;
  /** Spoken language; English when absent. */
  lang?: 'rw';
  /** Short note shown under the video (e.g. "baked on a charcoal stove"). */
  note?: string;
}

const EN_VIDEOS: Record<string, Video> = {
  "victoria-sponge": {
    "id": "victoria-sponge",
    "youtubeId": "UTi1n-TM53c",
    "title": "Easy Victoria Sponge Cake Recipe",
    "channel": "Preppy Kitchen",
    "length": "9:04",
    "technique": false
  },
  "lemon-chiffon": {
    "id": "lemon-chiffon",
    "youtubeId": "i6fnv-4FxEI",
    "title": "The Best Lemon Chiffon Cake (Perfectly Fluffy & Moist) *Using all-purpose flour!*",
    "channel": "Pastry Living with Aya",
    "length": "11:42",
    "technique": false
  },
  "butter-pound-cake": {
    "id": "butter-pound-cake",
    "youtubeId": "5InOF8bNJJ4",
    "title": "Amazing Pound Cake Recipe",
    "channel": "Preppy Kitchen",
    "length": "8:44",
    "technique": false
  },
  "chocolate-fudge-layer": {
    "id": "chocolate-fudge-layer",
    "youtubeId": "vI5w-fK25w4",
    "title": "The Best Chocolate Cake Recipe",
    "channel": "Preppy Kitchen",
    "length": "14:28",
    "technique": false
  },
  "new-york-cheesecake": {
    "id": "new-york-cheesecake",
    "youtubeId": "tpsywnPNDsw",
    "title": "EASY Cheesecake Recipe",
    "channel": "Preppy Kitchen",
    "length": "9:32",
    "technique": false
  },
  "red-velvet": {
    "id": "red-velvet",
    "youtubeId": "At4GymbpiSU",
    "title": "RED VELVET CAKE RECIPE with Cream Cheese Frosting",
    "channel": "Natashas Kitchen",
    "length": "12:20",
    "technique": false
  },
  "carrot-cake": {
    "id": "carrot-cake",
    "youtubeId": "EB0jyeTN1jw",
    "title": "EASY CARROT CAKE RECIPE with Cream Cheese Frosting",
    "channel": "Natashas Kitchen",
    "length": "11:09",
    "technique": false
  },
  "genoise": {
    "id": "genoise",
    "youtubeId": "HKe8af9xsiE",
    "title": "FLUFFY Vanilla Sponge Cake Recipe | The BEST Genoise Sponge Cake",
    "channel": "Pastry Living with Aya",
    "length": "10:13",
    "technique": false
  },
  "angel-food": {
    "id": "angel-food",
    "youtubeId": "yEUg_-czqJY",
    "title": "The BEST Angel Food Cake Recipe",
    "channel": "Preppy Kitchen",
    "length": "13:33",
    "technique": false
  },
  "lemon-drizzle": {
    "id": "lemon-drizzle",
    "youtubeId": "x_GoFlNku5A",
    "title": "Lemon Drizzle Loaf Cake Recipe | Bakealong | Cupcake Jemma",
    "channel": "CupcakeJemma",
    "length": "15:01",
    "technique": false
  },
  "basque-cheesecake": {
    "id": "basque-cheesecake",
    "youtubeId": "4J58_t22PJo",
    "title": "The Best Basque Cheesecake Recipe",
    "channel": "Preppy Kitchen",
    "length": "8:21",
    "technique": false
  },
  "banana-snack-cake": {
    "id": "banana-snack-cake",
    "youtubeId": "3oKTwuYk8Fs",
    "title": "Easy Banana Cake Recipe",
    "channel": "Preppy Kitchen",
    "length": "11:13",
    "technique": false
  },
  "wedding-cake": {
    "id": "wedding-cake",
    "youtubeId": "mCZwFFrvqz4",
    "title": "How To Make A Wedding Cake At Home | CHELSWEETS",
    "channel": "Chelsweets",
    "length": "11:18",
    "technique": false
  },
  "rich-fruit-cake": {
    "id": "rich-fruit-cake",
    "youtubeId": "jjDMnpbW4Bs",
    "title": "Grandmummy's rich fruit cake",
    "channel": "Richard Really Useful",
    "length": "20:04",
    "technique": false
  },
  "birthday-cake": {
    "id": "birthday-cake",
    "youtubeId": "sbOnH64CsYw",
    "title": "AMAZING Funfetti Cake Recipe",
    "channel": "Preppy Kitchen",
    "length": "16:26",
    "technique": false
  },
  "black-forest": {
    "id": "black-forest",
    "youtubeId": "4l2U9gPLLlw",
    "title": "Amazing Black Forest Cake Recipe",
    "channel": "Preppy Kitchen",
    "length": "18:18",
    "technique": false
  },
  "blueberry-muffins": {
    "id": "blueberry-muffins",
    "youtubeId": "298pJ8G3Dj8",
    "title": "BEST Blueberry Muffins Recipe",
    "channel": "Preppy Kitchen",
    "length": "8:02",
    "technique": false
  },
  "chocolate-chip-muffins": {
    "id": "chocolate-chip-muffins",
    "youtubeId": "NiQ32NxRHSg",
    "title": "Easy Chocolate Chip Muffins Recipe",
    "channel": "Preppy Kitchen",
    "length": "6:31",
    "technique": false
  },
  "vanilla-cupcakes": {
    "id": "vanilla-cupcakes",
    "youtubeId": "uU7eOlSL6Hk",
    "title": "EASY Vanilla Cupcakes Recipe",
    "channel": "Preppy Kitchen",
    "length": "8:59",
    "technique": false
  },
  "white-sandwich-loaf": {
    "id": "white-sandwich-loaf",
    "youtubeId": "es4QvTtUt3E",
    "title": "Homemade Sandwich Bread | Sally's Baking",
    "channel": "Sally's Baking Recipes",
    "length": "14:50",
    "technique": false
  },
  "dinner-rolls": {
    "id": "dinner-rolls",
    "youtubeId": "zV1SGRyyLr0",
    "title": "The Best Fluffy DINNER ROLLS Recipe",
    "channel": "Natashas Kitchen",
    "length": "10:04",
    "technique": false
  },
  "soda-bread": {
    "id": "soda-bread",
    "youtubeId": "Yk1i5sFgQk0",
    "title": "Easy Irish Soda Bread Recipe",
    "channel": "Preppy Kitchen",
    "length": "6:10",
    "technique": false
  },
  "banana-bread": {
    "id": "banana-bread",
    "youtubeId": "Ob8eL4mMOys",
    "title": "Banana Bread Recipe",
    "channel": "Preppy Kitchen",
    "length": "6:11",
    "technique": false
  },
  "chocolate-chip-cookies": {
    "id": "chocolate-chip-cookies",
    "youtubeId": "FvN2oZQ1OJQ",
    "title": "Chewy Chocolate Chip Cookies Recipe",
    "channel": "Preppy Kitchen",
    "length": "8:02",
    "technique": false
  },
  "shortbread": {
    "id": "shortbread",
    "youtubeId": "__6mfv7NBWw",
    "title": "The BEST Shortbread Cookies",
    "channel": "Preppy Kitchen",
    "length": "7:45",
    "technique": false
  },
  "oatmeal-raisin-cookies": {
    "id": "oatmeal-raisin-cookies",
    "youtubeId": "HNB1b5mod1g",
    "title": "Oatmeal Raisin Cookies",
    "channel": "Preppy Kitchen",
    "length": "5:02",
    "technique": false
  },
  "ginger-biscuits": {
    "id": "ginger-biscuits",
    "youtubeId": "K0_QyxGEl_c",
    "title": "Ginger Snaps | Easy Ginger Nut Biscuit Recipe",
    "channel": "What's For Tea?",
    "length": "4:15",
    "technique": false
  },
  "chocolate-cupcakes": {
    "id": "chocolate-cupcakes",
    "youtubeId": "OS3mw-_kTkI",
    "title": "Easy CHOCOLATE CUPCAKES with Chocolate Buttercream Frosting",
    "channel": "Natashas Kitchen",
    "length": "9:30",
    "technique": false
  },
  "red-velvet-cupcakes": {
    "id": "red-velvet-cupcakes",
    "youtubeId": "fOUBx_8sCI0",
    "title": "I can't believe how SOFT this RED VELVET CUPCAKE recipe is!",
    "channel": "Cakes by MK",
    "length": "5:39",
    "technique": false
  },
  "lemon-cupcakes": {
    "id": "lemon-cupcakes",
    "youtubeId": "R1RJCwEorZU",
    "title": "The BEST-EVER Lemon Cupcakes 🍋🧁 (Very Fluffy and Moist!)",
    "channel": "Pastry Living with Aya",
    "length": "8:42",
    "technique": false
  },
  "strawberry-cupcakes": {
    "id": "strawberry-cupcakes",
    "youtubeId": "OOlbmpY33H8",
    "title": "How to Make Strawberry Cupcakes | Easy Moist Homemade Strawberry Cupcake Recipe",
    "channel": "In The Kitchen With Matt",
    "length": "8:40",
    "technique": false
  },
  "banana-cupcakes": {
    "id": "banana-cupcakes",
    "youtubeId": "o6x__6xK_IY",
    "title": "Amazing Banana Cupcakes Recipe",
    "channel": "Preppy Kitchen",
    "length": "8:56",
    "technique": false
  },
  "carrot-cupcakes": {
    "id": "carrot-cupcakes",
    "youtubeId": "-E-LP7SbzaY",
    "title": "Carrot Cake Cupcakes Recipe",
    "channel": "Recipes by Carina",
    "length": "8:01",
    "technique": false
  },
  "rosemary-focaccia": {
    "id": "rosemary-focaccia",
    "youtubeId": "O1WQTKuWWfM",
    "title": "Big Bubble, NO-Knead Focaccia Bread | SOFT & EASY Focaccia!",
    "channel": "Emma's Goodies",
    "length": "6:27",
    "technique": false
  },
  "challah": {
    "id": "challah",
    "youtubeId": "kW08WW1Ar0g",
    "title": "CHALLAH BREAD Recipe | 3 Strand Bread Braiding",
    "channel": "Yeast Mode",
    "length": "6:53",
    "technique": false
  },
  "cinnamon-rolls": {
    "id": "cinnamon-rolls",
    "youtubeId": "_Q0FYoCl4Cs",
    "title": "How To Make Homemade Cinnamon Rolls • Tasty",
    "channel": "Tasty",
    "length": "11:09",
    "technique": false
  },
  "whole-wheat-loaf": {
    "id": "whole-wheat-loaf",
    "youtubeId": "EKvFRAQrwpY",
    "title": "Soft & Hearty Whole Wheat Bread | Sally's Baking",
    "channel": "Sally's Baking Recipes",
    "length": "2:51",
    "technique": false
  },
  "french-baguettes": {
    "id": "french-baguettes",
    "youtubeId": "m08i8oXpFB0",
    "title": "How to make French Baguettes at home",
    "channel": "John Kirkwood",
    "length": "13:53",
    "technique": false
  },
  "milk-bread": {
    "id": "milk-bread",
    "youtubeId": "snRdLFH3C9U",
    "title": "Shokupan - The EASIEST Japanese Milk Bread",
    "channel": "Yun's Family Table",
    "length": "7:00",
    "technique": false
  },
  "braid-loaf": {
    "id": "braid-loaf",
    "youtubeId": "EB4NWC9SNBY",
    "title": "How to braid a three strand loaf",
    "channel": "King Arthur Baking Company",
    "length": "1:27",
    "technique": true
  },
  "shape-baguette": {
    "id": "shape-baguette",
    "youtubeId": "IRDL3lPQSkc",
    "title": "How to shape a baguette",
    "channel": "King Arthur Baking Company",
    "length": "2:49",
    "technique": true
  },
  "creaming": {
    "id": "creaming",
    "youtubeId": "99iVopc8oB8",
    "title": "How to Cream Butter & Sugar | Sally's Baking",
    "channel": "Sally's Baking Recipes",
    "length": "5:39",
    "technique": true
  },
  "folding": {
    "id": "folding",
    "youtubeId": "-kB5hzKc4kM",
    "title": "4 SIMPLE TIPS to master folding ingredients like a pro",
    "channel": "Pastry Living with Aya",
    "length": "9:51",
    "technique": true
  },
  "stiff-peaks": {
    "id": "stiff-peaks",
    "youtubeId": "qoNJsFKFnuY",
    "title": "How to whip egg whites to SOFT, MEDIUM & STIFF peaks",
    "channel": "Cakes by MK",
    "length": "2:45",
    "technique": true
  },
  "ribbon": {
    "id": "ribbon",
    "youtubeId": "CGCM9BSCnyo",
    "title": "HOW TO DO THE 'RIBBON STAGE' OR 'TRAIL TEST'  IN BAKING - Why & How To Tell If Whisked Enough",
    "channel": "Caroline's Easy Baking Lessons",
    "length": "2:00",
    "technique": true
  },
  "crumb-coat": {
    "id": "crumb-coat",
    "youtubeId": "-sF_xjvRJdg",
    "title": "How to Crumb Coat a Cake | Cake Basics",
    "channel": "Sugar and Sparrow",
    "length": "3:17",
    "technique": true
  },
  "frost-smooth": {
    "id": "frost-smooth",
    "youtubeId": "5-bGPaO8elQ",
    "title": "How to Frost a Cake with Smooth Buttercream | Cake Basics",
    "channel": "Sugar and Sparrow",
    "length": "5:55",
    "technique": true
  },
  "stack-tiers": {
    "id": "stack-tiers",
    "youtubeId": "U1vXJTKSqVM",
    "title": "How to Dowel and Stack a Tiered Cake Tutorial",
    "channel": "CakesbyLynz",
    "length": "22:42",
    "technique": true
  },
  "kneading": {
    "id": "kneading",
    "youtubeId": "ICkHBCcRX74",
    "title": "How to Knead Dough | Sally's Baking",
    "channel": "Sally's Baking Recipes",
    "length": "5:34",
    "technique": true
  },
  "windowpane": {
    "id": "windowpane",
    "youtubeId": "JdXQEP-DNNY",
    "title": "75: How to do the windowpane test PROPERLY - Bake with Jack",
    "channel": "Bake with Jack",
    "length": "6:06",
    "technique": true
  },
  "shape-loaf": {
    "id": "shape-loaf",
    "youtubeId": "wx5I5O_RoeI",
    "title": "How to shape a sandwich loaf",
    "channel": "King Arthur Baking Company",
    "length": "1:35",
    "technique": true
  },
  "pipe-cupcakes": {
    "id": "pipe-cupcakes",
    "youtubeId": "NrpcHzwQzic",
    "title": "How to Make a Buttercream Swirl | Wilton",
    "channel": "Wilton",
    "length": "2:40",
    "technique": true
  },
  "water-bath": {
    "id": "water-bath",
    "youtubeId": "MLlblnAV5_Q",
    "title": "How to Make a Cheesecake Water Bath | Sally's Baking",
    "channel": "Sally's Baking Recipes",
    "length": "3:24",
    "technique": true
  },
  "cake-doneness": {
    "id": "cake-doneness",
    "youtubeId": "pOkFpE7z0zM",
    "title": "How to Know When a Cake Is Done",
    "channel": "Food52",
    "length": "1:02",
    "technique": true
  },
  "line-tin": {
    "id": "line-tin",
    "youtubeId": "KjnyIA_KxOU",
    "title": "How to Line a Round Cake Pan Perfectly Every Time | Mad Genius Tips | Food & Wine",
    "channel": "FOOD & WINE",
    "length": "1:37",
    "technique": true
  }
};

/** Every guide video: English walkthroughs and technique clips plus Kinyarwanda videos. */
export const VIDEOS: Record<string, Video> = { ...EN_VIDEOS, ...MORE_VIDEOS, ...RW_VIDEOS };

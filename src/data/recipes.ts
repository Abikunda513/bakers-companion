// Built-in cake recipes. Written for Baker's Companion: classic formulas,
// original method text. All amounts are in grams; see src/types.ts.
//
// Step text tokens: {{oven:C}} {{temp:C}} {{len:cm}} — rendered in the
// user's chosen units at display time.

import type { Recipe } from '../types';
import { VISUALS } from './visuals';
import { VIDEOS } from './videos';
import { RW_RECIPE_VIDEOS, STEP_VIDEOS } from './videoGuide';
import { CELEBRATION_RECIPES } from './recipes-celebration';
import { MUFFIN_RECIPES } from './recipes-muffins';
import { CUPCAKE_RECIPES } from './recipes-cupcakes';
import { BREAD_RECIPES } from './recipes-breads';
import { MORE_BREAD_RECIPES } from './recipes-breads-more';
import { WORLD_BREAD_RECIPES } from './recipes-breads-world';
import { COOKIE_RECIPES } from './recipes-cookies';
import { MORE_COOKIE_RECIPES } from './recipes-cookies-more';
import { MORE_CAKE_RECIPES } from './recipes-cakes-more';
import { SNACK_RECIPES } from './recipes-snacks';

const CAKE_RECIPES: Recipe[] = [
  // ───────────────────────────────────────────── Victoria sponge
  {
    id: 'victoria-sponge',
    name: 'Victoria Sponge',
    type: 'sponge',
    difficulty: 'easy',
    description:
      'Two light, buttery sponges sandwiched with raspberry jam and vanilla buttercream. The classic teatime cake.',
    flavors: ['vanilla', 'raspberry', 'buttery'],
    color: ['#fde2e4', '#f6a5b8'],
    servings: 10,
    prepMin: 25,
    bakeMin: 22,
    totalMin: 120,
    pan: { id: 'round-20', count: 2 },
    ovenC: 180,
    equipment: ['Two 20 cm (8″) round pans', 'Stand or hand mixer', 'Digital scale', 'Wire rack', 'Baking paper'],
    groups: [
      {
        name: 'Sponge',
        items: [
          { item: 'butter', g: 200, note: 'very soft' },
          { item: 'sugar', g: 200, note: 'caster/superfine if you have it' },
          { item: 'egg', g: 200, note: 'room temperature' },
          { item: 'vanilla', g: 4 },
          { item: 'flour-ap', g: 200 },
          { item: 'baking-powder', g: 8 },
          { item: 'salt', g: 1 },
          { item: 'milk', g: 30 },
        ],
      },
      {
        name: 'Filling',
        items: [
          { id: 'butter-filling', item: 'butter', g: 100, note: 'soft' },
          { id: 'icing-filling', item: 'sugar-icing', g: 200 },
          { id: 'milk-filling', item: 'milk', g: 10 },
          { item: 'jam', g: 150 },
        ],
      },
      { name: 'To finish', items: [{ id: 'icing-dust', item: 'sugar-icing', g: 10, note: 'for dusting' }] },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:180}}. Grease two {{len:20}} round pans and line the bases with baking paper. The butter should be very soft and the eggs at room temperature. That is what keeps the batter smooth.',
        ovenC: 180,
      },
      {
        title: 'Cream butter and sugar',
        text: 'Beat the butter and sugar on medium-high speed until very pale and fluffy, about 4 minutes. Scrape down the bowl halfway through.',
        uses: ['butter', 'sugar'],
        timers: [{ label: 'Creaming', minutes: 4, kind: 'mix' }],
      },
      {
        title: 'Add the eggs',
        text: 'Beat the eggs with the vanilla in a jug. Pour into the butter mixture a little at a time, beating well after each addition. If it starts to look curdled, add a spoonful of the flour.',
        uses: ['egg', 'vanilla'],
      },
      {
        title: 'Fold in the dry ingredients',
        text: 'Whisk the flour, baking powder and salt together. Fold half into the batter with a spatula, then the milk, then the rest of the flour. Stop as soon as no streaks of flour remain.',
        uses: ['flour-ap', 'baking-powder', 'salt', 'milk'],
      },
      {
        title: 'Fill the pans',
        text: 'Divide the batter evenly between the pans. Weighing them is the easiest way to get equal layers. Smooth the tops with the back of a spoon.',
      },
      {
        title: 'Bake',
        text: 'Bake on the middle shelf for 20–25 minutes, until golden and springy and a skewer comes out clean. Keep the door closed for the first 15 minutes.',
        ovenC: 180,
        timers: [{ label: 'Bake sponges', minutes: 22, kind: 'bake' }],
        tip: 'Press the centre lightly. If it springs back, it is done.',
      },
      {
        title: 'Cool',
        text: 'Leave in the pans for 10 minutes, then turn out onto a wire rack, peel off the paper and cool completely.',
        timers: [
          { label: 'Cool in pans', minutes: 10, kind: 'cool' },
          { label: 'Cool completely', minutes: 60, kind: 'cool' },
        ],
      },
      {
        title: 'Make the buttercream',
        text: 'Beat the soft butter for 2 minutes until creamy. Add the icing sugar in two batches, then the milk, and beat for 3 more minutes until light.',
        uses: ['butter-filling', 'icing-filling', 'milk-filling'],
        timers: [{ label: 'Whip buttercream', minutes: 5, kind: 'mix' }],
      },
      {
        title: 'Assemble',
        text: 'Put one sponge upside-down on a plate. Spread over the buttercream, then the jam. Top with the second sponge, right side up, and dust with icing sugar.',
        uses: ['jam', 'icing-dust'],
      },
    ],
  },

  // ───────────────────────────────────────────── Lemon chiffon
  {
    id: 'lemon-chiffon',
    name: 'Lemon Chiffon Cake',
    type: 'chiffon',
    difficulty: 'medium',
    description:
      'Tall, feather-soft and fragrant with lemon. Oil keeps it moist for days and whipped whites give it its height.',
    flavors: ['lemon', 'light', 'citrus'],
    color: ['#fef9c3', '#fcd34d'],
    servings: 14,
    prepMin: 30,
    bakeMin: 55,
    totalMin: 180,
    pan: { id: 'tube-25', count: 1 },
    ovenC: 165,
    equipment: ['25 cm (10″) tube pan, not non-stick', 'Stand or hand mixer', 'Two large clean bowls', 'Digital scale'],
    groups: [
      {
        name: 'Batter',
        items: [
          { item: 'flour-cake', g: 255 },
          { item: 'sugar', g: 200 },
          { item: 'baking-powder', g: 12 },
          { item: 'salt', g: 4 },
          { item: 'oil', g: 110 },
          { item: 'egg-yolk', g: 126, note: 'room temperature' },
          { item: 'water', g: 120, note: 'cold' },
          { item: 'lemon-juice', g: 60 },
          { item: 'lemon-zest', g: 12 },
          { item: 'vanilla', g: 4 },
        ],
      },
      {
        name: 'Meringue',
        items: [
          { item: 'egg-white', g: 210, note: 'room temperature' },
          { item: 'cream-of-tartar', g: 2 },
          { id: 'sugar-meringue', item: 'sugar', g: 100 },
        ],
      },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:165}}. Do not grease the tube pan. The batter needs to cling to the sides to rise. Separate the eggs while cold, then let them come to room temperature.',
        ovenC: 165,
      },
      {
        title: 'Mix the dry ingredients',
        text: 'In a large bowl, whisk the cake flour, the batter sugar, baking powder and salt.',
        uses: ['flour-cake', 'sugar', 'baking-powder', 'salt'],
      },
      {
        title: 'Add the wet ingredients',
        text: 'Make a well in the centre and add the oil, egg yolks, water, lemon juice, zest and vanilla. Whisk until completely smooth and glossy.',
        uses: ['oil', 'egg-yolk', 'water', 'lemon-juice', 'lemon-zest', 'vanilla'],
      },
      {
        title: 'Whip the meringue',
        text: 'In a spotlessly clean bowl, whisk the egg whites with the cream of tartar until foamy. With the mixer running, add the meringue sugar a spoonful at a time and whip to stiff, glossy peaks that stand straight up.',
        uses: ['egg-white', 'cream-of-tartar', 'sugar-meringue'],
        timers: [{ label: 'Whip meringue', minutes: 6, kind: 'mix' }],
        tip: 'Any trace of yolk or grease in the bowl will stop the whites from whipping.',
      },
      {
        title: 'Fold together',
        text: 'Stir a third of the meringue into the yolk batter to loosen it. Gently fold in the rest in two additions, cutting down through the middle and turning the bowl, until no white streaks remain.',
      },
      {
        title: 'Fill the pan',
        text: 'Pour into the ungreased pan, then run a knife through the batter to pop any large air pockets. Smooth the top.',
      },
      {
        title: 'Bake',
        text: 'Bake for 55–60 minutes, until the top springs back and a skewer comes out clean.',
        ovenC: 165,
        timers: [{ label: 'Bake chiffon', minutes: 55, kind: 'bake' }],
      },
      {
        title: 'Cool upside down',
        text: 'Turn the pan upside down straight away (over the neck of a bottle if it has no feet) and leave it to cool completely, at least 1½ hours. Cooling upside down stops the cake collapsing.',
        timers: [{ label: 'Cool upside down', minutes: 90, kind: 'cool' }],
      },
      {
        title: 'Release',
        text: 'Run a thin knife around the outer edge and the centre tube, lift out the cake, then loosen the base. Slice with a serrated knife.',
      },
    ],
  },

  // ───────────────────────────────────────────── Pound cake
  {
    id: 'butter-pound-cake',
    name: 'Butter Pound Cake',
    type: 'pound',
    difficulty: 'easy',
    description:
      'Golden, close-crumbed and rich with butter. The long creaming does most of the work. Even better the next day.',
    flavors: ['buttery', 'vanilla', 'classic'],
    color: ['#fef3c7', '#f2c56b'],
    servings: 10,
    prepMin: 20,
    bakeMin: 65,
    totalMin: 150,
    pan: { id: 'loaf-23x13', count: 1 },
    ovenC: 165,
    equipment: ['23 × 13 cm (9 × 5″) loaf pan', 'Stand or hand mixer', 'Digital scale', 'Foil'],
    groups: [
      {
        name: 'Cake',
        items: [
          { item: 'butter', g: 225, note: 'soft' },
          { item: 'sugar', g: 225 },
          { item: 'egg', g: 200, note: 'room temperature' },
          { item: 'vanilla', g: 8 },
          { item: 'flour-ap', g: 225 },
          { item: 'baking-powder', g: 2 },
          { item: 'salt', g: 3 },
          { item: 'milk', g: 60, note: 'room temperature' },
        ],
      },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:165}}. Grease the loaf pan and line it with a strip of baking paper that hangs over the long sides, so you can lift the cake out later.',
        ovenC: 165,
      },
      {
        title: 'Cream for a long time',
        text: 'Beat the butter and sugar on medium-high for a full 5 minutes until almost white. Most of the cake’s lift comes from this step.',
        uses: ['butter', 'sugar'],
        timers: [{ label: 'Creaming', minutes: 5, kind: 'mix' }],
      },
      {
        title: 'Add the eggs one at a time',
        text: 'Add the eggs one at a time, beating for about 30 seconds after each, then beat in the vanilla.',
        uses: ['egg', 'vanilla'],
      },
      {
        title: 'Add flour and milk',
        text: 'Whisk the flour, baking powder and salt. On low speed add a third of the flour, then half the milk. Repeat, ending with flour. Mix only until combined.',
        uses: ['flour-ap', 'baking-powder', 'salt', 'milk'],
      },
      {
        title: 'Bake',
        text: 'Scrape into the pan and smooth the top. Bake for 60–70 minutes, until a skewer in the centre comes out clean. If the top browns too fast after 45 minutes, cover it loosely with foil.',
        ovenC: 165,
        timers: [{ label: 'Bake pound cake', minutes: 65, kind: 'bake' }],
        tip: 'A crack along the top is normal. It means the cake rose well.',
      },
      {
        title: 'Cool',
        text: 'Cool in the pan for 15 minutes, then lift out with the paper and cool completely on a rack.',
        timers: [
          { label: 'Cool in pan', minutes: 15, kind: 'cool' },
          { label: 'Cool completely', minutes: 60, kind: 'cool' },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────── Chocolate fudge layer cake
  {
    id: 'chocolate-fudge-layer',
    name: 'Chocolate Fudge Layer Cake',
    type: 'layer',
    difficulty: 'medium',
    description:
      'Deep, dark and moist. A one-bowl chocolate cake with hot coffee in the batter, covered in fluffy chocolate buttercream.',
    flavors: ['chocolate', 'rich', 'celebration'],
    color: ['#d6b8a0', '#7c4a2d'],
    servings: 14,
    prepMin: 35,
    bakeMin: 32,
    totalMin: 210,
    pan: { id: 'round-23', count: 2 },
    ovenC: 175,
    equipment: ['Two 23 cm (9″) round pans', 'Large bowl and whisk or mixer', 'Offset spatula', 'Wire rack'],
    groups: [
      {
        name: 'Cake',
        items: [
          { item: 'flour-ap', g: 260 },
          { item: 'sugar', g: 400 },
          { item: 'cocoa', g: 75 },
          { item: 'baking-soda', g: 9 },
          { item: 'baking-powder', g: 6 },
          { item: 'salt', g: 6 },
          { item: 'egg', g: 100, note: 'room temperature' },
          { item: 'buttermilk', g: 240 },
          { item: 'oil', g: 110 },
          { item: 'vanilla', g: 8 },
          { item: 'coffee', g: 240, note: 'hot (or hot water)' },
        ],
      },
      {
        name: 'Chocolate buttercream',
        items: [
          { item: 'butter', g: 280, note: 'soft' },
          { item: 'sugar-icing', g: 450 },
          { id: 'cocoa-frosting', item: 'cocoa', g: 65 },
          { id: 'salt-frosting', item: 'salt', g: 1 },
          { id: 'vanilla-frosting', item: 'vanilla', g: 4 },
          { item: 'cream', g: 90 },
        ],
      },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:175}}. Grease two {{len:23}} round pans, line the bases with baking paper and dust the sides with cocoa. Brew the coffee so it is hot when you need it.',
        ovenC: 175,
      },
      {
        title: 'Whisk the dry ingredients',
        text: 'In a large bowl, whisk the flour, sugar, cocoa, baking soda, baking powder and salt until there are no lumps.',
        uses: ['flour-ap', 'sugar', 'cocoa', 'baking-soda', 'baking-powder', 'salt'],
      },
      {
        title: 'Add the wet ingredients',
        text: 'Add the eggs, buttermilk, oil and vanilla. Beat on medium speed for 2 minutes.',
        uses: ['egg', 'buttermilk', 'oil', 'vanilla'],
        timers: [{ label: 'Beat batter', minutes: 2, kind: 'mix' }],
      },
      {
        title: 'Add the hot coffee',
        text: 'On low speed, slowly pour in the hot coffee. The batter will be very thin. That is correct, and it is what makes the crumb so moist.',
        uses: ['coffee'],
        tip: 'Coffee deepens the chocolate flavour without tasting of coffee. Use hot water if you prefer.',
      },
      {
        title: 'Bake',
        text: 'Divide between the pans and bake for 30–35 minutes, until a skewer comes out with a few moist crumbs.',
        ovenC: 175,
        timers: [{ label: 'Bake layers', minutes: 32, kind: 'bake' }],
      },
      {
        title: 'Cool',
        text: 'Cool in the pans for 15 minutes, then turn out onto a rack and cool completely before frosting.',
        timers: [
          { label: 'Cool in pans', minutes: 15, kind: 'cool' },
          { label: 'Cool completely', minutes: 90, kind: 'cool' },
        ],
      },
      {
        title: 'Make the frosting',
        text: 'Beat the butter until creamy, about 2 minutes. Sift in the icing sugar and cocoa, add the salt and vanilla and mix on low. Add the cream, then beat on medium-high for 3 minutes until fluffy.',
        uses: ['butter', 'sugar-icing', 'cocoa-frosting', 'salt-frosting', 'vanilla-frosting', 'cream'],
        timers: [{ label: 'Whip frosting', minutes: 5, kind: 'mix' }],
      },
      {
        title: 'Crumb coat',
        text: 'Level the cake tops if they are domed. Put one layer on a plate, spread with frosting and top with the second layer. Cover the whole cake in a thin layer of frosting and chill to set the crumbs.',
        timers: [{ label: 'Chill crumb coat', minutes: 20, kind: 'chill' }],
      },
      {
        title: 'Final coat',
        text: 'Spread the remaining frosting thickly over the top and sides, swirling it with the back of a spoon.',
      },
    ],
  },

  // ───────────────────────────────────────────── New York cheesecake
  {
    id: 'new-york-cheesecake',
    name: 'New York Cheesecake',
    type: 'cheesecake',
    difficulty: 'hard',
    description:
      'Dense, creamy and tangy on a buttery crumb base. Baked gently in a water bath for a smooth, crack-free top.',
    flavors: ['creamy', 'tangy', 'vanilla'],
    color: ['#fff7ed', '#f5d0a9'],
    servings: 12,
    prepMin: 40,
    bakeMin: 85,
    totalMin: 600,
    pan: { id: 'springform-23', count: 1 },
    ovenC: 160,
    equipment: ['23 cm (9″) springform pan', 'Roasting tin for the water bath', 'Heavy-duty foil', 'Mixer', 'Kettle'],
    groups: [
      {
        name: 'Crust',
        items: [
          { item: 'cracker-crumbs', g: 180 },
          { id: 'butter', item: 'butter', g: 80, note: 'melted' },
          { id: 'sugar-crust', item: 'sugar', g: 25 },
        ],
      },
      {
        name: 'Filling',
        items: [
          { item: 'cream-cheese', g: 900, note: 'room temperature' },
          { item: 'sugar', g: 250 },
          { item: 'flour-ap', g: 25 },
          { item: 'salt', g: 2 },
          { item: 'sour-cream', g: 160, note: 'room temperature' },
          { item: 'vanilla', g: 8 },
          { item: 'lemon-zest', g: 3 },
          { item: 'egg', g: 200, note: 'room temperature' },
          { item: 'egg-yolk', g: 18 },
        ],
      },
    ],
    steps: [
      {
        title: 'Plan ahead',
        text: 'Take the cream cheese, sour cream and eggs out of the fridge about 2 hours before you start. Cold cream cheese makes a lumpy filling.',
        timers: [{ label: 'Soften cream cheese', minutes: 120, kind: 'other' }],
      },
      {
        title: 'Make the crust',
        text: 'Heat the oven to {{oven:175}}. Mix the crumbs, melted butter and sugar until it looks like wet sand. Press firmly into the base of the {{len:23}} springform pan with the bottom of a glass.',
        uses: ['cracker-crumbs', 'butter', 'sugar-crust'],
        ovenC: 175,
      },
      {
        title: 'Bake the crust',
        text: 'Bake for 10 minutes, then cool while you make the filling. Lower the oven to {{oven:160}}. Wrap the outside of the pan tightly in two layers of foil and boil a kettle.',
        ovenC: 175,
        timers: [{ label: 'Bake crust', minutes: 10, kind: 'bake' }],
      },
      {
        title: 'Beat the cream cheese',
        text: 'Beat the cream cheese on low speed for 3 minutes until completely smooth, scraping the bowl and beater twice. Keep the speed low the whole time so you do not beat in air.',
        uses: ['cream-cheese'],
        timers: [{ label: 'Beat cream cheese', minutes: 3, kind: 'mix' }],
      },
      {
        title: 'Add sugar and flavourings',
        text: 'Beat in the sugar, flour and salt, then the sour cream, vanilla and lemon zest, until smooth.',
        uses: ['sugar', 'flour-ap', 'salt', 'sour-cream', 'vanilla', 'lemon-zest'],
      },
      {
        title: 'Add the eggs',
        text: 'Add the eggs and the extra yolk one at a time on low speed, mixing only until each one disappears.',
        uses: ['egg', 'egg-yolk'],
        tip: 'Over-beating after the eggs go in is the main cause of cracks.',
      },
      {
        title: 'Set up the water bath',
        text: 'Pour the filling over the crust. Stand the pan in a roasting tin and pour in boiling water to come halfway up the sides.',
      },
      {
        title: 'Bake low and slow',
        text: 'Bake at {{oven:160}} for 70–80 minutes, until the edges are set and the centre (about {{len:7}} across) still wobbles like jelly when you nudge the pan.',
        ovenC: 160,
        timers: [{ label: 'Bake cheesecake', minutes: 75, kind: 'bake' }],
      },
      {
        title: 'Cool in the oven',
        text: 'Turn off the oven, prop the door open a little and leave the cheesecake inside for 1 hour.',
        timers: [{ label: 'Rest in oven', minutes: 60, kind: 'cool' }],
      },
      {
        title: 'Cool, then chill',
        text: 'Lift out of the water bath, remove the foil and run a thin knife around the edge. Cool to room temperature, then refrigerate for at least 6 hours, ideally overnight.',
        timers: [
          { label: 'Cool on counter', minutes: 90, kind: 'cool' },
          { label: 'Chill', minutes: 360, kind: 'chill' },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────── Red velvet
  {
    id: 'red-velvet',
    name: 'Red Velvet Layer Cake',
    type: 'layer',
    difficulty: 'medium',
    description:
      'Velvety, gently chocolatey and tangy from buttermilk, with smooth cream cheese frosting.',
    flavors: ['cocoa', 'buttermilk', 'cream cheese'],
    color: ['#fecdd3', '#c2263f'],
    servings: 14,
    prepMin: 30,
    bakeMin: 30,
    totalMin: 180,
    pan: { id: 'round-23', count: 2 },
    ovenC: 175,
    equipment: ['Two 23 cm (9″) round pans', 'Two bowls and a whisk', 'Mixer for the frosting', 'Wire rack'],
    groups: [
      {
        name: 'Cake',
        items: [
          { item: 'flour-ap', g: 300 },
          { item: 'sugar', g: 300 },
          { item: 'cocoa', g: 8 },
          { item: 'baking-soda', g: 6 },
          { item: 'salt', g: 5 },
          { item: 'buttermilk', g: 240, note: 'room temperature' },
          { item: 'oil', g: 300 },
          { item: 'egg', g: 100, note: 'room temperature' },
          { item: 'vanilla', g: 8 },
          { item: 'food-coloring', g: 30 },
          { item: 'vinegar', g: 5 },
        ],
      },
      {
        name: 'Cream cheese frosting',
        items: [
          { item: 'cream-cheese', g: 450, note: 'cold' },
          { item: 'butter', g: 115, note: 'soft' },
          { item: 'sugar-icing', g: 360 },
          { id: 'vanilla-frosting', item: 'vanilla', g: 4 },
          { id: 'salt-frosting', item: 'salt', g: 1 },
        ],
      },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:175}}. Grease two {{len:23}} round pans and line the bases with baking paper.',
        ovenC: 175,
      },
      {
        title: 'Whisk the dry ingredients',
        text: 'In a large bowl, whisk the flour, sugar, cocoa, baking soda and salt.',
        uses: ['flour-ap', 'sugar', 'cocoa', 'baking-soda', 'salt'],
      },
      {
        title: 'Whisk the wet ingredients',
        text: 'In another bowl, whisk the buttermilk, oil, eggs, vanilla, food colouring and vinegar until evenly red.',
        uses: ['buttermilk', 'oil', 'egg', 'vanilla', 'food-coloring', 'vinegar'],
      },
      {
        title: 'Combine',
        text: 'Pour the wet ingredients into the dry and whisk for about 1 minute, just until smooth. Do not overmix.',
      },
      {
        title: 'Bake',
        text: 'Divide between the pans and bake for 28–32 minutes, until a skewer comes out clean and the tops spring back.',
        ovenC: 175,
        timers: [{ label: 'Bake layers', minutes: 30, kind: 'bake' }],
      },
      {
        title: 'Cool',
        text: 'Cool in the pans for 10 minutes, then turn out and cool completely on a rack.',
        timers: [
          { label: 'Cool in pans', minutes: 10, kind: 'cool' },
          { label: 'Cool completely', minutes: 90, kind: 'cool' },
        ],
      },
      {
        title: 'Make the frosting',
        text: 'Beat the soft butter until smooth, then beat in the cold cream cheese just until combined. Add the icing sugar, vanilla and salt. Beat on low, then on medium for about 1 minute. Stop as soon as it is smooth, or it will turn runny.',
        uses: ['butter', 'cream-cheese', 'sugar-icing', 'vanilla-frosting', 'salt-frosting'],
        tip: 'Cream cheese frosting thins the more you beat it. Chill it for 15 minutes if it gets soft.',
      },
      {
        title: 'Assemble',
        text: 'Level the layers and keep the trimmings. Sandwich the layers with frosting and cover the top and sides. Crumble the trimmings over the top, then chill to set before slicing.',
        timers: [{ label: 'Chill to set', minutes: 30, kind: 'chill' }],
      },
    ],
  },

  // ───────────────────────────────────────────── Carrot cake
  {
    id: 'carrot-cake',
    name: 'Spiced Carrot Cake',
    type: 'snack',
    difficulty: 'easy',
    description:
      'Moist and warmly spiced, packed with carrot and walnuts, with a thick layer of cream cheese frosting.',
    flavors: ['cinnamon', 'carrot', 'walnut'],
    color: ['#fed7aa', '#f08a3c'],
    servings: 16,
    prepMin: 30,
    bakeMin: 38,
    totalMin: 180,
    pan: { id: 'rect-23x33', count: 1 },
    ovenC: 175,
    equipment: ['23 × 33 cm (9 × 13″) pan', 'Box grater', 'Two bowls and a whisk', 'Mixer for the frosting'],
    groups: [
      {
        name: 'Cake',
        items: [
          { item: 'flour-ap', g: 250 },
          { item: 'baking-soda', g: 6 },
          { item: 'baking-powder', g: 4 },
          { item: 'salt', g: 4 },
          { item: 'cinnamon', g: 5 },
          { item: 'ginger', g: 2 },
          { item: 'egg', g: 200, note: 'room temperature' },
          { item: 'sugar', g: 200 },
          { item: 'sugar-brown', g: 100 },
          { item: 'oil', g: 220 },
          { item: 'vanilla', g: 6 },
          { item: 'carrot', g: 300 },
          { item: 'walnuts', g: 100, optional: true },
        ],
      },
      {
        name: 'Cream cheese frosting',
        items: [
          { item: 'cream-cheese', g: 225, note: 'cold' },
          { item: 'butter', g: 85, note: 'soft' },
          { item: 'sugar-icing', g: 240 },
          { id: 'vanilla-frosting', item: 'vanilla', g: 4 },
        ],
      },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:175}}. Grease the pan and line it with baking paper. Finely grate the carrots.',
        ovenC: 175,
        uses: ['carrot'],
      },
      {
        title: 'Whisk the dry ingredients',
        text: 'Whisk the flour, baking soda, baking powder, salt, cinnamon and ginger together.',
        uses: ['flour-ap', 'baking-soda', 'baking-powder', 'salt', 'cinnamon', 'ginger'],
      },
      {
        title: 'Whisk the wet ingredients',
        text: 'In a large bowl, whisk the eggs, both sugars, oil and vanilla for about 1 minute, until smooth and slightly thickened.',
        uses: ['egg', 'sugar', 'sugar-brown', 'oil', 'vanilla'],
      },
      {
        title: 'Combine',
        text: 'Fold the dry ingredients into the wet until nearly combined, then fold in the carrots and walnuts.',
        uses: ['walnuts'],
      },
      {
        title: 'Bake',
        text: 'Spread in the pan and bake for 35–40 minutes, until a skewer comes out clean.',
        ovenC: 175,
        timers: [{ label: 'Bake carrot cake', minutes: 38, kind: 'bake' }],
      },
      {
        title: 'Cool completely',
        text: 'Cool the cake in the pan on a rack. It must be completely cold before frosting.',
        timers: [{ label: 'Cool completely', minutes: 90, kind: 'cool' }],
      },
      {
        title: 'Make the frosting',
        text: 'Beat the butter until smooth, add the cold cream cheese and beat briefly. Add the icing sugar and vanilla and beat just until smooth and creamy.',
        uses: ['cream-cheese', 'butter', 'sugar-icing', 'vanilla-frosting'],
      },
      {
        title: 'Frost and serve',
        text: 'Spread the frosting over the cake in thick swirls. Chill for 30 minutes so it slices cleanly.',
        timers: [{ label: 'Chill to set', minutes: 30, kind: 'chill' }],
      },
    ],
  },

  // ───────────────────────────────────────────── Genoise
  {
    id: 'genoise',
    name: 'Classic Genoise',
    type: 'sponge',
    difficulty: 'hard',
    description:
      'The French whole-egg sponge behind gâteaux and layered cakes. Raised only by whipped eggs, then soaked with syrup.',
    flavors: ['vanilla', 'light', 'pâtisserie'],
    color: ['#fef3c7', '#e7c27d'],
    servings: 8,
    prepMin: 35,
    bakeMin: 25,
    totalMin: 120,
    pan: { id: 'round-20', count: 1 },
    ovenC: 175,
    equipment: ['20 cm (8″) round pan, at least 5 cm deep', 'Stand mixer (strongly recommended)', 'Heatproof bowl and saucepan', 'Sieve', 'Thermometer (optional)'],
    groups: [
      {
        name: 'Sponge',
        items: [
          { item: 'egg', g: 200, note: 'room temperature' },
          { item: 'sugar', g: 125 },
          { item: 'salt', g: 1 },
          { item: 'flour-cake', g: 125 },
          { item: 'butter', g: 30, note: 'melted, warm' },
          { item: 'vanilla', g: 4 },
        ],
      },
      {
        name: 'Soaking syrup',
        items: [
          { item: 'water', g: 60 },
          { id: 'sugar-syrup', item: 'sugar', g: 60 },
        ],
      },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:175}}. Grease and line the {{len:20}} pan. Melt the butter with the vanilla and keep it warm. Set a heatproof bowl over a pan of barely simmering water.',
        ovenC: 175,
      },
      {
        title: 'Warm the eggs and sugar',
        text: 'Whisk the eggs, sugar and salt in the bowl over the water until the sugar has dissolved and the mixture feels warm, about {{temp:43}}.',
        uses: ['egg', 'sugar', 'salt'],
      },
      {
        title: 'Whip to the ribbon stage',
        text: 'Move the bowl to the mixer and whip on high for 8–10 minutes, until tripled in volume, pale and thick. Batter falling from the whisk should leave a ribbon that sits on the surface for a few seconds.',
        timers: [{ label: 'Whip eggs', minutes: 9, kind: 'mix' }],
        tip: 'This air is the only thing that raises a genoise. Don’t rush it.',
      },
      {
        title: 'Fold in the flour',
        text: 'Sift the flour over the eggs in three additions, folding gently with a large spatula after each one.',
        uses: ['flour-cake'],
      },
      {
        title: 'Fold in the butter',
        text: 'Stir a large spoonful of batter into the warm butter, then fold this back into the batter. Doing it this way stops the butter sinking and knocking out air.',
        uses: ['butter', 'vanilla'],
      },
      {
        title: 'Bake',
        text: 'Pour into the pan and bake for 22–28 minutes, until golden and the cake is shrinking slightly from the sides.',
        ovenC: 175,
        timers: [{ label: 'Bake genoise', minutes: 25, kind: 'bake' }],
      },
      {
        title: 'Cool',
        text: 'Cool in the pan for 5 minutes, then turn out, peel off the paper and cool on a rack.',
        timers: [
          { label: 'Cool in pan', minutes: 5, kind: 'cool' },
          { label: 'Cool completely', minutes: 45, kind: 'cool' },
        ],
      },
      {
        title: 'Make the soaking syrup',
        text: 'Simmer the water and sugar until the sugar dissolves, then let it cool. Split the cake into layers and brush them with syrup before filling. Genoise is meant to be soaked.',
        uses: ['water', 'sugar-syrup'],
      },
    ],
  },

  // ───────────────────────────────────────────── Angel food
  {
    id: 'angel-food',
    name: 'Angel Food Cake',
    type: 'angel-food',
    difficulty: 'hard',
    description:
      'Snow-white, springy and fat-free, made from a dozen egg whites. Lovely with berries and whipped cream.',
    flavors: ['vanilla', 'light', 'fat-free'],
    color: ['#f8fafc', '#dbeafe'],
    servings: 12,
    prepMin: 35,
    bakeMin: 38,
    totalMin: 200,
    pan: { id: 'tube-25', count: 1 },
    ovenC: 175,
    equipment: ['25 cm (10″) tube pan, not non-stick', 'Stand mixer', 'Sieve', 'Large spatula'],
    groups: [
      {
        name: 'Dry mix',
        items: [
          { item: 'flour-cake', g: 115 },
          { id: 'sugar-dry', item: 'sugar', g: 100, note: 'superfine if possible' },
        ],
      },
      {
        name: 'Meringue',
        items: [
          { item: 'egg-white', g: 360, note: 'room temperature' },
          { item: 'cream-of-tartar', g: 5 },
          { item: 'salt', g: 1.5 },
          { item: 'sugar', g: 200, note: 'superfine if possible' },
          { item: 'vanilla', g: 6 },
        ],
      },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:175}}. Do not grease the tube pan. Make sure the mixer bowl and whisk are spotless and dry.',
        ovenC: 175,
      },
      {
        title: 'Sift flour and sugar',
        text: 'Sift the cake flour with the smaller amount of sugar twice. It feels fussy, but it lets the flour fold in without deflating the whites.',
        uses: ['flour-cake', 'sugar-dry'],
      },
      {
        title: 'Whip the whites',
        text: 'Whip the egg whites, cream of tartar and salt on medium until foamy. Turn up to medium-high and add the remaining sugar a spoonful at a time. Whip to soft, glossy peaks that droop at the tip, not stiff ones, then beat in the vanilla.',
        uses: ['egg-white', 'cream-of-tartar', 'salt', 'sugar', 'vanilla'],
        timers: [{ label: 'Whip whites', minutes: 7, kind: 'mix' }],
      },
      {
        title: 'Fold in the flour',
        text: 'Sift the flour mixture over the whites in four additions, folding gently after each until just combined.',
      },
      {
        title: 'Fill the pan',
        text: 'Spoon into the pan, run a knife through to remove air pockets and smooth the top.',
      },
      {
        title: 'Bake',
        text: 'Bake for 35–40 minutes, until golden and the cracks on top feel dry.',
        ovenC: 175,
        timers: [{ label: 'Bake angel food', minutes: 38, kind: 'bake' }],
      },
      {
        title: 'Cool upside down',
        text: 'Turn the pan upside down straight away (over a bottle neck if it has no feet) and cool completely, about 2 hours.',
        timers: [{ label: 'Cool upside down', minutes: 120, kind: 'cool' }],
      },
      {
        title: 'Release',
        text: 'Run a thin knife around the sides and centre tube to release. Cut with a serrated knife using a gentle sawing motion.',
      },
    ],
  },

  // ───────────────────────────────────────────── Lemon drizzle
  {
    id: 'lemon-drizzle',
    name: 'Lemon Drizzle Loaf',
    type: 'snack',
    difficulty: 'easy',
    description:
      'Buttery lemon loaf soaked while hot with a sharp lemon syrup that sets into a crunchy, sugary crust.',
    flavors: ['lemon', 'zesty', 'buttery'],
    color: ['#fef08a', '#facc15'],
    servings: 10,
    prepMin: 20,
    bakeMin: 48,
    totalMin: 130,
    pan: { id: 'loaf-23x13', count: 1 },
    ovenC: 175,
    equipment: ['23 × 13 cm (9 × 5″) loaf pan', 'Mixer', 'Zester or fine grater', 'Skewer'],
    groups: [
      {
        name: 'Cake',
        items: [
          { item: 'butter', g: 175, note: 'soft' },
          { item: 'sugar', g: 175 },
          { item: 'lemon-zest', g: 10 },
          { item: 'egg', g: 150, note: 'room temperature' },
          { item: 'flour-ap', g: 175 },
          { item: 'baking-powder', g: 7 },
          { item: 'salt', g: 1 },
          { item: 'milk', g: 30 },
        ],
      },
      {
        name: 'Drizzle',
        items: [
          { item: 'lemon-juice', g: 60 },
          { id: 'sugar-drizzle', item: 'sugar', g: 100 },
        ],
      },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:175}}. Grease the loaf pan and line it with baking paper.',
        ovenC: 175,
      },
      {
        title: 'Cream with the zest',
        text: 'Beat the butter, sugar and lemon zest until pale and fluffy, about 4 minutes.',
        uses: ['butter', 'sugar', 'lemon-zest'],
        timers: [{ label: 'Creaming', minutes: 4, kind: 'mix' }],
      },
      {
        title: 'Add the eggs',
        text: 'Beat in the eggs one at a time.',
        uses: ['egg'],
      },
      {
        title: 'Fold in flour and milk',
        text: 'Fold in the flour, baking powder and salt, then the milk, until just combined.',
        uses: ['flour-ap', 'baking-powder', 'salt', 'milk'],
      },
      {
        title: 'Bake',
        text: 'Scrape into the pan and bake for 45–50 minutes, until a skewer comes out clean.',
        ovenC: 175,
        timers: [{ label: 'Bake loaf', minutes: 48, kind: 'bake' }],
      },
      {
        title: 'Make the drizzle',
        text: 'While the cake bakes, stir the lemon juice and sugar together. Don’t let the sugar dissolve. The crunch is the point.',
        uses: ['lemon-juice', 'sugar-drizzle'],
      },
      {
        title: 'Drizzle while hot',
        text: 'As soon as the cake comes out, poke it all over with a skewer and spoon over the drizzle. Leave it to cool completely in the pan.',
        timers: [{ label: 'Cool in pan', minutes: 60, kind: 'cool' }],
      },
    ],
  },

  // ───────────────────────────────────────────── Basque cheesecake
  {
    id: 'basque-cheesecake',
    name: 'Basque Burnt Cheesecake',
    type: 'cheesecake',
    difficulty: 'easy',
    description:
      'Crustless, with a deeply caramelised top and a soft, almost molten centre. Baked hot and fast, and very forgiving.',
    flavors: ['caramelised', 'creamy', 'rustic'],
    color: ['#fde68a', '#92400e'],
    servings: 12,
    prepMin: 15,
    bakeMin: 55,
    totalMin: 200,
    pan: { id: 'springform-23', count: 1 },
    ovenC: 220,
    equipment: ['23 cm (9″) springform pan', 'Baking paper', 'Mixer or whisk', 'Sieve'],
    groups: [
      {
        name: 'Cheesecake',
        items: [
          { item: 'cream-cheese', g: 900, note: 'room temperature' },
          { item: 'sugar', g: 250 },
          { item: 'egg', g: 250, note: 'room temperature' },
          { item: 'cream', g: 480 },
          { item: 'vanilla', g: 4 },
          { item: 'salt', g: 2 },
          { item: 'flour-ap', g: 25 },
        ],
      },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:220}}. Line the {{len:23}} springform pan with two crumpled sheets of baking paper, letting them stand at least {{len:5}} above the rim. The cake rises a lot.',
        ovenC: 220,
      },
      {
        title: 'Beat cream cheese and sugar',
        text: 'Beat the cream cheese and sugar on medium-low until completely smooth, about 2 minutes.',
        uses: ['cream-cheese', 'sugar'],
        timers: [{ label: 'Beat', minutes: 2, kind: 'mix' }],
      },
      {
        title: 'Add the eggs',
        text: 'Add the eggs one at a time, mixing until each is combined.',
        uses: ['egg'],
      },
      {
        title: 'Add cream and flour',
        text: 'Beat in the cream, vanilla and salt. Sift over the flour and mix on low just until smooth.',
        uses: ['cream', 'vanilla', 'salt', 'flour-ap'],
      },
      {
        title: 'Bake hot',
        text: 'Pour into the pan and bake for 50–60 minutes, until the top is deep brown, almost black, and the centre still wobbles a lot.',
        ovenC: 220,
        timers: [{ label: 'Bake cheesecake', minutes: 55, kind: 'bake' }],
        tip: 'It will look underbaked. It sets as it cools.',
      },
      {
        title: 'Cool',
        text: 'Cool in the pan at room temperature for 2 hours. Serve slightly warm and gooey, or chill for 4 hours for a firmer slice.',
        timers: [
          { label: 'Cool', minutes: 120, kind: 'cool' },
          { label: 'Chill (optional)', minutes: 240, kind: 'chill' },
        ],
      },
    ],
  },

  // ───────────────────────────────────────────── Banana snack cake
  {
    id: 'banana-snack-cake',
    name: 'Banana Snack Cake',
    type: 'snack',
    difficulty: 'easy',
    description:
      'A one-bowl, no-mixer traybake that turns very ripe bananas into a tender, cinnamon-scented cake with a crackly sugar top.',
    flavors: ['banana', 'cinnamon', 'brown sugar'],
    color: ['#fef9c3', '#d9a441'],
    servings: 9,
    prepMin: 15,
    bakeMin: 38,
    totalMin: 75,
    pan: { id: 'square-20', count: 1 },
    ovenC: 175,
    equipment: ['20 cm (8″) square pan', 'One large bowl', 'Fork and whisk', 'Spatula'],
    groups: [
      {
        name: 'Cake',
        items: [
          { item: 'banana', g: 340 },
          { item: 'butter', g: 115, note: 'melted' },
          { item: 'sugar-brown', g: 150 },
          { item: 'egg', g: 50 },
          { item: 'sour-cream', g: 60 },
          { item: 'vanilla', g: 4 },
          { item: 'flour-ap', g: 190 },
          { item: 'baking-soda', g: 5 },
          { item: 'salt', g: 3 },
          { item: 'cinnamon', g: 2 },
        ],
      },
      { name: 'Topping', items: [{ id: 'sugar-top', item: 'sugar', g: 15 }] },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:175}}. Grease the {{len:20}} square pan and line it with baking paper. Melt the butter and let it cool slightly.',
        ovenC: 175,
      },
      {
        title: 'Mash the bananas',
        text: 'In a large bowl, mash the bananas with a fork until mostly smooth, with a few small lumps.',
        uses: ['banana'],
      },
      {
        title: 'Add the wet ingredients',
        text: 'Whisk in the melted butter, brown sugar, egg, sour cream and vanilla.',
        uses: ['butter', 'sugar-brown', 'egg', 'sour-cream', 'vanilla'],
      },
      {
        title: 'Add the dry ingredients',
        text: 'Sprinkle the flour, baking soda, salt and cinnamon over the top and fold until no dry flour remains.',
        uses: ['flour-ap', 'baking-soda', 'salt', 'cinnamon'],
      },
      {
        title: 'Top and bake',
        text: 'Spread in the pan, scatter the sugar over the top and bake for 35–40 minutes, until a skewer comes out clean.',
        ovenC: 175,
        uses: ['sugar-top'],
        timers: [{ label: 'Bake banana cake', minutes: 38, kind: 'bake' }],
      },
      {
        title: 'Cool',
        text: 'Cool in the pan for at least 20 minutes. Serve warm or at room temperature.',
        timers: [{ label: 'Cool in pan', minutes: 20, kind: 'cool' }],
      },
    ],
  },
];

/** Every built-in recipe, celebration cakes first. */
export const RECIPES: Recipe[] = [
  ...CELEBRATION_RECIPES,
  ...MORE_CAKE_RECIPES,
  ...CAKE_RECIPES,
  ...MUFFIN_RECIPES,
  ...CUPCAKE_RECIPES,
  ...BREAD_RECIPES,
  ...MORE_BREAD_RECIPES,
  ...WORLD_BREAD_RECIPES,
  ...COOKIE_RECIPES,
  ...MORE_COOKIE_RECIPES,
  ...SNACK_RECIPES,
];

// Layer on the visual guide (reference photos, "look for" cues and videos).
for (const recipe of RECIPES) {
  if (VIDEOS[recipe.id]) recipe.video ??= recipe.id;
  recipe.videoRw ??= RW_RECIPE_VIDEOS[recipe.id];
  const stepVideos = STEP_VIDEOS[recipe.id] ?? {};
  for (const step of recipe.steps) step.video ??= stepVideos[step.title];
  const v = VISUALS[recipe.id];
  if (!v) continue;
  recipe.photo ??= v.photo;
  recipe.look ??= v.look;
  for (const step of recipe.steps) {
    const sv = v.steps[step.title];
    if (!sv) continue;
    step.photo ??= sv.photo;
    step.look ??= sv.look;
  }
}

export function getRecipe(id: string | undefined): Recipe | undefined {
  return RECIPES.find((r) => r.id === id);
}

/** Ingredient id used by steps (falls back to the item key). */
export function ingredientId(ing: { id?: string; item: string }): string {
  return ing.id ?? ing.item;
}

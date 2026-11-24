// Celebration & ceremony cakes. Amounts in grams; method text is original.
import type { Recipe } from '../types';

export const CELEBRATION_RECIPES: Recipe[] = [
  // ───────────────────────────────────────────── Two-tier wedding cake
  {
    id: 'wedding-cake',
    name: 'Two-Tier Vanilla Wedding Cake',
    type: 'celebration',
    difficulty: 'hard',
    description:
      'A tall, elegant two-tier vanilla butter cake with smooth white buttercream: a 15 cm tier on a 23 cm tier, supported with dowels. Plan it over two days.',
    flavors: ['vanilla', 'buttercream', 'wedding'],
    color: ['#fdfaf5', '#eadfce'],
    servings: 40,
    prepMin: 150,
    bakeMin: 85,
    totalMin: 1440,
    pan: { id: 'deep-round-23', count: 1 },
    panNote: 'one 15 cm (6″) and one 23 cm (9″) deep round pan, 7.5 cm (3″) deep',
    noPanScaling: true,
    ovenC: 160,
    equipment: [
      '15 cm (6″) and 23 cm (9″) deep round pans, 7.5 cm (3″) deep',
      'Stand mixer (the batter is large)',
      'Digital scale',
      'Cake turntable, offset spatula and bench scraper',
      'Thin 15 cm cake board',
      '4 cake dowels or thick bubble-tea straws',
      'Long serrated knife',
      'Baking strips or folded damp tea towels (optional, for flat tops)',
    ],
    groups: [
      {
        name: 'Vanilla butter cake (both tiers)',
        items: [
          { item: 'butter', g: 700, note: 'very soft' },
          { item: 'sugar', g: 700 },
          { item: 'egg', g: 700, note: 'room temperature' },
          { item: 'vanilla', g: 15 },
          { item: 'flour-ap', g: 700 },
          { item: 'baking-powder', g: 21 },
          { item: 'salt', g: 5 },
          { item: 'milk', g: 180, note: 'room temperature' },
        ],
      },
      {
        name: 'Vanilla buttercream',
        items: [
          { id: 'butter-frosting', item: 'butter', g: 600, note: 'soft' },
          { item: 'sugar-icing', g: 1200, note: 'sifted' },
          { id: 'milk-frosting', item: 'milk', g: 60 },
          { id: 'vanilla-frosting', item: 'vanilla', g: 10 },
          { id: 'salt-frosting', item: 'salt', g: 2 },
        ],
      },
      { name: 'Filling (optional)', items: [{ item: 'jam', g: 300, optional: true }] },
    ],
    steps: [
      {
        title: 'Plan your two days',
        text: 'Day 1: bake, cool and wrap the cakes, then chill them overnight. Cold cakes are far easier to level and stack. Day 2: make the buttercream, fill, coat, stack and decorate. Assemble it where it will be served if you can.',
      },
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:160}}. A lower temperature lets deep cakes bake through without burning. Grease both pans and line the bases and sides with baking paper, letting the side paper stand {{len:2}} above the rim. Wrap baking strips or damp folded tea towels around the outside for flatter tops.',
        ovenC: 160,
      },
      {
        title: 'Cream butter and sugar',
        text: 'Beat the butter and sugar on medium-high for 6 minutes, scraping the bowl twice, until very pale and fluffy.',
        uses: ['butter', 'sugar'],
        timers: [{ label: 'Creaming', minutes: 6, kind: 'mix' }],
        look: 'Almost white and fluffy, clearly increased in volume.',
      },
      {
        title: 'Add the eggs',
        text: 'Beat the eggs and vanilla together, then add them to the butter in about eight additions, beating well each time. Add a spoonful of the flour if it starts to curdle.',
        uses: ['egg', 'vanilla'],
        look: 'Smooth, thick and glossy, not split.',
      },
      {
        title: 'Add flour and milk',
        text: 'Whisk the flour, baking powder and salt. On low speed add a third of the flour, then half the milk, and repeat, ending with flour. Finish folding by hand so you do not overmix.',
        uses: ['flour-ap', 'baking-powder', 'salt', 'milk'],
        look: 'Thick, smooth batter with no flour streaks.',
      },
      {
        title: 'Divide by weight',
        text: 'Weigh the batter. Put 30% in the small pan and 70% in the large pan so both tiers end up the same height. Level the tops and make a slight dip in the centre.',
        look: 'Both pans filled to the same depth, about two-thirds full.',
      },
      {
        title: 'Bake',
        text: 'Bake both on the middle shelf. The small tier takes 60–70 minutes and the large tier 80–90 minutes. If the tops brown before the centres are set, lay a sheet of foil over them. They are done when a skewer in the centre comes out clean.',
        ovenC: 160,
        timers: [
          { label: 'Bake small tier', minutes: 65, kind: 'bake' },
          { label: 'Bake large tier', minutes: 85, kind: 'bake' },
        ],
        tip: 'Check the small tier first. Don’t open the oven in the first 45 minutes.',
      },
      {
        title: 'Cool and chill',
        text: 'Cool in the pans for 20 minutes, then turn out onto racks and cool completely. Wrap tightly in cling film and chill overnight.',
        timers: [
          { label: 'Cool in pans', minutes: 20, kind: 'cool' },
          { label: 'Cool completely', minutes: 120, kind: 'cool' },
        ],
      },
      {
        title: 'Make the buttercream',
        text: 'Beat the butter for 5 minutes until very pale. Add the icing sugar in four batches on low, then the milk, vanilla and salt. Beat on medium for another 5 minutes until light and smooth.',
        uses: ['butter-frosting', 'sugar-icing', 'milk-frosting', 'vanilla-frosting', 'salt-frosting'],
        timers: [{ label: 'Whip buttercream', minutes: 10, kind: 'mix' }],
        look: 'Pale ivory, silky and spreadable, holding soft peaks.',
      },
      {
        title: 'Level and split',
        text: 'Use the serrated knife to trim off the domed tops so each cake is flat. Then cut each cake horizontally into two even layers.',
        look: 'Four flat layers: two small, two large, all the same thickness.',
      },
      {
        title: 'Fill and crumb coat',
        text: 'Put the small tier’s bottom layer on the thin 15 cm board and the large tier’s on a serving board. Spread buttercream (and jam, if using) between the layers. Cover each tier in a thin coat of buttercream to trap the crumbs, then chill.',
        uses: ['jam'],
        timers: [{ label: 'Chill crumb coat', minutes: 30, kind: 'chill' }],
        look: 'A thin, even coat with crumbs trapped in it.',
      },
      {
        title: 'Final coat',
        text: 'Spread a thick layer of buttercream over each tier. Hold the bench scraper upright against the side and turn the turntable to smooth it. Chill until firm.',
        timers: [{ label: 'Chill final coat', minutes: 30, kind: 'chill' }],
        look: 'Straight, smooth sides and sharp top edges.',
      },
      {
        title: 'Dowel and stack',
        text: 'Push 4 dowels straight down into the large tier, inside where the small tier will sit, about {{len:4}} in from its edge. Mark each one level with the buttercream, pull it out, cut it at the mark and push it back in. Lift the small tier on its board and centre it on top.',
        look: 'The small tier sits level and centred, with no sagging.',
      },
      {
        title: 'Decorate',
        text: 'Pipe a small border around the base of each tier to hide the joins, then add food-safe flowers or decorations. Keep the cake cool until serving.',
      },
    ],
  },

  // ───────────────────────────────────────────── Rich fruit cake
  {
    id: 'rich-fruit-cake',
    name: 'Rich Fruit Cake',
    type: 'celebration',
    difficulty: 'medium',
    description:
      'The traditional wedding and Christmas cake: dark, moist and packed with brandy-soaked fruit. It keeps for weeks and improves with age. Ready to cover with marzipan and icing.',
    flavors: ['fruit', 'spice', 'brandy', 'wedding', 'Christmas'],
    color: ['#e8c9a0', '#6b3a1f'],
    servings: 30,
    prepMin: 40,
    bakeMin: 225,
    totalMin: 1500,
    pan: { id: 'deep-round-20', count: 1 },
    ovenC: 140,
    equipment: ['20 cm (8″) deep round pan, 7.5 cm (3″) deep', 'Baking paper and brown paper or newspaper', 'String', 'Large mixing bowl', 'Skewer'],
    groups: [
      {
        name: 'Soaked fruit',
        items: [
          { item: 'dried-fruit', g: 900 },
          { item: 'glace-cherries', g: 120 },
          { item: 'mixed-peel', g: 60 },
          { item: 'orange-zest', g: 6 },
          { item: 'lemon-zest', g: 6 },
          { item: 'brandy', g: 150 },
        ],
      },
      {
        name: 'Cake',
        items: [
          { item: 'butter', g: 250, note: 'soft' },
          { item: 'sugar-brown', g: 250, note: 'dark brown if you have it' },
          { item: 'treacle', g: 20 },
          { item: 'egg', g: 250, note: 'room temperature' },
          { item: 'flour-ap', g: 300 },
          { item: 'ground-almonds', g: 60 },
          { item: 'mixed-spice', g: 8 },
          { item: 'cinnamon', g: 2 },
          { item: 'salt', g: 2 },
        ],
      },
      { name: 'To feed', items: [{ id: 'brandy-feed', item: 'brandy', g: 60, note: 'over the following weeks' }] },
    ],
    steps: [
      {
        title: 'Soak the fruit overnight',
        text: 'In a large bowl, stir together the dried fruit, cherries, peel, both zests and the brandy. Cover and leave overnight, stirring once or twice, so the fruit plumps up.',
        uses: ['dried-fruit', 'glace-cherries', 'mixed-peel', 'orange-zest', 'lemon-zest', 'brandy'],
        timers: [{ label: 'Soak fruit', minutes: 720, kind: 'other' }],
        look: 'Plump, glossy fruit that has soaked up almost all the liquid.',
      },
      {
        title: 'Line the pan',
        text: 'Heat the oven to {{oven:140}}. Line the base and sides with a double layer of baking paper, standing {{len:5}} above the rim. Tie a double band of brown paper or newspaper around the outside. It stops the edges overbaking during the long bake.',
        ovenC: 140,
        look: 'Double-lined pan with a paper collar standing above the rim.',
      },
      {
        title: 'Cream butter and sugar',
        text: 'Beat the butter and brown sugar for 4 minutes until lighter in colour, then beat in the treacle.',
        uses: ['butter', 'sugar-brown', 'treacle'],
        timers: [{ label: 'Creaming', minutes: 4, kind: 'mix' }],
      },
      {
        title: 'Add the eggs',
        text: 'Beat in the eggs one at a time, adding a spoonful of the flour with each one after the second to stop it curdling.',
        uses: ['egg'],
        look: 'Thick and smooth.',
      },
      {
        title: 'Fold everything together',
        text: 'Fold in the flour, ground almonds, spices and salt. Then add the soaked fruit with any liquid and stir until every piece is coated.',
        uses: ['flour-ap', 'ground-almonds', 'mixed-spice', 'cinnamon', 'salt'],
        look: 'Very thick batter, heavy with fruit and evenly mixed.',
      },
      {
        title: 'Fill the pan',
        text: 'Spoon into the pan, press it level with the back of a wet spoon, and make a slight hollow in the middle so it bakes flat.',
      },
      {
        title: 'Bake low and slow',
        text: 'Bake for 3½–4 hours. After 2 hours, if the top is dark, lay a sheet of baking paper over it. It is done when a skewer in the centre comes out clean.',
        ovenC: 140,
        timers: [{ label: 'Bake fruit cake', minutes: 210, kind: 'bake' }],
        tip: 'A slight hum or sizzle from the cake means it needs longer.',
        look: 'Deep brown, firm top that has stopped sizzling; a clean skewer.',
      },
      {
        title: 'Cool in the pan',
        text: 'Leave the cake to cool completely in its pan, ideally overnight.',
        timers: [{ label: 'Cool in pan', minutes: 240, kind: 'cool' }],
      },
      {
        title: 'Feed and store',
        text: 'Poke holes all over the top with a skewer and spoon over a little of the feeding brandy. Wrap in baking paper and then foil. Feed once a week for 2–4 weeks. For a wedding or Christmas, cover with marzipan and then royal or fondant icing a few days before serving.',
        uses: ['brandy-feed'],
      },
    ],
  },

  // ───────────────────────────────────────────── Birthday cake
  {
    id: 'birthday-cake',
    name: 'Rainbow Sprinkle Birthday Cake',
    type: 'celebration',
    difficulty: 'easy',
    description:
      'A soft vanilla layer cake speckled with rainbow sprinkles, covered in fluffy vanilla buttercream. The easiest showstopper for any party.',
    flavors: ['vanilla', 'sprinkles', 'party'],
    color: ['#fce7f3', '#a5f3fc'],
    servings: 16,
    prepMin: 40,
    bakeMin: 28,
    totalMin: 180,
    pan: { id: 'round-20', count: 2 },
    ovenC: 175,
    equipment: ['Two 20 cm (8″) round pans', 'Mixer', 'Offset spatula', 'Wire rack', 'Candles'],
    groups: [
      {
        name: 'Sprinkle cake',
        items: [
          { item: 'butter', g: 225, note: 'soft' },
          { item: 'sugar', g: 300 },
          { item: 'egg', g: 200, note: 'room temperature' },
          { item: 'vanilla', g: 10 },
          { item: 'flour-cake', g: 300 },
          { item: 'baking-powder', g: 10 },
          { item: 'salt', g: 3 },
          { item: 'milk', g: 240, note: 'room temperature' },
          { item: 'sprinkles', g: 60, note: 'long "jimmies" bleed least' },
        ],
      },
      {
        name: 'Buttercream',
        items: [
          { id: 'butter-frosting', item: 'butter', g: 340, note: 'soft' },
          { item: 'sugar-icing', g: 600 },
          { item: 'cream', g: 60 },
          { id: 'vanilla-frosting', item: 'vanilla', g: 8 },
          { id: 'salt-frosting', item: 'salt', g: 1 },
        ],
      },
      { name: 'Decoration', items: [{ id: 'sprinkles-top', item: 'sprinkles', g: 40 }] },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:175}}. Grease two {{len:20}} round pans and line the bases with baking paper.',
        ovenC: 175,
      },
      {
        title: 'Cream butter and sugar',
        text: 'Beat the butter and sugar for 4 minutes until pale and fluffy.',
        uses: ['butter', 'sugar'],
        timers: [{ label: 'Creaming', minutes: 4, kind: 'mix' }],
        look: 'Pale, fluffy and bigger in volume.',
      },
      {
        title: 'Add eggs and vanilla',
        text: 'Beat in the eggs one at a time, then the vanilla.',
        uses: ['egg', 'vanilla'],
      },
      {
        title: 'Add flour and milk',
        text: 'Whisk the flour, baking powder and salt. On low speed, add them in three parts, alternating with the milk.',
        uses: ['flour-cake', 'baking-powder', 'salt', 'milk'],
        look: 'Smooth, creamy batter.',
      },
      {
        title: 'Fold in the sprinkles',
        text: 'Gently fold in the sprinkles with a spatula, just a few strokes. Overmixing makes the colours bleed.',
        uses: ['sprinkles'],
        look: 'White batter with distinct coloured specks, not streaks.',
      },
      {
        title: 'Bake',
        text: 'Divide between the pans and bake for 26–30 minutes, until springy and a skewer comes out clean.',
        ovenC: 175,
        timers: [{ label: 'Bake layers', minutes: 28, kind: 'bake' }],
      },
      {
        title: 'Cool',
        text: 'Cool in the pans for 10 minutes, then turn out onto a rack and cool completely.',
        timers: [
          { label: 'Cool in pans', minutes: 10, kind: 'cool' },
          { label: 'Cool completely', minutes: 60, kind: 'cool' },
        ],
      },
      {
        title: 'Make the buttercream',
        text: 'Beat the butter for 3 minutes, add the icing sugar in batches, then the cream, vanilla and salt. Beat for another 3 minutes until fluffy.',
        uses: ['butter-frosting', 'sugar-icing', 'cream', 'vanilla-frosting', 'salt-frosting'],
        timers: [{ label: 'Whip buttercream', minutes: 6, kind: 'mix' }],
      },
      {
        title: 'Fill and crumb coat',
        text: 'Sandwich the layers with buttercream, then spread a thin coat all over and chill.',
        timers: [{ label: 'Chill crumb coat', minutes: 20, kind: 'chill' }],
      },
      {
        title: 'Decorate',
        text: 'Cover with the remaining buttercream, press sprinkles around the base or over the top, and add candles.',
        uses: ['sprinkles-top'],
        look: 'Smooth white frosting with a bright band of sprinkles.',
      },
    ],
  },

  // ───────────────────────────────────────────── Black Forest gâteau
  {
    id: 'black-forest',
    name: 'Black Forest Gâteau',
    type: 'celebration',
    difficulty: 'hard',
    description:
      'Light chocolate sponge soaked in cherry syrup and layered with whipped cream and sour cherries, finished with chocolate curls. A classic party centrepiece.',
    flavors: ['chocolate', 'cherry', 'cream'],
    color: ['#f3d6db', '#4a1c1c'],
    servings: 14,
    prepMin: 60,
    bakeMin: 30,
    totalMin: 300,
    pan: { id: 'springform-23', count: 1 },
    ovenC: 175,
    equipment: ['23 cm (9″) springform pan', 'Stand mixer', 'Sieve', 'Long serrated knife', 'Vegetable peeler', 'Piping bag with star tip'],
    groups: [
      {
        name: 'Chocolate sponge',
        items: [
          { item: 'egg', g: 300, note: 'room temperature' },
          { item: 'sugar', g: 180 },
          { item: 'salt', g: 1 },
          { item: 'flour-cake', g: 100 },
          { item: 'cocoa', g: 40 },
          { item: 'butter', g: 40, note: 'melted, warm' },
        ],
      },
      {
        name: 'Cherry syrup',
        items: [
          { item: 'water', g: 40 },
          { id: 'sugar-syrup', item: 'sugar', g: 40 },
          { item: 'kirsch', g: 60 },
        ],
      },
      {
        name: 'Cream & cherries',
        items: [
          { item: 'cream', g: 720, note: 'very cold' },
          { item: 'sugar-icing', g: 60 },
          { item: 'vanilla', g: 6 },
          { item: 'cherries', g: 400, note: 'patted dry' },
        ],
      },
      {
        name: 'Decoration',
        items: [
          { item: 'dark-chocolate', g: 100, note: 'room temperature, for curls' },
          { item: 'glace-cherries', g: 60, note: 'or fresh cherries' },
        ],
      },
    ],
    steps: [
      {
        title: 'Get ready',
        text: 'Heat the oven to {{oven:175}}. Line the base of the {{len:23}} springform pan with baking paper and leave the sides ungreased. Melt the butter and keep it warm.',
        ovenC: 175,
      },
      {
        title: 'Whip eggs and sugar',
        text: 'Whip the eggs, sugar and salt on high for 8–10 minutes until tripled, pale and thick.',
        uses: ['egg', 'sugar', 'salt'],
        timers: [{ label: 'Whip eggs', minutes: 9, kind: 'mix' }],
        look: 'Thick, pale mousse; a ribbon of batter sits on the surface for a few seconds.',
      },
      {
        title: 'Fold in flour and cocoa',
        text: 'Sift the flour and cocoa together, then sift them over the eggs in three additions, folding gently after each.',
        uses: ['flour-cake', 'cocoa'],
        look: 'Even brown colour, still airy, with no cocoa pockets.',
      },
      {
        title: 'Fold in the butter',
        text: 'Stir a large spoonful of batter into the warm butter, then fold it back into the batter.',
        uses: ['butter'],
      },
      {
        title: 'Bake',
        text: 'Pour into the pan and bake for 28–32 minutes, until springy and shrinking from the sides.',
        ovenC: 175,
        timers: [{ label: 'Bake sponge', minutes: 30, kind: 'bake' }],
      },
      {
        title: 'Cool',
        text: 'Run a knife around the edge, release the pan and cool completely on a rack.',
        timers: [{ label: 'Cool sponge', minutes: 60, kind: 'cool' }],
      },
      {
        title: 'Make the cherry syrup',
        text: 'Simmer the water and sugar until dissolved, take off the heat and stir in the kirsch or cherry juice. Let it cool.',
        uses: ['water', 'sugar-syrup', 'kirsch'],
      },
      {
        title: 'Whip the cream',
        text: 'Whip the cold cream with the icing sugar and vanilla until it holds firm but smooth peaks. Stop before it looks grainy.',
        uses: ['cream', 'sugar-icing', 'vanilla'],
        look: 'Smooth, glossy cream with peaks that hold their shape.',
      },
      {
        title: 'Split and layer',
        text: 'Cut the sponge into 3 even layers. Brush the first with syrup, spread with cream and scatter with half the cherries. Repeat with the second layer, then top with the third and brush it with syrup.',
        uses: ['cherries'],
        look: 'Three dark layers with neat white cream and red cherries between them.',
      },
      {
        title: 'Cover and decorate',
        text: 'Cover the top and sides with cream. Shave curls from the chocolate with a peeler and press them onto the sides. Pipe rosettes on top and crown each with a cherry. Chill for 2 hours before slicing.',
        uses: ['dark-chocolate', 'glace-cherries'],
        timers: [{ label: 'Chill gâteau', minutes: 120, kind: 'chill' }],
        look: 'White cream, chocolate curls covering the sides, and a ring of rosettes topped with cherries.',
      },
    ],
  },
];

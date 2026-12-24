// The visual guide: what each step (and the finished cake) should look like,
// plus which reference photo to show (ids from src/data/photos.ts). Kept
// separate from recipes.ts so the method text and the "what to aim for" layer
// can be edited independently. Steps are matched by title; a test checks
// every title and photo id exists.
//
// A photo is only attached where it genuinely shows that step. Steps without
// a suitable photo still get a "Look for" cue and the "Snap yours" panel.

export interface Visual {
  photo?: string;
  look?: string;
}

export interface RecipeVisuals extends Visual {
  steps: Record<string, Visual>;
}

export const VISUALS: Record<string, RecipeVisuals> = {
  'victoria-sponge': {
    photo: 'victoria-sponge',
    look: 'Two evenly risen golden sponges with flat tops, a neat stripe of pale buttercream and red jam between them, and a light dusting of icing sugar. Inside: a fine, even, pale-yellow crumb with no big holes.',
    steps: {
      'Get ready': {
        photo: 'tech-lined-pan',
        look: 'Pan bases neatly lined, sides greased. Butter soft enough that a finger presses in easily.',
      },
      'Cream butter and sugar': {
        photo: 'tech-creamed-butter-sugar',
        look: 'Almost white, fluffy and clearly bigger in volume. No longer yellow or gritty.',
      },
      'Add the eggs': { look: 'Thick, smooth and glossy. A split, watery look means it is curdling: add a spoon of flour.' },
      'Fold in the dry ingredients': { look: 'Thick, smooth batter that drops slowly off the spatula, with no streaks of flour.' },
      'Fill the pans': {
        photo: 'tech-batter-in-tin',
        look: 'The same amount of batter in each pan, tops smoothed level.',
      },
      Bake: { look: 'Golden brown, edges just pulling away from the pan, and the top springs back when pressed.' },
      Cool: {
        photo: 'tech-cooling-rack',
        look: 'Flat or barely domed sponges, evenly golden, cooling on a rack.',
      },
      'Make the buttercream': {
        photo: 'tech-buttercream',
        look: 'Pale, fluffy and spreadable, like softly whipped cream.',
      },
      Assemble: {
        photo: 'victoria-sponge',
        look: 'An even layer of buttercream and jam just peeking out at the edges, top dusted white.',
      },
    },
  },

  'lemon-chiffon': {
    photo: 'lemon-chiffon',
    look: 'Tall with straight sides and a golden-brown top. Inside: pale yellow with a light, springy, slightly open crumb that bounces back when pressed.',
    steps: {
      'Get ready': {
        photo: 'tech-separating-eggs',
        look: 'A clean, dry, ungreased tube pan, and yolks separated with no trace of yolk in the whites.',
      },
      'Mix the dry ingredients': { look: 'Evenly mixed, with no lumps of flour or baking powder.' },
      'Add the wet ingredients': { look: 'Smooth, glossy, pale-yellow batter, like a thick custard.' },
      'Whip the meringue': { look: 'Bright white and glossy. Peaks stand straight up when you lift the whisk, and the whites don’t slide if you tip the bowl.' },
      'Fold together': {
        photo: 'tech-chiffon-folding',
        look: 'Light and airy with no white streaks, and still lots of volume.',
      },
      'Fill the pan': {
        photo: 'tech-tube-pan-batter',
        look: 'Pan about two-thirds full, top smooth.',
      },
      Bake: {
        photo: 'lemon-chiffon',
        look: 'Risen high, deep golden top with cracks that look dry, not wet.',
      },
      'Cool upside down': { look: 'Hanging upside down at full height, not sinking.' },
      Release: { photo: 'lemon-chiffon', look: 'Clean sides, full height, soft even crumb when sliced.' },
    },
  },

  'butter-pound-cake': {
    photo: 'butter-pound-cake',
    look: 'A deep golden crust with one crack along the top. Inside: a dense, fine, close crumb that is moist and buttery yellow.',
    steps: {
      'Get ready': { look: 'Pan lined with a paper sling hanging over the long sides.' },
      'Cream for a long time': {
        photo: 'tech-creamed-butter-sugar',
        look: 'Almost white, very fluffy and about doubled in volume.',
      },
      'Add the eggs one at a time': { look: 'Smooth, thick and holding its shape, not curdled.' },
      'Add flour and milk': {
        photo: 'tech-batter-in-tin',
        look: 'Thick, smooth batter that holds its shape on the spatula.',
      },
      Bake: {
        photo: 'butter-pound-cake',
        look: 'Deep golden with a crack along the top, and a skewer that comes out clean.',
      },
      Cool: { look: 'A golden loaf on a rack, sides pulled slightly away from the paper.' },
    },
  },

  'chocolate-fudge-layer': {
    photo: 'chocolate-fudge-layer',
    look: 'Two even, dark layers covered in thick, swirled chocolate buttercream. Inside: a very moist, tender, almost black crumb.',
    steps: {
      'Get ready': { photo: 'tech-lined-pan', look: 'Pans lined with paper and dusted with cocoa.' },
      'Whisk the dry ingredients': { look: 'An even brown mix with no cocoa lumps.' },
      'Add the wet ingredients': { look: 'Thick, smooth, dark batter.' },
      'Add the hot coffee': { look: 'Very thin and pourable, almost like chocolate milk. That is correct.' },
      Bake: { look: 'Tops springy and only slightly domed, edges pulling away; a skewer has a few moist crumbs.' },
      Cool: { photo: 'tech-cooling-rack', look: 'Flat layers cooling on a rack.' },
      'Make the frosting': { look: 'Light brown, fluffy, smooth and easy to spread.' },
      'Crumb coat': {
        photo: 'tech-crumb-coat',
        look: 'A thin, even layer that traps the crumbs. The cake looks lightly coated, not fully covered.',
      },
      'Final coat': {
        photo: 'chocolate-fudge-layer',
        look: 'Thick, smooth or swirled frosting with no crumbs showing through.',
      },
    },
  },

  'new-york-cheesecake': {
    photo: 'new-york-cheesecake',
    look: 'A smooth, pale-golden top with no cracks, tall straight sides, and a dense, creamy, ivory filling on a firm crumb base. The photo adds an optional cherry topping.',
    steps: {
      'Plan ahead': { look: 'Cream cheese soft enough to press easily with a finger.' },
      'Make the crust': {
        photo: 'tech-crumb-crust',
        look: 'Crumbs like wet sand, pressed into a flat, firm, compact layer.',
      },
      'Bake the crust': { look: 'Base lightly golden and smelling toasty.' },
      'Beat the cream cheese': { look: 'Completely smooth with no lumps, and not airy or foamy.' },
      'Add sugar and flavourings': { look: 'Smooth, thick and creamy.' },
      'Add the eggs': { look: 'Silky and pourable with no bubbles on top.' },
      'Set up the water bath': { look: 'Foil-wrapped pan sitting in hot water that comes halfway up its sides.' },
      'Bake low and slow': {
        photo: 'tech-cheesecake-set',
        look: 'Edges set and slightly puffed, centre wobbles like jelly. Little or no colour on top.',
      },
      'Cool in the oven': { look: 'Top smooth and pale, settling gently.' },
      'Cool, then chill': {
        photo: 'tech-cheesecake-set',
        look: 'Firm enough for clean slices, still creamy inside, with straight sides and an even crumb base.',
      },
    },
  },

  'red-velvet': {
    photo: 'red-velvet',
    look: 'Deep red layers with bright white cream cheese frosting and red crumbs scattered on top. Inside: a soft, velvety, fine crumb.',
    steps: {
      'Get ready': { photo: 'tech-lined-pan', look: 'Pans greased with bases lined.' },
      'Whisk the dry ingredients': { look: 'Evenly mixed with no lumps.' },
      'Whisk the wet ingredients': { look: 'An evenly red liquid with no streaks of colour.' },
      Combine: { look: 'Smooth, pourable, bright red batter.' },
      Bake: { look: 'Tops spring back and are fairly flat, edges pulling away.' },
      Cool: { photo: 'tech-cooling-rack', look: 'Layers cooling flat on a rack.' },
      'Make the frosting': {
        photo: 'tech-cream-cheese-frosting',
        look: 'Thick, smooth, bright white frosting that holds its shape on a spoon.',
      },
      Assemble: { photo: 'red-velvet', look: 'Neat white frosting between and around red layers.' },
    },
  },

  'carrot-cake': {
    photo: 'carrot-cake',
    look: 'A moist, golden-brown cake flecked with orange carrot and walnuts, under a thick swirl of cream cheese frosting.',
    steps: {
      'Get ready': {
        photo: 'tech-grated-carrot',
        look: 'Fine, fluffy grated carrot, not chunky shreds.',
      },
      'Whisk the dry ingredients': { look: 'Spices evenly mixed through, no lumps.' },
      'Whisk the wet ingredients': { look: 'Smooth, slightly thickened, golden liquid.' },
      Combine: { look: 'Thick batter evenly flecked with carrot and nuts.' },
      Bake: { look: 'Deep golden top that springs back; a skewer comes out clean.' },
      'Cool completely': { look: 'Flat, golden and completely cold to the touch.' },
      'Make the frosting': {
        photo: 'tech-cream-cheese-frosting',
        look: 'Smooth, thick and creamy.',
      },
      'Frost and serve': { photo: 'carrot-cake', look: 'A thick, swirled white layer covering the whole top.' },
    },
  },

  genoise: {
    photo: 'genoise',
    look: 'An even golden top, flat or barely domed. Inside: a fine, light, evenly airy crumb. The photo shows it filled with cream and strawberries.',
    steps: {
      'Get ready': { photo: 'tech-melted-butter', look: 'Pan lined, butter melted, water barely simmering.' },
      'Warm the eggs and sugar': { look: 'Warm and slightly foamy, with no sugar grains when rubbed between your fingers.' },
      'Whip to the ribbon stage': { look: 'Pale, thick, mousse-like foam, tripled in volume. A ribbon of batter sits on the surface for 3–5 seconds.' },
      'Fold in the flour': {
        photo: 'tech-sifting-flour',
        look: 'Still thick and voluminous, with no pockets of flour.',
      },
      'Fold in the butter': { look: 'Still light and thick, with no oily streaks.' },
      Bake: { photo: 'tech-genoise-baked', look: 'Golden, springs back, shrinking slightly from the sides.' },
      Cool: { photo: 'tech-genoise-baked', look: 'A flat, evenly golden cake.' },
      'Make the soaking syrup': { look: 'Clear syrup. Brushed layers glisten but are not soggy.' },
    },
  },

  'angel-food': {
    photo: 'angel-food',
    look: 'Tall, with a light golden-brown crust and dry cracks on top. Inside: snowy white with a fine, springy, cotton-like crumb. The photo is a serving idea with strawberries; the baking steps show the cake itself.',
    steps: {
      'Get ready': { photo: 'tech-tube-pan', look: 'A spotless, dry, ungreased tube pan.' },
      'Sift flour and sugar': { photo: 'tech-sifting-flour', look: 'A fine, airy, lump-free powder.' },
      'Whip the whites': { look: 'Glossy and bright white, with soft peaks that curl over at the tip.' },
      'Fold in the flour': { look: 'Airy, no flour pockets, still very voluminous.' },
      'Fill the pan': { photo: 'tech-tube-pan-batter', look: 'Evenly filled with a smooth top.' },
      Bake: { photo: 'tech-angel-food-baked', look: 'Golden top with cracks that look dry; springs back when touched.' },
      'Cool upside down': { look: 'Hanging upside down at full height.' },
      Release: { photo: 'tech-angel-food-baked', look: 'Tall and white inside, with a delicate golden crust.' },
    },
  },

  'lemon-drizzle': {
    photo: 'lemon-drizzle',
    look: 'A golden loaf with a crackly, sparkling white sugar crust on top. Inside: soft, moist and pale yellow.',
    steps: {
      'Get ready': { look: 'Loaf pan greased and lined.' },
      'Cream with the zest': {
        photo: 'tech-lemon-zest',
        look: 'Finely grated zest with no bitter white pith; once creamed, the mixture is pale and fluffy, flecked with yellow.',
      },
      'Add the eggs': { look: 'Smooth and thick, not curdled.' },
      'Fold in flour and milk': { look: 'Thick, smooth batter with no dry flour.' },
      Bake: { look: 'Golden and risen with a crack along the top; a skewer comes out clean.' },
      'Make the drizzle': { look: 'Wet, grainy lemon sugar with the sugar crystals still visible.' },
      'Drizzle while hot': {
        photo: 'lemon-drizzle',
        look: 'The syrup soaks in, leaving a thin white sugary layer on top.',
      },
    },
  },

  'basque-cheesecake': {
    photo: 'basque-cheesecake',
    look: 'A deeply caramelised, almost black top and edges, rustic crinkled paper sides, and a soft, creamy, custard-like centre.',
    steps: {
      'Get ready': { photo: 'tech-lined-pan', look: 'Crumpled paper lining the pan and standing well above the rim.' },
      'Beat cream cheese and sugar': { look: 'Completely smooth with no lumps.' },
      'Add the eggs': { look: 'Smooth and glossy.' },
      'Add cream and flour': { look: 'Thin, silky, pourable batter.' },
      'Bake hot': {
        photo: 'basque-cheesecake',
        look: 'Top deep mahogany to almost black, puffed high. The centre still wobbles a lot.',
      },
      Cool: { look: 'Sunk and settled in the middle. That is exactly right.' },
    },
  },

  'banana-snack-cake': {
    photo: 'banana-snack-cake',
    look: 'An even, golden-brown top with a sugary crackle, and a soft, moist crumb flecked with banana. The photo shows it with white frosting and toasted coconut, which are optional.',
    steps: {
      'Get ready': { photo: 'tech-melted-butter', look: 'Pan lined, butter melted and slightly cooled.' },
      'Mash the bananas': { photo: 'tech-mashed-banana', look: 'Mostly smooth with a few small lumps.' },
      'Add the wet ingredients': { look: 'A smooth, thick, caramel-coloured mixture.' },
      'Add the dry ingredients': { look: 'Thick batter with no dry flour.' },
      'Top and bake': {
        look: 'Domed and deep golden, with the sugar crackled on top; a skewer comes out clean.',
      },
      Cool: { look: 'Set enough to cut into neat squares.' },
    },
  },

  // ─── Celebration cakes, muffins, breads and cookies.
  // Their "look for" cues are written inline in their recipe files; these add photos.
  'wedding-cake': {
    photo: 'wedding-cake',
    look: 'Straight, smooth white tiers stacked dead-centre, with neat piped borders. Inside: a fine, even, pale-golden crumb with thin, level layers of buttercream.',
    steps: {
      'Get ready': { photo: 'tech-lined-pan' },
      'Cream butter and sugar': { photo: 'tech-creamed-butter-sugar' },
      'Cool and chill': { photo: 'tech-cooling-rack' },
      'Make the buttercream': { photo: 'tech-buttercream' },
      'Fill and crumb coat': { photo: 'tech-crumb-coat' },
      'Final coat': { photo: 'wedding-cake' },
      Decorate: { photo: 'tech-piping-cake', look: 'Even, delicate piping and a clean border hiding each join.' },
    },
  },
  'rich-fruit-cake': {
    photo: 'rich-fruit-cake',
    look: 'A level top, and when cut, a dark, moist crumb packed with evenly spread fruit. Once iced, smooth white sides. The photo shows one way to finish it: smooth icing, a ribbon and fresh red fruit on top.',
    steps: {
      'Line the pan': { photo: 'tech-lined-pan' },
      'Feed and store': { look: 'Iced: smooth white marzipan and icing over a dark, fruit-studded cake.' },
    },
  },
  'birthday-cake': {
    photo: 'birthday-cake',
    look: 'Fluffy buttercream covered in bright sprinkles; leave it white or tint it like the photo. Inside: soft vanilla layers speckled with colour. The pink drip and ice-cream cone in the photo are optional.',
    steps: {
      'Get ready': { photo: 'tech-lined-pan' },
      'Cream butter and sugar': { photo: 'tech-creamed-butter-sugar' },
      Cool: { photo: 'tech-cooling-rack' },
      'Make the buttercream': { photo: 'tech-buttercream' },
      'Fill and crumb coat': { photo: 'tech-crumb-coat' },
      Decorate: { photo: 'birthday-cake' },
    },
  },
  'black-forest': {
    photo: 'black-forest',
    look: 'Tall layers of dark chocolate sponge, white cream and cherries; chocolate curls on the sides and cherry-topped rosettes. The photo shows another way to finish it, wrapped in chocolate shards.',
    steps: {
      'Whip the cream': { photo: 'tech-whipped-cream' },
      'Cover and decorate': { photo: 'black-forest' },
    },
  },
  'blueberry-muffins': {
    photo: 'blueberry-muffins',
    look: 'Tall, golden domes with a sugary crust. Inside: soft and moist, with juicy berries throughout.',
    steps: { 'Bake hot, then lower': { photo: 'blueberry-muffins' } },
  },
  'chocolate-chip-muffins': {
    photo: 'chocolate-chip-muffins',
    look: 'High golden domes studded with melted chips; a soft, tender crumb.',
    steps: { 'Bake hot, then lower': { photo: 'chocolate-chip-muffins' } },
  },
  'vanilla-cupcakes': {
    photo: 'vanilla-cupcakes',
    look: 'Even, golden cupcakes topped with tall, defined buttercream swirls.',
    steps: {
      'Cream butter and sugar': { photo: 'tech-creamed-butter-sugar' },
      'Make the buttercream': { photo: 'tech-buttercream' },
      'Pipe the swirls': { photo: 'vanilla-cupcakes' },
    },
  },
  'white-sandwich-loaf': {
    photo: 'white-sandwich-loaf',
    look: 'A tall, domed, deep golden loaf. Inside: soft, white and evenly fine, with no big holes.',
    steps: {
      Knead: { photo: 'tech-kneading' },
      'First rise': { photo: 'tech-risen-dough' },
      'Cool before slicing': { photo: 'white-sandwich-loaf' },
    },
  },
  'dinner-rolls': {
    photo: 'dinner-rolls',
    look: 'Even, glossy, golden rolls; soft and feathery when pulled apart. The slashes and sugar on top in the photo are optional.',
    steps: {
      Knead: { photo: 'tech-kneading' },
      'First rise': { photo: 'tech-risen-dough' },
      'Egg wash and bake': { photo: 'dinner-rolls' },
    },
  },
  'soda-bread': {
    photo: 'soda-bread',
    look: 'A craggy, floury round with the cross opened up; a dense but tender crumb.',
    steps: { Bake: { photo: 'soda-bread' } },
  },
  'banana-bread': {
    photo: 'banana-bread',
    look: 'Domed and deep brown with a crack along the top; moist and tender inside. The icing and banana slices in the photo are optional.',
    steps: {
      'Mash and mix the wet ingredients': { photo: 'tech-mashed-banana' },
      Bake: { photo: 'tech-banana-bread-baked' },
    },
  },
  'chocolate-chip-cookies': {
    photo: 'chocolate-chip-cookies',
    look: 'Golden, crisp edges, soft chewy centres and melty pools of chocolate.',
    steps: {
      'Melt and cool the butter': { photo: 'tech-melted-butter' },
      Scoop: { photo: 'tech-cookie-dough-balls' },
      'Cool on the sheet': { photo: 'chocolate-chip-cookies' },
    },
  },
  shortbread: {
    photo: 'shortbread',
    look: 'Pale, sandy-gold fingers with neat fork pricks and a sugary sparkle; crumbly and melting. The photo shows round ones dusted with powdered sugar; yours will be fingers.',
    steps: { 'Sugar and cut': { photo: 'tech-cutting-shortbread' } },
  },
  'oatmeal-raisin-cookies': {
    photo: 'oatmeal-raisin-cookies',
    look: 'Golden, chunky cookies full of oats and raisins; chewy in the middle.',
    steps: { Bake: { photo: 'oatmeal-raisin-cookies' } },
  },
  'ginger-biscuits': {
    photo: 'ginger-biscuits',
    look: 'Flat, deep-golden biscuits with a crackled top that snap cleanly.',
    steps: { Bake: { photo: 'ginger-biscuits' } },
  },
};

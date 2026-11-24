// Which technique video (src/data/videos.ts) to show on which step.
// Every recipe also gets its full walkthrough video automatically when
// VIDEOS has an entry with the recipe's id. Steps are matched by title; a
// test checks every title and video id exists.

export const STEP_VIDEOS: Record<string, Record<string, string>> = {
  'victoria-sponge': {
    'Get ready': 'line-tin',
    'Cream butter and sugar': 'creaming',
    'Fold in the dry ingredients': 'folding',
    Bake: 'cake-doneness',
  },
  'lemon-chiffon': { 'Whip the meringue': 'stiff-peaks', 'Fold together': 'folding' },
  'butter-pound-cake': { 'Cream for a long time': 'creaming', Bake: 'cake-doneness' },
  'chocolate-fudge-layer': { 'Get ready': 'line-tin', 'Crumb coat': 'crumb-coat', 'Final coat': 'frost-smooth' },
  'new-york-cheesecake': { 'Set up the water bath': 'water-bath' },
  'red-velvet': { 'Get ready': 'line-tin', Assemble: 'frost-smooth' },
  genoise: { 'Whip to the ribbon stage': 'ribbon', 'Fold in the flour': 'folding' },
  'angel-food': { 'Whip the whites': 'stiff-peaks', 'Fold in the flour': 'folding' },
  'lemon-drizzle': { 'Cream with the zest': 'creaming', Bake: 'cake-doneness' },
  'wedding-cake': {
    'Get ready': 'line-tin',
    'Cream butter and sugar': 'creaming',
    Bake: 'cake-doneness',
    'Fill and crumb coat': 'crumb-coat',
    'Final coat': 'frost-smooth',
    'Dowel and stack': 'stack-tiers',
  },
  'rich-fruit-cake': { 'Line the pan': 'line-tin' },
  'birthday-cake': { 'Cream butter and sugar': 'creaming', 'Fill and crumb coat': 'crumb-coat', Decorate: 'frost-smooth' },
  'black-forest': { 'Whip eggs and sugar': 'ribbon', 'Fold in flour and cocoa': 'folding' },
  'vanilla-cupcakes': { 'Cream butter and sugar': 'creaming', 'Pipe the swirls': 'pipe-cupcakes' },
  'white-sandwich-loaf': { Knead: 'kneading', 'Windowpane test': 'windowpane', 'Shape the loaf': 'shape-loaf' },
  'dinner-rolls': { Knead: 'kneading' },
};

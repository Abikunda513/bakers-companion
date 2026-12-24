// Kinyarwanda wording for the app's buttons, headings and labels.
// Usage: const t = useT(); t('Start baking') → "Tangira guteka" when the
// language is Kinyarwanda. Anything not in the table stays in English, so
// partial translation is safe. Use {n} placeholders for numbers.
//
// Written for everyday Rwandan kitchen use; a native speaker should review.

import { useCallback } from 'react';
import { useStore } from './store/useStore';
import type { Lang } from './lib/units';

const RW: Record<string, string> = {
  // Navigation & shell
  Home: 'Ahabanza',
  Cakes: 'Keke',
  Favorites: 'Ibyo nkunda',
  Shopping: 'Guhaha',
  Tools: 'Ibikoresho',
  Settings: 'Igenamiterere',
  Offline: 'Nta interineti',

  // Catalog
  'What are we baking today?': 'Uyu munsi turateka iki?',
  'Cakes, biscuits, breads and snacks, all in one app. Every step, timer and measurement is guided.':
    "Keke, biscuits, imigati n'utundi tuntu two kurya, byose hamwe. Intambwe zose, igihe n'ibipimo biraguyobora.",
  '{n} recipes, all in one place': 'Ubwoko {n}, byose hamwe',
  'Search: chapati, wedding, chocolate, bread…': 'Shakisha: chapati, ubukwe, shokola, umugati…',
  'Any level': 'Urwego urwo ari rwo rwose',
  Easy: 'Byoroshye',
  Medium: 'Biringaniye',
  Challenging: 'Bikomeye',
  Biscuits: 'Biscuits',
  Breads: 'Imigati',
  Snacks: 'Utuntu two kurya',
  'Pies & tarts': 'Pie na tarte',
  'Crisp pastry filled with fruit or custard.': "Pâte ikakaye yuzuyemo imbuto cyangwa crème.",
  'Chapati, mandazi, sambusa, sosiso, boulettes, doughnuts, pizza and more.':
    "Chapati, amandazi, sambusa, sosiso, boulettes, beignets, pizza n'ibindi.",
  'All cakes': 'Keke zose',
  '{n} recipes': 'Ubwoko {n}',
  'Anniversary & celebration': "Isabukuru n'ibirori",
  'Cupcakes & muffins': 'Cupcakes na muffins',
  'Chocolate cakes': 'Keke za shokola',
  'Vanilla & butter cakes': 'Keke za vanila na beurre',
  'Fruit, lemon & carrot cakes': "Keke z'imbuto, indimu na karoti",
  Cheesecakes: 'Cheesecakes',
  'Anniversary cakes, cupcakes, chocolate, vanilla and more.': "Keke z'isabukuru, cupcakes, shokola, vanila n'izindi.",
  'For anniversaries, weddings, birthdays and ceremonies.': "Z'isabukuru, ubukwe, amavuko n'imihango.",
  'Dark, rich cakes made with cocoa.': 'Keke zikungahaye zikozwe muri cacao.',
  'Soft, golden classics.': "Keke zoroshye, z'ibara rya zahabu.",
  'Fresh and moist, made with real fruit.': "Zoroshye, zikozwe mu mbuto z'umwimerere.",
  'Rich and creamy.': 'Zuzuye cream, ziryoshye.',
  'Nothing matches': 'Nta kibonetse',
  'Try another search or clear the filters.': 'Gerageza irindi jambo cyangwa ukureho amahitamo.',
  Serves: 'Abantu',
  Makes: 'Bivamo',
  Celebration: 'Ibirori',
  Sponge: 'Eponje (sponge)',
  Layer: "Keke y'ibice",
  'Loaf & snack': 'Keke ndende',
  Bread: 'Umugati',
  'Sponges, chiffons, pound cakes, layer cakes and cheesecakes.':
    "Eponje, chiffon, pound cake, keke z'ibice na cheesecake.",
  'Quick to mix, baked in a muffin tin. Perfect for beginners.':
    "Byoroshye kuvanga, bitekerwa muri moule ya muffins. Ni byiza ku batangiye.",
  'Yeasted loaves and rolls, plus quick breads with no waiting.':
    "Imigati ikoresha levire, n'imigati yihuse idasaba gutegereza.",
  'Crisp biscuits, chewy cookies, macarons and decorated treats.':
    'Biscuits zikakaye, cookies zoroshye, macarons na biscuits zitatse.',
  'Wedding, birthday and ceremony cakes: tiered, filled and decorated to impress.':
    "Keke z'ubukwe, isabukuru n'imihango: z'amagorofa, zuzuye kandi zitatswe neza.",
  'Want more ideas?': 'Urashaka ibindi bitekerezo?',
  'Explore online recipes': 'Shakisha ku interineti',

  // Recipe page
  Back: 'Subira inyuma',
  'Your goal: ': 'Intego yawe: ',
  Prep: 'Gutegura',
  Bake: 'Kotsa',
  Oven: 'Ifuru',
  Cook: 'Guteka',
  Oil: 'Amavuta',
  'No oven': 'Nta furu',
  'Hot pan': 'Ipanu ishyushye',
  'Start cooking': 'Tangira guteka',
  'App version': 'Verisiyo ya porogaramu',
  '{n} recipes · updated {date}': 'Ubwoko {n} · yavuguruwe {date}',
  'Check for updates': 'Reba niba hari ibishya',
  'Checking…': 'Turimo kureba…',
  'New version found. It installs by itself in a moment.': 'Habonetse verisiyo nshya. Irishyiramo mu kanya.',
  'You have the newest version.': 'Ufite verisiyo nshya kurusha izindi.',
  'Could not reach the app’s website. Your network may be blocking it, so try another network.':
    'Ntitwabashije kugera ku rubuga rwa porogaramu. Umuyoboro wawe ushobora kuba urufunga, gerageza undi muyoboro.',
  'Updates are not available in this browser. Reload the page instead.': 'Ibi ntibikora muri iyi mushakisha. Ongera ufungure urupapuro.',
  'A new version is available.': 'Hari verisiyo nshya.',
  'Ready to work offline.': 'Yiteguye gukora nta interineti.',
  Update: 'Vugurura',
  'Start baking': 'Tangira guteka',
  'Resume at step {n}': 'Komeza ku ntambwe ya {n}',
  'Start over': 'Ongera utangire',
  'Total time including cooling: {time}': "Igihe cyose harimo no gukonjesha: {time}",
  Pan: 'Moule',
  'Watch how it’s made': 'Reba uko bikorwa',
  'Video guide': 'Video ikuyobora',
  'Video in Kinyarwanda': 'Video mu Kinyarwanda',
  'Video by its creator on YouTube. Their method may differ slightly, so follow the amounts in this app.':
    "Video yakozwe na nyirayo kuri YouTube. Uburyo bwe bushobora gutandukana gato, kurikiza ibipimo biri muri iyi porogaramu.",
  Ingredients: 'Ibikenerwa',
  'Tick what you already have in your pantry.': 'Hitamo ibyo usanzwe ufite mu rugo.',
  '{n} items to buy': 'Ibintu {n} byo kugura',
  'You have everything. Ready to bake!': 'Ufite byose. Witeguye guteka!',
  'I have it all': 'Mfite byose',
  'Add to shopping list': 'Shyira ku rutonde rwo guhaha',
  'Update shopping list': 'Vugurura urutonde rwo guhaha',
  'On shopping list': 'Biri ku rutonde',
  Equipment: 'Ibikoresho',
  'Step by step': 'Intambwe ku yindi',
  'Step {n}': 'Intambwe ya {n}',
  'Into the oven': 'Shyira mu ifuru',
  'It goes into the oven here, at {temp}.': 'Aha ni ho ushyira mu ifuru, kuri {temp}.',
  'Before the oven: {n} steps': 'Mbere yo gushyira mu ifuru: intambwe {n}',
  'After the oven': 'Nyuma yo kuvana mu ifuru',
  'Into the hot oil': 'Shyira mu mavuta ashyushye',
  'It goes into the hot oil here, at {temp}.': 'Aha ni ho ushyira mu mavuta ashyushye, kuri {temp}.',
  'Before frying: {n} steps': 'Mbere yo gukaranga: intambwe {n}',
  'After frying': 'Nyuma yo gukaranga',
  'Into the hot pan': 'Shyira ku ipanu ishyushye',
  'It goes into the hot pan here.': 'Aha ni ho ushyira ku ipanu ishyushye.',
  'Before the pan: {n} steps': 'Mbere yo gushyira ku ipanu: intambwe {n}',
  'After the pan': 'Nyuma yo kuvana ku ipanu',
  'Add:': 'Shyiramo:',
  'Technique video in Baking Mode': 'Video y’uburyo iri muri Baking Mode',
  'Open Baking Mode': 'Fungura Baking Mode',
  'Resume Baking Mode': 'Komeza Baking Mode',
  'Your bakes': 'Ibyo watetse',

  // Scaling
  'Scale recipe': 'Hindura ingano',
  Multiply: 'Gukuba',
  'Change pan': 'Hindura moule',
  'Fine-tune': 'Hindura gato',
  'Your pan': 'Moule yawe',

  // Units
  'Cups & spoons': 'Ibikombe n’ibiyiko',
  Grams: 'Garama',
  Ounces: 'Ounces',
  'All units': 'Ibipimo byose',

  // Baking mode
  'Exit Baking Mode': 'Sohoka muri Baking Mode',
  'Step {n} of {total}': 'Intambwe {n}/{total}',
  '{n} steps until the oven': 'Intambwe {n} mbere y’ifuru',
  '1 step until the oven': 'Intambwe 1 mbere y’ifuru',
  'Next: into the oven': 'Ikurikira: gushyira mu ifuru',
  'In the oven now': 'Biri mu ifuru',
  'Out of the oven': 'Byavuye mu ifuru',
  '{n} steps until frying': 'Intambwe {n} mbere yo gukaranga',
  'Next: frying': 'Ikurikira: gukaranga',
  'Frying now': 'Birimo gukarangwa',
  'Frying is done': 'Gukaranga byarangiye',
  '{n} steps until the pan': 'Intambwe {n} mbere y’ipanu',
  'Next: cook in the pan': 'Ikurikira: guteka ku ipanu',
  'In the pan now': 'Biri ku ipanu',
  'Out of the pan': 'Byavuye ku ipanu',
  'You’ll need': 'Ibyo ukeneye',
  'Next step': 'Intambwe ikurikira',
  Finish: 'Soza',
  'Screen stays on': 'Ecran ntizima',
  'Screen may sleep': 'Ecran ishobora kuzima',
  'Watch the video guide': 'Reba video ikuyobora',
  'Back to recipe': 'Subira ku buryo bwo guteka',
  'Bake something else': 'Teka ikindi',
  '{name} complete!': '{name} yarangiye!',
  'Scaled recipe: bake times may differ. Check with a skewer.':
    'Wahinduye ingano: igihe cyo kotsa gishobora guhinduka. Suzuma ukoresheje agati.',
  'Oven {temp}': 'Ifuru {temp}',
  'Tick each one as you measure it out.': 'Hitamo buri kimwe uko ugipimye.',
  'Close ingredients': 'Funga ibikenerwa',
  'Close video': 'Funga video',

  // Timers
  'Done!': 'Byarangiye!',
  Pause: 'Hagarika',
  Resume: 'Komeza',
  Restart: 'Ongera utangire',
  'Add 1 minute': 'Ongeraho umunota 1',
  'Remove timer': 'Kuraho igihe',
  Dismiss: 'Bireke',

  // Compare & photos
  Compare: 'Gereranya',
  'Your progress': 'Aho ugeze',
  'Side by side': 'Bishyire iruhande',
  'Aim for': 'Icyo ugamije',
  Yours: 'Icyawe',
  'Snap yours': 'Fata ifoto',
  'to compare': 'ugereranye',
  Retake: 'Ongera ufotore',
  'Look for: ': 'Reba ko: ',

  // Video player
  'Watch the technique': 'Reba uko bikorwa',
  'Videos need internet': 'Video zisaba interineti',
  'on YouTube': 'kuri YouTube',

  // Shopping
  'Shopping list': 'Urutonde rwo guhaha',
  'Your list is empty': 'Urutonde rwawe ntirurimo ikintu',
  '{n} items left to buy': 'Ibintu {n} bisigaye kugura',
  'All done!': 'Byose byarangiye!',
  'Share list': 'Sangiza urutonde',
  'Untick all': 'Kuraho amahitamo yose',
  'Clear list': 'Siba urutonde',

  // Settings
  Language: 'Ururimi',
  Units: 'Ibipimo',
  'Measure ingredients in': 'Pima ibikenerwa mu',
  Temperature: 'Ubushyuhe',
  Theme: 'Isura',
  'Text size': 'Ingano y’inyuguti',
};

/** Translate an English UI string for the given language. */
export function translate(lang: Lang, text: string, vars?: Record<string, string | number>): string {
  let out = lang === 'rw' ? (RW[text] ?? text) : text;
  if (vars) for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
  return out;
}

/** Hook returning a translator bound to the current language. */
export function useT() {
  const lang = useStore((s) => s.settings.lang);
  return useCallback((text: string, vars?: Record<string, string | number>) => translate(lang, text, vars), [lang]);
}

export function useLang(): Lang {
  return useStore((s) => s.settings.lang);
}

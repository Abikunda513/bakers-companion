// Common cake pans with their approximate capacity.
// Round/square/rectangular pans use geometric volume; loaf, tube and Bundt
// pans use their usual nominal capacity, since their sides slope.

export type PanShape = 'round' | 'square' | 'rect' | 'loaf' | 'springform' | 'tube' | 'bundt' | 'muffin' | 'sheet';

export interface Pan {
  id: string;
  shape: PanShape;
  cm: string;
  inch: string;
  /** Capacity in millilitres. */
  ml: number;
}

const IN3_TO_ML = 16.387064;
const CUP_ML = 236.5882365;
const roundVol = (diameterIn: number, depthIn: number) => Math.PI * (diameterIn / 2) ** 2 * depthIn * IN3_TO_ML;
const rectVol = (wIn: number, lIn: number, depthIn: number) => wIn * lIn * depthIn * IN3_TO_ML;

export const PANS: Pan[] = [
  { id: 'round-15', shape: 'round', cm: '15 cm round', inch: '6″ round', ml: roundVol(6, 2) },
  { id: 'round-20', shape: 'round', cm: '20 cm round', inch: '8″ round', ml: roundVol(8, 2) },
  { id: 'round-23', shape: 'round', cm: '23 cm round', inch: '9″ round', ml: roundVol(9, 2) },
  { id: 'round-25', shape: 'round', cm: '25 cm round', inch: '10″ round', ml: roundVol(10, 2) },
  { id: 'square-20', shape: 'square', cm: '20 cm square', inch: '8″ square', ml: rectVol(8, 8, 2) },
  { id: 'square-23', shape: 'square', cm: '23 cm square', inch: '9″ square', ml: rectVol(9, 9, 2) },
  { id: 'rect-23x33', shape: 'rect', cm: '23 × 33 cm rectangle', inch: '9 × 13″ rectangle', ml: rectVol(9, 13, 2) },
  { id: 'loaf-21x11', shape: 'loaf', cm: '21 × 11 cm loaf', inch: '8½ × 4½″ loaf', ml: 6 * CUP_ML },
  { id: 'loaf-23x13', shape: 'loaf', cm: '23 × 13 cm loaf', inch: '9 × 5″ loaf', ml: 8 * CUP_ML },
  { id: 'springform-20', shape: 'springform', cm: '20 cm springform', inch: '8″ springform', ml: roundVol(8, 3) },
  { id: 'springform-23', shape: 'springform', cm: '23 cm springform', inch: '9″ springform', ml: roundVol(9, 3) },
  { id: 'tube-25', shape: 'tube', cm: '25 cm tube pan', inch: '10″ tube pan', ml: 16 * CUP_ML },
  { id: 'bundt-25', shape: 'bundt', cm: '25 cm Bundt (12-cup)', inch: '10″ Bundt (12-cup)', ml: 12 * CUP_ML },
  { id: 'deep-round-15', shape: 'round', cm: '15 cm deep round', inch: '6 × 3″ deep round', ml: roundVol(6, 3) },
  { id: 'deep-round-20', shape: 'round', cm: '20 cm deep round', inch: '8 × 3″ deep round', ml: roundVol(8, 3) },
  { id: 'deep-round-23', shape: 'round', cm: '23 cm deep round', inch: '9 × 3″ deep round', ml: roundVol(9, 3) },
  { id: 'deep-round-25', shape: 'round', cm: '25 cm deep round', inch: '10 × 3″ deep round', ml: roundVol(10, 3) },
  // A standard muffin cup holds about ½ US cup.
  { id: 'muffin-12', shape: 'muffin', cm: '12-cup muffin tin', inch: '12-cup muffin tin', ml: 12 * (CUP_ML / 2) },
  { id: 'muffin-6', shape: 'muffin', cm: '6-cup muffin tin', inch: '6-cup muffin tin', ml: 6 * (CUP_ML / 2) },
  // Cookies and free-form loaves: scale by batch size, not by pan.
  { id: 'baking-sheet', shape: 'sheet', cm: 'baking sheet', inch: 'baking sheet', ml: 0 },
];

/** Pans you can meaningfully scale to (excludes flat baking sheets). */
export const SCALABLE_PANS = PANS.filter((p) => p.ml > 0);

export function getPan(id: string): Pan | undefined {
  return PANS.find((p) => p.id === id);
}

export function panLabel(id: string, unit: 'cm' | 'in'): string {
  const pan = getPan(id);
  if (!pan) return id;
  return unit === 'cm' ? pan.cm : pan.inch;
}
